import { GREETING_CONFIG } from "./config";

/** YYYY-MM-DD in local time, so days compare as plain strings with no UTC shift. */
function localDay(date) {
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${date.getFullYear()}-${month}-${day}`;
}

export function isInSeason(now = new Date(), { startDate, endDate } = GREETING_CONFIG) {
  const today = localDay(now);
  return today >= startDate && today <= endDate;
}

/** Accepts /?greeting=preview#/about and /#/about?greeting=preview (the site uses hash routes). */
export function isPreview({ search, hash } = window.location) {
  const hashQuery = hash.includes("?") ? hash.slice(hash.indexOf("?")) : "";
  return [search, hashQuery].some(
    (query) => new URLSearchParams(query).get("greeting") === "preview"
  );
}

export function hasSeenGreeting() {
  try {
    return window.localStorage.getItem(GREETING_CONFIG.storageKey) === "true";
  } catch {
    return false;
  }
}

export function markGreetingSeen() {
  try {
    window.localStorage.setItem(GREETING_CONFIG.storageKey, "true");
  } catch {
    // Storage is optional; showing and hiding still work for this page view.
  }
}
