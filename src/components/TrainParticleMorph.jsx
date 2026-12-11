import { useEffect, useRef } from "react";

const clamp = (value, min, max) => Math.min(max, Math.max(min, value));
const smoothstep = (value) => value * value * (3 - 2 * value);

export default function TrainParticleMorph({
  imageSrc = "/assets/tajmahal-clean-reference.png",
  className = "",
  alt = "Clarity Emerges from Complexity — particle illustration of the Taj Mahal",
  desktopDensity = 3,
  mobileDensity = 4,
  scatter = 120,
  lensDiameter = 660,
  mobileLensDiameter = 375,
  lensFeather = 40,
  lensZoom = 1,
  topSpace = 50,
  cropTop = 0.015,
  // Ends at the Taj's platform base (~84% of the photo); the garden/pool below rendered as
  // a sparse, broken band under the monument.
  cropBottom = 0.84,
  gatherDuration = 480,
  dissolveDuration = 680,
}) {
  const wrapperRef = useRef(null);
  const canvasRef = useRef(null);

  useEffect(() => {
    const wrapper = wrapperRef.current;
    const canvas = canvasRef.current;
    if (!wrapper || !canvas) return undefined;
    const ctx = canvas.getContext("2d", { alpha: true });
    if (!ctx) return undefined;

    const image = new Image();
    image.decoding = "async";
    const motionQuery = matchMedia("(prefers-reduced-motion: reduce)");
    let width = 1;
    let height = 1;
    let artworkHeight = 1;
    let artworkTop = 0;
    let dpr = 1;
    // Particles are packed into typed arrays: the draw loop touches ~20k of
    // them every frame, and flat numeric arrays keep that loop cheap enough
    // to hold 60fps on mid-range laptops and phones.
    let field = null;
    let frame = 0;
    let resizeTimer = 0;
    // Touch: a tap reveals and lingers; press-and-hold attaches the lens to the finger.
    const TOUCH_HOLD_MS = 120;
    const TOUCH_LINGER_MS = 2500;
    const TOUCH_SLOP_PX = 10;
    const touch = { holdTimer: 0, lingerTimer: 0, held: false, startX: 0, startY: 0 };
    let ready = false;
    let visible = true;
    let disposed = false;
    let reducedMotion = motionQuery.matches;
    let previousTime = performance.now();
    const pointer = { x: 0, y: 0, targetX: 0, targetY: 0, strength: 0, targetStrength: 0, active: false };

    // B. Round, anti-aliased dots: one small radial sprite per tone band, rendered
    // once and scaled per dot. Used only for monument dots that are forming or
    // formed under the lens; scattered dust keeps cheap square fills.
    const SPRITE_SIZE = 24;
    const spriteColors = [
      "oklch(0.70 0.085 199)",
      "oklch(0.79 0.08 199)",
      "oklch(0.88 0.065 199)",
      "oklch(0.93 0.045 199)",
    ];
    const sprites = spriteColors.map((color) => {
      const sprite = document.createElement("canvas");
      sprite.width = SPRITE_SIZE;
      sprite.height = SPRITE_SIZE;
      const sctx = sprite.getContext("2d");
      const c = SPRITE_SIZE / 2;
      const gradient = sctx.createRadialGradient(c, c, 0, c, c, c);
      gradient.addColorStop(0, color);
      gradient.addColorStop(0.55, color);
      gradient.addColorStop(1, "transparent");
      sctx.fillStyle = gradient;
      sctx.fillRect(0, 0, SPRITE_SIZE, SPRITE_SIZE);
      return sprite;
    });

    function buildParticles() {
      const source = document.createElement("canvas");
      source.width = width;
      source.height = artworkHeight;
      const sourceCtx = source.getContext("2d", { willReadFrequently: true });
      sourceCtx.imageSmoothingEnabled = true;
      sourceCtx.imageSmoothingQuality = "high";
      const sourceY = image.naturalHeight * cropTop;
      const sourceHeight = image.naturalHeight * (cropBottom - cropTop);
      sourceCtx.drawImage(
        image,
        0,
        sourceY,
        image.naturalWidth,
        sourceHeight,
        0,
        0,
        width,
        artworkHeight
      );
      const data = sourceCtx.getImageData(0, 0, width, artworkHeight).data;
      const gap = width < 768 ? mobileDensity : desktopDensity;
      const next = [];

      // Estimate the cropped photograph's uniform sky tone from its upper band.
      // Particles are then admitted only for brighter masonry or strong edges
      // inside the known monument silhouette.
      let skyTotal = 0;
      let skySamples = 0;
      const skyBand = Math.max(2, Math.floor(artworkHeight * 0.055));
      for (let sy = 0; sy < skyBand; sy += 2) {
        for (let sx = Math.floor(width * 0.2); sx < width * 0.8; sx += 4) {
          const si = (sy * width + sx) * 4;
          skyTotal += data[si] * 0.2126 + data[si + 1] * 0.7152 + data[si + 2] * 0.0722;
          skySamples += 1;
        }
      }
      const skyLuma = skySamples ? skyTotal / skySamples : 160;

      for (let gy = gap / 2; gy < artworkHeight; gy += gap) {
        for (let gx = gap / 2; gx < width; gx += gap) {
          // Jitter each sample by up to a quarter cell: enough to break the rigid
          // screen-door grid, small enough to keep spacing even (no clumps/holes).
          const x = clamp(gx + (Math.random() - 0.5) * gap * 0.5, 0, width - 1);
          const y = clamp(gy + (Math.random() - 0.5) * gap * 0.5, 0, artworkHeight - 1);
          const ix = Math.floor(x);
          const iy = Math.floor(y);
          const index = (iy * width + ix) * 4;
          const luma =
            data[index] * 0.2126 +
            data[index + 1] * 0.7152 +
            data[index + 2] * 0.0722;
          const rightIndex = (iy * width + Math.min(ix + gap, width - 1)) * 4;
          const downIndex = (Math.min(iy + gap, artworkHeight - 1) * width + ix) * 4;
          const rightLuma = data[rightIndex] * 0.2126 + data[rightIndex + 1] * 0.7152 + data[rightIndex + 2] * 0.0722;
          const downLuma = data[downIndex] * 0.2126 + data[downIndex + 1] * 0.7152 + data[downIndex + 2] * 0.0722;
          const edge = (Math.abs(luma - rightLuma) + Math.abs(luma - downLuma)) / 92;
          const nx = x / width;
          const ny = y / artworkHeight;
          // Clean reference geometry: central monument, two rear minarets and
          // the two tall front minarets. Uniform sky within these broad bounds
          // is still rejected by the image-derived sky comparison below.
          const centralBuilding =
            nx > 0.275 && nx < 0.725 && ny > 0.035 && ny < 0.84;
          const leftFrontMinaret =
            nx > 0.095 && nx < 0.185 && ny > 0.08 && ny < 0.86;
          const rightFrontMinaret =
            nx > 0.815 && nx < 0.905 && ny > 0.08 && ny < 0.86;
          const leftRearMinaret =
            nx > 0.255 && nx < 0.33 && ny > 0.31 && ny < 0.84;
          const rightRearMinaret =
            nx > 0.67 && nx < 0.745 && ny > 0.31 && ny < 0.84;
          // Runs to the artwork's bottom edge so the full platform is drawn.
          const architecturalBase =
            nx > 0.075 && nx < 0.925 && ny > 0.7;
          const inTajSilhouette =
            centralBuilding ||
            leftFrontMinaret ||
            rightFrontMinaret ||
            leftRearMinaret ||
            rightRearMinaret ||
            architecturalBase;
          const brighterThanSky = (luma - skyLuma) / 88;
          let energy = clamp(Math.max(brighterThanSky, edge), 0, 1);
          const isMasonry = luma > skyLuma + 18;
          const isArchitecturalEdge = edge > 0.2 && luma > skyLuma - 8;
          // The platform (plinth) band. In the photo, dark cypress trees and visitors
          // stand in front of it, which would punch holes in the base; inside this band
          // those pixels become slightly dimmer, sparser masonry so the base reads solid.
          const inPlatform = nx > 0.104 && nx < 0.904 && ny > 0.89;
          const rejected =
            data[index + 3] < 16 ||
            !inTajSilhouette ||
            (!isMasonry && !isArchitecturalEdge) ||
            energy < 0.08;
          if (rejected) {
            if (!inPlatform) continue;
            energy = 0.3 + Math.random() * 0.15;
            if (Math.random() > 0.7) continue;
          } else if (Math.random() > 0.8 + energy * 0.2) continue;
          // Stipple tone: how bright the marble is relative to the sky (gamma-lifted
          // so mid-tones keep detail), or edge strength for carved lines. It drives
          // dot size, opacity and lightness, like a stipple engraving.
          const masonryTone = clamp((luma - skyLuma) / Math.max(1, 255 - skyLuma), 0, 1);
          const tone = rejected
            ? energy
            : clamp(Math.max(Math.pow(masonryTone, 0.75), edge * 0.7), 0.12, 1);

          const positionedY = y + artworkTop;
          const centerX = width * 0.5;
          const centerY = artworkTop + artworkHeight * 0.58;
          const radialAngle = Math.atan2(positionedY - centerY, x - centerX);
          const angle = radialAngle + (Math.random() - 0.5) * 1.7;
          const distance =
            (22 + Math.pow(Math.random(), 0.58) * scatter) *
            (1.12 - energy * 0.22);
          next.push({
            homeX: x,
            homeY: positionedY,
            dustX: x + Math.cos(angle) * distance,
            dustY: positionedY + Math.sin(angle) * distance,
            phase: Math.random() * Math.PI * 2,
            delay: Math.random() * 0.28,
            energy,
            size: 0.5 + tone * 0.95,
            alpha: 0.24 + tone * 0.6,
            tone,
            alignment: reducedMotion ? 1 : 0,
            alignmentVelocity: 0,
          });
        }
      }

      // Build the caption from particles as well, so it shares the exact same
      // scattered resting state, localized hover reveal and spring restoration
      // as the monument rather than appearing as a separate HTML text layer.
      const captionCanvas = document.createElement("canvas");
      captionCanvas.width = width;
      captionCanvas.height = artworkTop;
      const captionCtx = captionCanvas.getContext("2d", { willReadFrequently: true });
      const caption = "Clarity Emerges from Complexity";
      const compactCaption = width < 768;
      const captionLines = compactCaption
        ? ["Clarity Emerges", "from Complexity"]
        : [caption];
      let captionSize = compactCaption
        ? clamp(width * 0.058, 19, 30)
        : clamp(width * 0.038, 24, 42);
      captionCtx.font = `700 ${captionSize}px "Poppins", sans-serif`;
      const maxCaptionWidth = width * (compactCaption ? 0.88 : 0.9);
      const measuredWidth = Math.max(
        ...captionLines.map((line) => captionCtx.measureText(line).width)
      );
      if (measuredWidth > maxCaptionWidth) {
        captionSize *= maxCaptionWidth / measuredWidth;
        captionCtx.font = `700 ${captionSize}px "Poppins", sans-serif`;
      }
      captionCtx.textAlign = "center";
      captionCtx.textBaseline = "middle";
      captionCtx.fillStyle = "white";
      const captionLineHeight = captionSize * 1.22;
      const captionCenterY = compactCaption ? 105 : 100 + captionSize / 2;
      const captionStartY = captionCenterY - ((captionLines.length - 1) * captionLineHeight) / 2;
      captionLines.forEach((line, index) => {
        captionCtx.fillText(line, width / 2, captionStartY + index * captionLineHeight);
      });
      const captionData = captionCtx.getImageData(0, 0, width, artworkTop).data;
      // Text needs a finer, deterministic particle grid than the illustration:
      // sparse/randomly missing dots quickly make small letterforms illegible.
      const captionGap = 2;
      for (let y = captionGap / 2; y < artworkTop; y += captionGap) {
        for (let x = captionGap / 2; x < width; x += captionGap) {
          const alpha = captionData[(Math.floor(y) * width + Math.floor(x)) * 4 + 3] / 255;
          if (alpha < 0.16) continue;
          const centerX = width * 0.5;
          const centerY = artworkTop + artworkHeight * 0.58;
          const radialAngle = Math.atan2(y - centerY, x - centerX);
          const angle = radialAngle + (Math.random() - 0.5) * 1.7;
          const distance = 22 + Math.pow(Math.random(), 0.58) * scatter;
          next.push({
            homeX: x,
            homeY: y,
            dustX: x + Math.cos(angle) * distance,
            dustY: y + Math.sin(angle) * distance,
            phase: Math.random() * Math.PI * 2,
            delay: Math.random() * 0.28,
            energy: alpha,
            size: 0.62 + alpha * 0.82,
            alpha: 0.52 + alpha * 0.48,
            // The caption intentionally behaves opposite to the monument: it
            // is assembled at rest and disperses locally beneath the lens.
            reverseReveal: true,
            tone: -1,
            alignment: 1,
            alignmentVelocity: 0,
          });
        }
      }
      field = packField(next);
    }

    function packField(list) {
      const count = list.length;
      const f32 = () => new Float32Array(count);
      const packed = {
        count,
        homeX: f32(), homeY: f32(), dustX: f32(), dustY: f32(),
        size: f32(), alpha: f32(), organic: f32(),
        driftCos: f32(), driftSin: f32(), driftCosY: f32(), driftSinY: f32(),
        alignment: f32(), velocity: f32(), reverse: new Uint8Array(count),
        tone: f32(),
      };
      list.forEach((particle, i) => {
        packed.homeX[i] = particle.homeX;
        packed.homeY[i] = particle.homeY;
        packed.dustX[i] = particle.dustX;
        packed.dustY[i] = particle.dustY;
        packed.size[i] = particle.size;
        packed.alpha[i] = particle.alpha;
        // Stable per-particle radius variation makes the lens boundary dusty
        // and organic without a visible circular mask. It never changes, so
        // it is computed once here instead of every frame.
        packed.organic[i] =
          Math.sin(particle.phase * 2.7) * 7 +
          Math.sin(particle.homeX * 0.031 + particle.homeY * 0.023) * 5;
        // Drift is sin(t + phase); storing sin/cos of the phase lets each frame
        // compute it with two multiplications via the angle-sum identity.
        packed.driftCos[i] = Math.cos(particle.phase);
        packed.driftSin[i] = Math.sin(particle.phase);
        packed.driftCosY[i] = Math.cos(particle.phase * 1.31);
        packed.driftSinY[i] = Math.sin(particle.phase * 1.31);
        packed.alignment[i] = particle.alignment;
        packed.reverse[i] = particle.reverseReveal ? 1 : 0;
        packed.tone[i] = particle.tone ?? -1;
      });
      return packed;
    }

    function resize() {
      if (!ready || disposed) return;
      width = Math.max(1, Math.round(wrapper.clientWidth));
      const croppedSourceHeight = image.naturalHeight * (cropBottom - cropTop);
      artworkHeight = Math.max(1, Math.round(width * croppedSourceHeight / image.naturalWidth));
      // Reserve a real particle-free band before the artwork. This is an
      // absolute canvas region, not margin outside the footer or a proportional
      // offset that can shrink below the requested visual breathing room.
      // Keep 100px of completely transparent space before the particle caption,
      // plus enough room for its responsive line and a small separation from
      // the Taj Mahal artwork.
      artworkTop = Math.max(170, Math.round(topSpace + 120));
      height = artworkHeight + artworkTop;
      wrapper.style.height = `${height}px`;
      dpr = Math.min(devicePixelRatio || 1, width < 768 ? 1.5 : 2);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      buildParticles();
      draw(performance.now(), 0);
    }

    function draw(time, delta) {
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, width, height);

      const follow = 1 - Math.exp(-delta * 20);
      pointer.x += (pointer.targetX - pointer.x) * follow;
      pointer.y += (pointer.targetY - pointer.y) * follow;
      const strengthDuration = pointer.targetStrength > pointer.strength ? gatherDuration : dissolveDuration;
      pointer.strength += (pointer.targetStrength - pointer.strength) *
        (1 - Math.exp(-delta * (4300 / strengthDuration)));

      const diameter = width < 768 ? mobileLensDiameter : lensDiameter;
      // Phones get a ~40% wider lens so a tap reveals a meaningful part of the Taj.
      const radius = Math.min(diameter / 2, width * (width < 768 ? 0.48 : 0.34));
      const feather = Math.min(lensFeather, radius * 0.65);

      ctx.fillStyle = "oklch(0.8761 0.0758 198.98)";
      if (!field) return;
      const {
        count, homeX, homeY, dustX, dustY, size, alpha, organic,
        driftCos, driftSin, driftCosY, driftSinY, alignment, velocity, reverse, tone,
      } = field;
      const strength = pointer.strength;
      const lensActive = !reducedMotion && strength > 0.0005;
      // organic offsets stay within ±12px, so nothing beyond this reach is touched.
      const reach = radius + 12;
      const reachSq = reach * reach;
      const featherSafe = Math.max(feather, 1);
      const px = pointer.x;
      const py = pointer.y;
      const sinX = Math.sin(time * 0.00032);
      const cosX = Math.cos(time * 0.00032);
      const sinY = Math.sin(time * 0.00024);
      const cosY = Math.cos(time * 0.00024);
      const zoomed = !reducedMotion && lensZoom !== 1;

      for (let i = 0; i < count; i += 1) {
        const hx = homeX[i];
        const hy = homeY[i];
        let influence = 0;
        if (lensActive) {
          const dx = hx - px;
          const dy = hy - py;
          const distanceSq = dx * dx + dy * dy;
          if (distanceSq < reachSq) {
            const inner = Math.max(0, radius + organic[i] - feather);
            const edge = clamp((Math.sqrt(distanceSq) - inner) / featherSafe, 0, 1);
            influence = (1 - smoothstep(edge)) * strength;
          }
        }
        const targetAlignment = reducedMotion
          ? 1
          : reverse[i] ? 1 - influence : influence;

        // Critically damped local spring: each dot independently converges only
        // while its image coordinate lies inside the soft cursor influence.
        // Settled dots (the vast majority) skip the integration entirely.
        let current = alignment[i];
        let speed = velocity[i];
        if (current !== targetAlignment || speed !== 0) {
          const gathering = targetAlignment > current;
          speed += (targetAlignment - current) * (gathering ? 95 : 42) * delta;
          speed *= Math.exp(-(gathering ? 18 : 13) * delta);
          current = clamp(current + speed * delta, 0, 1);
          if (Math.abs(targetAlignment - current) < 0.0001 && Math.abs(speed) < 0.0001) {
            current = targetAlignment;
            speed = 0;
          }
          alignment[i] = current;
          velocity[i] = speed;
        }

        const mix = smoothstep(current);
        const dustMotion = 1 - mix;
        const driftX = (sinX * driftCos[i] + cosX * driftSin[i]) * 1.65 * dustMotion;
        const driftY = (cosY * driftCosY[i] - sinY * driftSinY[i]) * 1.25 * dustMotion;
        let formedX = hx;
        let formedY = hy;
        if (zoomed) {
          const zoom = 1 + (lensZoom - 1) * mix;
          formedX = px + (hx - px) * zoom;
          formedY = py + (hy - py) * zoom;
        }
        const sx = dustX[i];
        const sy = dustY[i];
        const x = sx + (formedX - sx) * mix + driftX;
        const y = sy + (formedY - sy) * mix + driftY;
        const dotSize = size[i] * (0.66 + mix * 0.62);
        ctx.globalAlpha = alpha[i] * (0.42 + mix * 0.58);
        const dotTone = tone[i];
        if (dotTone >= 0 && mix > 0.35) {
          // The sprite's soft rim makes it read smaller than its box; scale to match.
          const spriteSize = dotSize * 1.4;
          ctx.drawImage(
            sprites[Math.min(3, (dotTone * 4) | 0)],
            x - spriteSize / 2,
            y - spriteSize / 2,
            spriteSize,
            spriteSize
          );
        } else {
          ctx.fillRect(x - dotSize / 2, y - dotSize / 2, dotSize, dotSize);
        }
      }
      ctx.globalAlpha = 1;
    }

    function loop(time) {
      if (disposed || !visible || reducedMotion) return;
      const delta = Math.min((time - previousTime) / 1000, 0.05);
      previousTime = time;
      draw(time, delta);
      frame = requestAnimationFrame(loop);
    }
    function start() {
      cancelAnimationFrame(frame);
      previousTime = performance.now();
      if (ready && visible && !reducedMotion) frame = requestAnimationFrame(loop);
    }
    function updatePointer(event) {
      const rect = canvas.getBoundingClientRect();
      pointer.targetX = clamp(event.clientX - rect.left, 0, width);
      pointer.targetY = clamp(event.clientY - rect.top, 0, height);
      // Snap only when the lens has fully faded. Re-entering while it is still
      // dissolving lets it glide to the new spot instead of jumping.
      if (!pointer.active && pointer.strength < 0.02) {
        pointer.x = pointer.targetX;
        pointer.y = pointer.targetY;
      }
      pointer.active = true;
      pointer.targetStrength = 1;
    }
    function onMove(event) {
      if (reducedMotion) return;
      if (event.pointerType !== "touch") {
        updatePointer(event);
        return;
      }
      if (touch.held) {
        updatePointer(event);
      } else if (
        Math.hypot(event.clientX - touch.startX, event.clientY - touch.startY) > TOUCH_SLOP_PX
      ) {
        // Moved before the hold registered: it's a swipe, so let the page scroll.
        clearTimeout(touch.holdTimer);
      }
    }
    function onLeave() {
      pointer.active = false;
      pointer.targetStrength = 0;
    }
    function onPointerEnter(event) {
      if (event.pointerType !== "touch") updatePointer(event);
    }
    function onPointerDown(event) {
      if (event.pointerType !== "touch") {
        updatePointer(event);
        return;
      }
      if (reducedMotion) return;
      clearTimeout(touch.lingerTimer);
      clearTimeout(touch.holdTimer);
      touch.held = false;
      touch.startX = event.clientX;
      touch.startY = event.clientY;
      updatePointer(event);
      touch.holdTimer = setTimeout(() => {
        touch.held = true;
      }, TOUCH_HOLD_MS);
    }
    function endTouch(linger) {
      clearTimeout(touch.holdTimer);
      clearTimeout(touch.lingerTimer);
      touch.held = false;
      if (linger) touch.lingerTimer = setTimeout(onLeave, TOUCH_LINGER_MS);
      else onLeave();
    }
    function onPointerUp(event) {
      // Tap or end of a hold-drag: keep the revealed area for a moment, then dissolve.
      if (event.pointerType === "touch") endTouch(true);
    }
    function onPointerCancel(event) {
      // The browser took the gesture over for scrolling: dissolve right away.
      if (event.pointerType === "touch") endTouch(false);
      else onLeave();
    }
    function onPointerLeave(event) {
      // Touch pointers "leave" after every lift; the up/cancel handlers own touch.
      if (event.pointerType !== "touch") onLeave();
    }
    function onTouchMove(event) {
      // While the lens is held, the finger explores the Taj instead of scrolling.
      if (touch.held && event.cancelable) event.preventDefault();
    }
    function onContextMenu(event) {
      // Stop the long-press menu from interrupting a hold-drag.
      if (touch.held) event.preventDefault();
    }
    function onMotion(event) {
      reducedMotion = event.matches;
      pointer.strength = pointer.targetStrength = 0;
      if (reducedMotion) {
        cancelAnimationFrame(frame);
        draw(performance.now(), 0);
      } else start();
    }

    const resizeObserver = new ResizeObserver(() => {
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(resize, 100);
    });
    const visibilityObserver = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible) start();
      else cancelAnimationFrame(frame);
    }, { rootMargin: "160px" });
    image.onload = () => {
      ready = true;
      resize();
      start();
    };
    image.src = imageSrc;
    resizeObserver.observe(wrapper);
    visibilityObserver.observe(wrapper);
    canvas.addEventListener("pointerenter", onPointerEnter, { passive: true });
    canvas.addEventListener("pointermove", onMove, { passive: true });
    canvas.addEventListener("pointerdown", onPointerDown, { passive: true });
    canvas.addEventListener("pointerup", onPointerUp, { passive: true });
    canvas.addEventListener("pointerleave", onPointerLeave, { passive: true });
    canvas.addEventListener("pointercancel", onPointerCancel, { passive: true });
    canvas.addEventListener("touchmove", onTouchMove, { passive: false });
    canvas.addEventListener("contextmenu", onContextMenu);
    motionQuery.addEventListener?.("change", onMotion);

    return () => {
      disposed = true;
      cancelAnimationFrame(frame);
      clearTimeout(resizeTimer);
      resizeObserver.disconnect();
      visibilityObserver.disconnect();
      clearTimeout(touch.holdTimer);
      clearTimeout(touch.lingerTimer);
      canvas.removeEventListener("pointerenter", onPointerEnter);
      canvas.removeEventListener("pointermove", onMove);
      canvas.removeEventListener("pointerdown", onPointerDown);
      canvas.removeEventListener("pointerup", onPointerUp);
      canvas.removeEventListener("pointerleave", onPointerLeave);
      canvas.removeEventListener("pointercancel", onPointerCancel);
      canvas.removeEventListener("touchmove", onTouchMove);
      canvas.removeEventListener("contextmenu", onContextMenu);
      motionQuery.removeEventListener?.("change", onMotion);
      field = null;
    };
  }, [cropBottom, cropTop, desktopDensity, dissolveDuration, gatherDuration, imageSrc, lensDiameter, lensFeather, lensZoom, mobileDensity, mobileLensDiameter, scatter, topSpace]);

  return (
    <div ref={wrapperRef} className={className} style={{ width: "100%", height: "auto", overflow: "hidden", background: "transparent" }}>
      <canvas ref={canvasRef} role="img" aria-label={alt} style={{ display: "block", width: "100%", height: "auto", background: "transparent", touchAction: "pan-y", WebkitTouchCallout: "none", WebkitUserSelect: "none", userSelect: "none" }} />
    </div>
  );
}
