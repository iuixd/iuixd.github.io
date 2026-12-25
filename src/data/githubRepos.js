// Shared by the build-time fetch (scripts/fetch-repos.mjs) and the GitHub page's
// live refresh, so the saved list and the live list always have the same shape.
export const PUBLIC_REPOS_URL =
  "https://api.github.com/users/iuixd/repos?sort=pushed&per_page=100";

const MAX_REPOS = 15;

const newestPushFirst = (a, b) => new Date(b.pushed_at) - new Date(a.pushed_at);

// Trims a GitHub API response down to what the page shows. pushed_at is the last
// code push; updated_at isn't used because pushes don't reliably move it.
export function toRepoList(data) {
  return data
    .filter((repo) => !repo.fork)
    .sort(newestPushFirst)
    .slice(0, MAX_REPOS)
    .map((repo) => ({
      id: repo.id,
      name: repo.name,
      html_url: repo.html_url,
      description: repo.description,
      language: repo.language,
      stargazers_count: repo.stargazers_count,
      license: repo.license ? { name: repo.license.name } : null,
      pushed_at: repo.pushed_at,
      private: repo.private,
    }));
}

// The live request is unauthenticated and only sees public repos, so any private
// ones saved at build time are carried over.
export function mergeLiveRepos(savedRepos, liveData) {
  const live = toRepoList(liveData);
  const liveIds = new Set(live.map((repo) => repo.id));
  const savedPrivate = savedRepos.filter((repo) => repo.private && !liveIds.has(repo.id));
  return [...live, ...savedPrivate].sort(newestPushFirst).slice(0, MAX_REPOS);
}
