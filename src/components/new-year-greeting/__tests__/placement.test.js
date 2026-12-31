import { describe, expect, it } from "vitest";
import { DEFAULT_SPOT, pickSpot } from "../placement";

const viewport = { width: 390, height: 844 };
const rect = (left, top, width, height) => ({ left, top, right: left + width, bottom: top + height });
const bottomRight = rect(320, 780, 70, 64);
const bottomLeft = rect(0, 780, 70, 64);

describe("pickSpot", () => {
  it("stays put while its spot is free", () => {
    const left = { side: "left", lift: 0 };
    expect(pickSpot(left, viewport, [], [])).toBe(left);
  });

  it("moves to the other corner, then upwards", () => {
    expect(pickSpot(DEFAULT_SPOT, viewport, [bottomRight], [])).toEqual({ side: "left", lift: 0 });
    expect(pickSpot(DEFAULT_SPOT, viewport, [bottomRight, bottomLeft], [])).toEqual({
      side: "right",
      lift: 56,
    });
  });

  it("never climbs into the header on short screens", () => {
    const short = { width: 844, height: 390 };
    const belowHeader = rect(0, 74, 844, 316);
    expect(pickSpot(DEFAULT_SPOT, short, [belowHeader], [])).toBe(DEFAULT_SPOT);
  });

  it("covers text rather than a control when nothing is free", () => {
    const everywhere = rect(0, 0, 390, 844);
    const allButLeft = rect(100, 0, 290, 844);
    expect(pickSpot(DEFAULT_SPOT, viewport, [allButLeft], [everywhere]).side).toBe("left");
  });
});
