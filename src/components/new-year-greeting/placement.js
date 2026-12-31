const SIZE = 44;
const INSET = 12;
const CLEARANCE = 4;
const LIFT_STEP = 14;
const MAX_LIFT = 336;
const HEADER_HEIGHT = 74;
const CONTROLS =
  'a[href], button, input, select, textarea, iframe, video[controls], [role="button"], [tabindex="0"]';

// Right corner first, then left; then the same two, a little higher each time.
const SPOTS = [];
for (let lift = 0; lift <= MAX_LIFT; lift += LIFT_STEP) {
  SPOTS.push({ side: "right", lift }, { side: "left", lift });
}

export const DEFAULT_SPOT = SPOTS[0];

function overlaps(a, b) {
  return a.left < b.right && a.right > b.left && a.top < b.bottom && a.bottom > b.top;
}

/** Picks the first spot that covers nothing, keeping the current one while it stays free. */
export function pickSpot(current, { width, height }, controls, texts) {
  const cost = ({ side, lift }) => {
    const left = side === "left" ? INSET : width - INSET - SIZE;
    const top = height - INSET - SIZE - lift;
    const box = {
      left: left - CLEARANCE,
      right: left + SIZE + CLEARANCE,
      top: top - CLEARANCE,
      bottom: top + SIZE + CLEARANCE,
    };
    // When everything is taken, covering text is better than covering a control.
    return (
      (controls.some((rect) => overlaps(box, rect)) ? 2 : 0) +
      (texts.some((rect) => overlaps(box, rect)) ? 1 : 0)
    );
  };

  let best = current;
  let bestCost = cost(current);
  for (const spot of SPOTS) {
    if (bestCost === 0) break;
    if (height - INSET - SIZE - spot.lift < HEADER_HEIGHT + CLEARANCE) break;
    const spotCost = cost(spot);
    if (spotCost < bestCost) {
      best = spot;
      bestCost = spotCost;
    }
  }
  return best;
}

/** Finds a free spot for the snowflake button among the controls and text now on screen. */
export function findFreeSpot(current, root) {
  const viewport = { width: document.documentElement.clientWidth, height: window.innerHeight };
  const bandTop = viewport.height - INSET - SIZE - MAX_LIFT - CLEARANCE;
  const inBand = (rect) =>
    rect.width > 2 && rect.height > 2 && rect.bottom > bandTop && rect.top < viewport.height;

  const controls = [...root.querySelectorAll(CONTROLS)]
    .map((element) => element.getBoundingClientRect())
    .filter(inBand);

  const texts = [];
  const range = document.createRange();
  const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
  while (walker.nextNode()) {
    if (!walker.currentNode.data.trim()) continue;
    range.selectNodeContents(walker.currentNode);
    texts.push(...[...range.getClientRects()].filter(inBand));
  }

  return pickSpot(current, viewport, controls, texts);
}
