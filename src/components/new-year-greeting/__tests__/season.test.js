import { afterEach, describe, expect, it, vi } from "vitest";
import { hasSeenGreeting, isInSeason, isPreview, markGreetingSeen } from "../season";

const dates = { startDate: "2026-12-31", endDate: "2027-01-07" };

describe("isInSeason", () => {
  it("runs from the first local minute of 31 Dec 2026 to the last of 7 Jan 2027", () => {
    expect(isInSeason(new Date(2026, 11, 30, 23, 59, 59), dates)).toBe(false);
    expect(isInSeason(new Date(2026, 11, 31, 0, 0, 0), dates)).toBe(true);
    expect(isInSeason(new Date(2027, 0, 7, 23, 59, 59), dates)).toBe(true);
    expect(isInSeason(new Date(2027, 0, 8, 0, 0, 0), dates)).toBe(false);
  });

  it("does not run in other years", () => {
    expect(isInSeason(new Date(2025, 11, 31), dates)).toBe(false);
    expect(isInSeason(new Date(2028, 0, 1), dates)).toBe(false);
  });
});

describe("isPreview", () => {
  it("reads the option before or after the hash route", () => {
    expect(isPreview({ search: "?greeting=preview", hash: "#/about" })).toBe(true);
    expect(isPreview({ search: "", hash: "#/about?greeting=preview" })).toBe(true);
  });

  it("ignores anything else", () => {
    expect(isPreview({ search: "", hash: "" })).toBe(false);
    expect(isPreview({ search: "?greeting=other", hash: "#/greeting=preview" })).toBe(false);
  });
});

describe("saved choice", () => {
  afterEach(() => vi.unstubAllGlobals());

  it("remembers that the greeting was seen", () => {
    const store = new Map();
    vi.stubGlobal("window", {
      localStorage: {
        getItem: (key) => store.get(key) ?? null,
        setItem: (key, value) => store.set(key, value),
      },
    });
    expect(hasSeenGreeting()).toBe(false);
    markGreetingSeen();
    expect(hasSeenGreeting()).toBe(true);
  });

  it("never throws when storage is blocked", () => {
    vi.stubGlobal("window", {
      get localStorage() {
        throw new Error("blocked");
      },
    });
    expect(hasSeenGreeting()).toBe(false);
    expect(() => markGreetingSeen()).not.toThrow();
  });
});
