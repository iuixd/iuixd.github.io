import { GREETING_CONFIG } from "./config";

const MOBILE_BREAKPOINT = 768;
const MAX_PIXEL_RATIO = 2;
const MAX_FRAME_SECONDS = 0.05; // stops flakes jumping after a slow frame

function createFlake(width, height) {
  // One depth value drives size, speed and opacity: near flakes are big, fast and bright.
  const depth = Math.random() ** 1.6;
  return {
    x: Math.random() * width,
    y: Math.random() * height,
    radius: 0.8 + depth * 3,
    speed: 18 + depth * 62,
    opacity: 0.3 + depth * 0.5,
    wind: (Math.random() - 0.5) * 16,
    sway: 6 + Math.random() * 18,
    swayRate: 0.4 + Math.random() * 0.9,
    phase: Math.random() * Math.PI * 2,
  };
}

/** Starts snow on the canvas and returns a function that stops it and removes its listeners. */
export function startSnowfall(canvas) {
  const context = canvas.getContext("2d");
  if (!context) return () => {};

  const motionQuery = window.matchMedia?.("(prefers-reduced-motion: reduce)");
  let flakes = [];
  let width = 0;
  let height = 0;
  let frame = null;
  let lastTime = null;

  const draw = () => {
    context.clearRect(0, 0, width, height);
    context.fillStyle = "#fff";
    for (const flake of flakes) {
      context.globalAlpha = flake.opacity;
      context.beginPath();
      context.arc(flake.x, flake.y, flake.radius, 0, Math.PI * 2);
      context.fill();
    }
  };

  const move = (seconds) => {
    for (const flake of flakes) {
      flake.phase += flake.swayRate * seconds;
      flake.x += (flake.wind + Math.sin(flake.phase) * flake.sway) * seconds;
      flake.y += flake.speed * seconds;

      const edge = flake.radius * 2;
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
    flakes.length = Math.min(flakes.length, count);
    while (flakes.length < count) flakes.push(createFlake(width, height));

    const ratio = Math.min(window.devicePixelRatio || 1, MAX_PIXEL_RATIO);
    canvas.width = Math.round(width * ratio);
    canvas.height = Math.round(height * ratio);
    context.setTransform(ratio, 0, 0, ratio, 0, 0);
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
