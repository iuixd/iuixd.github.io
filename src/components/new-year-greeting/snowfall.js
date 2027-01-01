import { GREETING_CONFIG } from "./config";
import { createSprites } from "./flakeSprites";

const MOBILE_BREAKPOINT = 768;
const MAX_PIXEL_RATIO = 2;
const MAX_FRAME_SECONDS = 0.05; // stops flakes jumping after a slow frame

const between = (min, max) => min + Math.random() * (max - min);
const pick = (list) => list[Math.floor(Math.random() * list.length)];

/**
 * Snow as a camera sees it: most of it far off and faint, a few crystals in sharp focus, and now
 * and then one drifting past too close to focus on. Listed far to near, and drawn in that order.
 * "pull" is how strongly the breeze moves it: nearer things cross the view faster.
 */
const LAYERS = [
  { name: "far", share: 0.48, size: [6, 10], speed: [13, 21], opacity: [0.35, 0.58], pull: 0.35 },
  { name: "middle", share: 0.35, size: [11, 16], speed: [24, 36], opacity: [0.62, 0.88], pull: 0.65 },
  { name: "focus", share: 0.13, size: [19, 28], speed: [38, 52], opacity: [0.8, 1], pull: 1 },
  { name: "near", share: 0.04, size: [38, 58], speed: [58, 78], opacity: [0.17, 0.27], pull: 1.9 },
];

function createFlake(layer, width, height, sprites) {
  return {
    sprite: pick(sprites[layer.name]),
    size: between(...layer.size),
    speed: between(...layer.speed),
    opacity: between(...layer.opacity),
    pull: layer.pull * between(0.8, 1.2),
    x: Math.random() * width,
    y: Math.random() * height,
    sway: between(4, 12) * layer.pull,
    swayRate: between(0.4, 1.1),
    phase: Math.random() * Math.PI * 2,
    spin: Math.random() * Math.PI * 2,
    spinRate: between(-0.35, 0.35),
    axis: Math.random() * Math.PI, // the line it tips over, which stays put while it spins
    tilt: Math.random() * Math.PI * 2,
    tiltRate: between(0.25, 0.7),
  };
}

function createFlakes(count, width, height, sprites) {
  return LAYERS.flatMap((layer) =>
    Array.from({ length: Math.round(count * layer.share) }, () =>
      createFlake(layer, width, height, sprites)
    )
  );
}

/** One breeze for all the snow, in pixels per second. It swells and eases without repeating. */
const breezeAt = (time) => 7 + 9 * Math.sin(time * 0.23) + 5 * Math.sin(time * 0.61 + 1.3);

/** Starts snow on the canvas and returns a function that stops it and removes its listeners. */
export function startSnowfall(canvas) {
  const context = canvas.getContext("2d");
  if (!context) return () => {};

  const motionQuery = window.matchMedia?.("(prefers-reduced-motion: reduce)");
  const pixelRatio = () => Math.min(window.devicePixelRatio || 1, MAX_PIXEL_RATIO);
  let ratio = pixelRatio();
  const sprites = createSprites(ratio);
  let flakes = [];
  let flakeCount = 0;
  let width = 0;
  let height = 0;
  let frame = null;
  let lastTime = null;
  let elapsed = Math.random() * 100;

  const draw = () => {
    context.setTransform(ratio, 0, 0, ratio, 0, 0);
    context.clearRect(0, 0, width, height);
    const reach = Math.hypot(width, height) / 2;
    for (const { sprite, size, x, y, opacity, spin, axis, tilt } of flakes) {
      const facing = Math.abs(Math.cos(tilt)); // 1 is flat to the viewer, 0 edge-on
      // The light comes from the artwork, so snow dims towards the corners...
      const light = 1 - 0.3 * Math.min(1, Math.hypot(x - width / 2, y - height / 2) / reach);
      // ...and a crystal flashes for a moment as it turns to face it.
      context.globalAlpha = Math.min(1, opacity * light * (0.82 + 0.5 * facing ** 8));
      context.setTransform(ratio, 0, 0, ratio, x * ratio, y * ratio);
      context.rotate(axis);
      context.scale(1, 0.3 + 0.7 * facing);
      context.rotate(spin - axis);
      context.drawImage(sprite, -size / 2, -size / 2, size, size);
    }
  };

  const move = (seconds) => {
    elapsed += seconds;
    const breeze = breezeAt(elapsed);
    for (const flake of flakes) {
      flake.phase += flake.swayRate * seconds;
      flake.spin += flake.spinRate * seconds;
      flake.tilt += flake.tiltRate * seconds;
      flake.x += (breeze * flake.pull + Math.sin(flake.phase) * flake.sway) * seconds;
      flake.y += flake.speed * seconds;

      const edge = flake.size / 2;
      if (flake.y > height + edge) {
        flake.y = -edge;
        flake.x = Math.random() * width;
      }
      if (flake.x > width + edge) flake.x = -edge;
      else if (flake.x < -edge) flake.x = width + edge;
    }
  };

  const tick = (time) => {
    const seconds = lastTime === null ? 0 : (time - lastTime) / 1000;
    lastTime = time;
    move(Math.min(seconds, MAX_FRAME_SECONDS));
    draw();
    frame = requestAnimationFrame(tick);
  };

  const pause = () => {
    if (frame !== null) cancelAnimationFrame(frame);
    frame = null;
    lastTime = null;
  };

  // Moves only while the tab is visible and motion is welcome; otherwise the snow stands still.
  const update = () => {
    pause();
    draw();
    if (!document.hidden && !motionQuery?.matches) frame = requestAnimationFrame(tick);
  };

  const resize = () => {
    const nextWidth = canvas.clientWidth;
    const nextHeight = canvas.clientHeight;
    for (const flake of flakes) {
      flake.x *= nextWidth / (width || nextWidth || 1);
      flake.y *= nextHeight / (height || nextHeight || 1);
    }
    width = nextWidth;
    height = nextHeight;

    const { desktop, mobile } = GREETING_CONFIG.flakeCount;
    const count = window.innerWidth < MOBILE_BREAKPOINT ? mobile : desktop;
    if (count !== flakeCount) {
      flakeCount = count;
      flakes = createFlakes(count, width, height, sprites);
    }

    ratio = pixelRatio(); // changes with zoom, or on another screen
    canvas.width = Math.round(width * ratio);
    canvas.height = Math.round(height * ratio);
    context.imageSmoothingQuality = "high"; // resizing a canvas resets this
    draw();
  };

  resize();
  update();
  window.addEventListener("resize", resize);
  document.addEventListener("visibilitychange", update);
  motionQuery?.addEventListener?.("change", update);

  return () => {
    pause();
    window.removeEventListener("resize", resize);
    document.removeEventListener("visibilitychange", update);
    motionQuery?.removeEventListener?.("change", update);
  };
}
