import { describe, expect, it } from "vitest";
import { mergeLiveRepos, toRepoList } from "../githubRepos";

const repo = (id, pushed_at, extra = {}) => ({
  id,
  name: `repo-${id}`,
  pushed_at,
  updated_at: "2026-12-25T00:00:00Z",
  fork: false,
  private: false,
  license: null,
  ...extra,
});

describe("toRepoList", () => {
  it("drops forks and sorts by last push, newest first", () => {
    const list = toRepoList([
      repo(1, "2025-06-24T00:00:00Z"),
      repo(2, "2026-12-24T00:00:00Z"),
      repo(3, "2026-12-25T00:00:00Z", { fork: true }),
    ]);
    expect(list.map((r) => r.id)).toEqual([2, 1]);
  });
});

describe("mergeLiveRepos", () => {
  it("takes live data for public repos and keeps saved private ones", () => {
    const saved = [
      repo(1, "2025-01-01T00:00:00Z"),
      repo(2, "2025-01-01T00:00:00Z"),
      repo(9, "2026-01-01T00:00:00Z", { private: true }),
    ];
    const merged = mergeLiveRepos(saved, [repo(1, "2026-12-24T00:00:00Z")]);
    expect(merged.map((r) => r.id)).toEqual([1, 9]);
    expect(merged[0].pushed_at).toBe("2026-12-24T00:00:00Z");
  });
});
