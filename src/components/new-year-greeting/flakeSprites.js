const ARMS = 6;
const TURN = Math.PI / 3; // ice grows, and branches, at 60 degrees
const VARIANTS = 9;

const between = (min, max) => min + Math.random() * (max - min);

function createCanvas(size) {
  const canvas = document.createElement("canvas");
  canvas.width = size;
  canvas.height = size;
  return canvas;
}

/**
 * The plan of one crystal, from centre (0) to tip (1). All six arms share it, as in real snow.
 * "fern" is feathery, "star" has a few strong branches, "plate" a wide centre and short arms.
 */
function createCrystal(type) {
  const core = { fern: between(0.07, 0.11), star: between(0.14, 0.2), plate: between(0.34, 0.44) }[type];
  const pairs = { fern: 6, star: 4, plate: 3 }[type];
  const longest = { fern: between(0.36, 0.44), star: between(0.3, 0.42), plate: between(0.18, 0.26) }[type];
  const peak = between(0.35, 0.5); // how far along the arm its longest branches grow
  const weight = { fern: 0.03, star: 0.046, plate: 0.05 }[type];

  const lines = [{ x1: core * 0.5, y1: 0, x2: 1, y2: 0, width: weight * 1.35 }];
  const start = core + 0.1;
  for (let i = 0; i < pairs; i += 1) {
    const at = start + (i / pairs) * (0.95 - start) + between(-0.012, 0.012);
    const taper = at < peak ? at / peak : (1.06 - at) / (1.06 - peak);
    // The second limit keeps branches of neighbouring arms from growing into each other.
    const length = Math.min(longest * taper * between(0.85, 1.1), at * 0.56);
    const dx = Math.cos(TURN) * length;
    const dy = Math.sin(TURN) * length;
    for (const side of [-1, 1]) {
      lines.push({ x1: at, y1: 0, x2: at + dx, y2: dy * side, width: weight });
      if (type !== "fern" && length > 0.2) {
        const x = at + dx * 0.55;
        const y = dy * 0.55 * side;
        lines.push({ x1: x, y1: y, x2: x + length * 0.34, y2: y, width: weight * 0.8 });
      }
    }
  }
  return { core, lines };
}

function traceHexagon(context, radius) {
  context.beginPath();
  for (let i = 0; i < ARMS; i += 1) {
    context.lineTo(Math.cos(i * TURN) * radius, Math.sin(i * TURN) * radius);
  }
  context.closePath();
}

/** Draws a crystal as clear ice: a see-through body, a shaded side and a lit, sharper ridge. */
function drawCrystal({ core, lines }, size) {
  const canvas = createCanvas(size);
  const context = canvas.getContext("2d");
  const radius = size * 0.47;
  const relief = Math.max(0.011, 0.3 / radius); // shift between the lit and the shaded side

  // Lines of one width are drawn together, which is far quicker than one at a time.
  const paths = new Map();
  for (const { x1, y1, x2, y2, width } of lines) {
    if (!paths.has(width)) paths.set(width, new Path2D());
    paths.get(width).moveTo(x1, y1);
    paths.get(width).lineTo(x2, y2);
  }

  const strokeArms = (shift, thickness, color) => {
    context.strokeStyle = color;
    for (let i = 0; i < ARMS; i += 1) {
      context.setTransform(radius, 0, 0, radius, size / 2 + shift * radius, size / 2 + shift * radius);
      context.rotate(i * TURN);
      for (const [width, path] of paths) {
        context.lineWidth = width * thickness;
        context.stroke(path);
      }
    }
  };

  context.lineCap = "round";
  context.lineJoin = "round";
  strokeArms(relief, 1.25, "rgba(70, 132, 150, 0.5)");
  strokeArms(0, 1, "rgba(176, 216, 228, 0.6)");
  strokeArms(-relief, 0.5, "rgba(250, 254, 255, 0.95)");

  // The plate in the middle: six facets, each catching the light differently.
  context.setTransform(radius, 0, 0, radius, size / 2, size / 2);
  for (let i = 0; i < ARMS; i += 1) {
    const facing = 0.5 - 0.5 * Math.cos((i + 0.5) * TURN - Math.PI / 4); // lit from the top left
    context.fillStyle = `rgba(205, 234, 243, ${0.14 + facing * 0.4})`;
    context.beginPath();
    context.moveTo(0, 0);
    context.lineTo(Math.cos(i * TURN) * core, Math.sin(i * TURN) * core);
    context.lineTo(Math.cos((i + 1) * TURN) * core, Math.sin((i + 1) * TURN) * core);
    context.fill();
  }
  context.strokeStyle = "rgba(240, 250, 253, 0.8)";
  context.lineWidth = 0.022;
  traceHexagon(context, core);
  context.stroke();
  context.strokeStyle = "rgba(240, 250, 253, 0.4)";
  traceHexagon(context, core * 0.58);
  context.stroke();
  return canvas;
}

/** An out-of-focus copy. Uses a shadow because Safari has long lacked canvas filters. */
function blur(source, amount) {
  const size = source.width;
  const canvas = createCanvas(size);
  const context = canvas.getContext("2d");
  const inset = amount * 2;
  context.shadowColor = "#d3ebf3";
  context.shadowBlur = amount * 2;
  context.shadowOffsetX = size * 2; // the sharp original is drawn off the canvas
  context.drawImage(source, inset - size * 2, inset, size - inset * 2, size - inset * 2);
  return canvas;
}

/**
 * Draws every crystal once per distance, so each frame only has to copy them. Each is drawn close
 * to the size it is shown at, because shrinking thin lines a lot makes them shimmer.
 */
export function createSprites(pixelRatio) {
  const types = ["fern", "star", "plate"];
  const crystals = Array.from({ length: VARIANTS }, (_, i) => createCrystal(types[i % types.length]));
  const at = (size, softness, count = VARIANTS) =>
    crystals.slice(0, count).map((crystal) => {
      const sharp = drawCrystal(crystal, Math.round(size * pixelRatio));
      return softness ? blur(sharp, size * pixelRatio * softness) : sharp;
    });

  return {
    far: at(12, 0.045, 3),
    middle: at(18, 0.016, 6),
    focus: at(30, 0),
    near: at(40, 0.042, 3), // shown larger than this, which only softens it further
  };
}
