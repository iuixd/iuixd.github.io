// Build-time repo fetch. Runs via predev/prebuild so the token (if present)
// never ships to the browser — only the resulting JSON does. The GitHub page shows
// this list immediately, then refreshes it from the public API.
import { writeFile, mkdir } from "node:fs/promises";
import path from "node:path";
import { PUBLIC_REPOS_URL, toRepoList } from "../src/data/githubRepos.js";

const OUT_PATH = path.resolve("src/data/repos.json");
const token = process.env.GITHUB_TOKEN;

const headers = {
  Accept: "application/vnd.github+json",
  "X-GitHub-Api-Version": "2022-11-28",
};
if (token) headers.Authorization = `Bearer ${token}`;

// Authenticated: list all repos the token's owner has, including private.
// Unauthenticated fallback: public repos only (same request the page makes).
const url = token
  ? "https://api.github.com/user/repos?affiliation=owner&sort=pushed&per_page=100"
  : PUBLIC_REPOS_URL;

async function main() {
  const res = await fetch(url, { headers });
  if (!res.ok) {
    throw new Error(`GitHub API request failed: ${res.status} ${res.statusText}`);
  }
  const data = await res.json();

  const repos = toRepoList(data);

  await mkdir(path.dirname(OUT_PATH), { recursive: true });
  await writeFile(OUT_PATH, JSON.stringify(repos, null, 2) + "\n");
  console.log(
    `[fetch-repos] wrote ${repos.length} repos to ${path.relative(process.cwd(), OUT_PATH)}` +
      (token ? " (authenticated: includes private)" : " (unauthenticated: public only)")
  );
}

main().catch((err) => {
  console.error("[fetch-repos] failed:", err.message);
  process.exit(1);
});
