import { useEffect, useRef } from "react";

// Gold-medal celebration: two podium confetti cannons fire up from the bottom corners,
// a champagne bottle sprays from the podium (bottom centre) while sweeping side to side,
// then a slower confetti drizzle falls from the top. Everything is drawn on one canvas so
// a few hundred pieces stay smooth, and the loop stops itself once the last piece is gone.
// It mounts with the results overlay, so it replays on every gold finish.

// [front, back] faces: a flipping piece alternates between them, which reads as paper
// catching the light. Brand palette: gold, white and the site's teal.
const PAPER_COLORS = [
  ["#ffd65a", "#b8860b"],
  ["#f5c542", "#a87408"],
  ["#fff1b8", "#c9a227"],
  ["#ffffff", "#c8d8d8"],
  ["#00c0c7", "#00838a"],
  ["#70e0de", "#2a9d9a"],
];

const CANNON_WAVES = [
  { at: 0, count: 70 },
  { at: 0.28, count: 45 },
];
const CHAMPAGNE_START = 0.12;
const CHAMPAGNE_END = 1.9;
const DRIZZLE_START = 0.7;
const DRIZZLE_END = 5.6;
const MAX_DURATION = 11;

const rand = (min, max) => min + Math.random() * (max - min);
const pick = (list) => list[Math.floor(Math.random() * list.length)];

function makePaper(x, y, vx, vy, scale) {
  const shape = Math.random();
  const isStrip = shape < 0.55;
  const isCircle = shape > 0.85;
  const w = (isStrip ? rand(9, 14) : rand(6, 9)) * scale;
  return {
    kind: "paper",
    x,
    y,
    vx,
    vy,
    w,
    h: isStrip ? w * rand(0.35, 0.45) : w,
    circle: isCircle,
    color: pick(PAPER_COLORS),
    rotation: rand(0, Math.PI * 2),
    spin: rand(-7, 7),
    flip: rand(0, Math.PI * 2),
    flipSpeed: rand(5, 13),
    swayPhase: rand(0, Math.PI * 2),
    swayFreq: rand(1.6, 3.2),
    swayAmp: rand(14, 34) * scale,
    age: 0,
  };
}

export default function GoldCelebration({ className }) {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return undefined;
    if (window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) return undefined;
    const ctx = canvas.getContext("2d");
    if (!ctx) return undefined;

    let width = 1;
    let height = 1;
    let dpr = 1;
    let scale = 1;
    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      width = Math.max(1, rect.width);
      height = Math.max(1, rect.height);
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      // Physics is tuned for a ~600px tall stage; scale it so small and large game
      // sizes get the same composition.
      scale = Math.min(1.4, Math.max(0.6, height / 600));
    };
    resize();
    const resizeObserver = new ResizeObserver(resize);
    resizeObserver.observe(canvas);

    const papers = [];
    const drops = [];
    const wavesFired = new Set();
    let champagneCarry = 0;
    let drizzleCarry = 0;
    let elapsed = 0;
    let last = performance.now();
    let frame = 0;

    function fireCannons(count) {
      for (const side of [-1, 1]) {
        const originX = side < 0 ? width * 0.04 : width * 0.96;
        const originY = height + 6;
        for (let i = 0; i < count; i += 1) {
          // Up and inward: about 62° above horizontal with some spread.
          const angle = rand(55, 82) * (Math.PI / 180);
          const speed = rand(1150, 1900) * scale;
          papers.push(
            makePaper(
              originX + rand(-8, 8),
              originY,
              -side * Math.cos(angle) * speed * rand(0.6, 1.5),
              -Math.sin(angle) * speed,
              scale
            )
          );
        }
      }
    }

    function emitChampagne(dt) {
      champagneCarry += dt * 420;
      const t = elapsed - CHAMPAGNE_START;
      // The winner sweeps the bottle across the podium; the jet starts strong and tapers.
      const sweep = Math.sin(t * 3.1) * 0.5;
      const power = 1 - Math.min(1, t / (CHAMPAGNE_END - CHAMPAGNE_START)) * 0.45;
      while (champagneCarry >= 1) {
        champagneCarry -= 1;
        const angle = -Math.PI / 2 + sweep + rand(-0.16, 0.16);
        const speed = rand(1250, 1850) * scale * power;
        const foam = Math.random() < 0.16;
        drops.push({
          foam,
          x: width / 2 + rand(-4, 4),
          y: height + 4,
          vx: Math.cos(angle) * speed * (foam ? 0.6 : 1),
          vy: Math.sin(angle) * speed * (foam ? 0.6 : 1),
          size: foam ? rand(3, 7) * scale : rand(1.1, 2.4) * scale,
          life: foam ? rand(0.8, 1.3) : rand(1.5, 2.3),
          age: 0,
        });
      }
    }

    function emitDrizzle(dt) {
      const t = (elapsed - DRIZZLE_START) / (DRIZZLE_END - DRIZZLE_START);
      drizzleCarry += dt * 30 * (1 - t * 0.7);
      while (drizzleCarry >= 1) {
        drizzleCarry -= 1;
        papers.push(makePaper(rand(0, width), rand(-30, -10), rand(-30, 30) * scale, rand(40, 110) * scale, scale));
      }
    }

    function step(dt) {
      elapsed += dt;
      CANNON_WAVES.forEach((wave, index) => {
        if (!wavesFired.has(index) && elapsed >= wave.at) {
          wavesFired.add(index);
          fireCannons(wave.count);
        }
      });
      if (elapsed >= CHAMPAGNE_START && elapsed < CHAMPAGNE_END) emitChampagne(dt);
      if (elapsed >= DRIZZLE_START && elapsed < DRIZZLE_END) emitDrizzle(dt);

      // Paper: light drag while it flies out of the cannon, then strong air drag for a
      // slow ~200px/s fluttering fall.
      const paperGravity = 620 * scale;
      for (let i = papers.length - 1; i >= 0; i -= 1) {
        const p = papers[i];
        p.age += dt;
        const paperDrag = Math.exp(-(1.3 + Math.min(1, p.age / 0.9) * 1.7) * dt);
        p.vx *= paperDrag;
        p.vy = p.vy * paperDrag + paperGravity * dt;
        p.x += p.vx * dt;
        p.y += p.vy * dt;
        p.rotation += p.spin * dt;
        p.flip += p.flipSpeed * dt;
        if (p.y > height + 40 || p.age > 9) papers.splice(i, 1);
      }

      // Champagne: heavier droplets keep their arc longer than paper, then rain down.
      const dropDrag = Math.exp(-1.15 * dt);
      const foamDrag = Math.exp(-2.6 * dt);
      const dropGravity = 980 * scale;
      for (let i = drops.length - 1; i >= 0; i -= 1) {
        const d = drops[i];
        d.age += dt;
        const drag = d.foam ? foamDrag : dropDrag;
        d.vx *= drag;
        d.vy = d.vy * drag + dropGravity * (d.foam ? 0.45 : 1) * dt;
        d.x += d.vx * dt;
        d.y += d.vy * dt;
        if (d.age > d.life || d.y > height + 30) drops.splice(i, 1);
      }
    }

    function draw() {
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, width, height);

      // Champagne first, so paper flutters in front of the spray.
      ctx.lineCap = "round";
      for (const d of drops) {
        const fade = 1 - d.age / d.life;
        if (d.foam) {
          ctx.globalAlpha = 0.14 * fade;
          ctx.fillStyle = "#ffe9a8";
          ctx.beginPath();
          ctx.arc(d.x, d.y, d.size * (1 + d.age * 1.6), 0, Math.PI * 2);
          ctx.fill();
        } else {
          // A short streak along the velocity reads as flying liquid, not dots.
          ctx.globalAlpha = 0.85 * fade;
          ctx.strokeStyle = "#ffe08a";
          ctx.lineWidth = d.size;
          ctx.beginPath();
          ctx.moveTo(d.x, d.y);
          ctx.lineTo(d.x - d.vx * 0.016, d.y - d.vy * 0.016);
          ctx.stroke();
          ctx.globalAlpha = 0.9 * fade;
          ctx.fillStyle = "#fffbea";
          ctx.fillRect(d.x - d.size * 0.35, d.y - d.size * 0.35, d.size * 0.7, d.size * 0.7);
        }
      }

      for (const p of papers) {
        // Sway grows in as the burst slows, so the cannon arc stays clean.
        const settle = Math.min(1, p.age / 1.2);
        const x = p.x + Math.sin(p.age * p.swayFreq + p.swayPhase) * p.swayAmp * settle;
        const turn = Math.cos(p.flip);
        const faceWidth = Math.max(0.12, Math.abs(turn));
        const cos = Math.cos(p.rotation);
        const sin = Math.sin(p.rotation);
        ctx.setTransform(dpr * cos, dpr * sin, -dpr * sin, dpr * cos, dpr * x, dpr * p.y);
        ctx.globalAlpha = p.age > 7.5 ? Math.max(0, (9 - p.age) / 1.5) : 1;
        // A face turned straight at the viewer catches a highlight, like foil.
        ctx.fillStyle = Math.abs(turn) > 0.93 && turn > 0 ? "#fffbe8" : turn > 0 ? p.color[0] : p.color[1];
        const w = p.w * faceWidth;
        if (p.circle) {
          ctx.beginPath();
          ctx.ellipse(0, 0, w / 2, p.h / 2, 0, 0, Math.PI * 2);
          ctx.fill();
        } else {
          ctx.fillRect(-w / 2, -p.h / 2, w, p.h);
        }
      }
      ctx.globalAlpha = 1;
      ctx.setTransform(1, 0, 0, 1, 0, 0);
    }

    function loop(now) {
      const dt = Math.min((now - last) / 1000, 0.05);
      last = now;
      step(dt);
      draw();
      const emitting = elapsed < DRIZZLE_END;
      if ((emitting || papers.length || drops.length) && elapsed < MAX_DURATION) {
        frame = requestAnimationFrame(loop);
      } else {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
      }
    }
    frame = requestAnimationFrame(loop);

    return () => {
      cancelAnimationFrame(frame);
      resizeObserver.disconnect();
    };
  }, []);

  return <canvas ref={canvasRef} className={className} aria-hidden="true" />;
}
