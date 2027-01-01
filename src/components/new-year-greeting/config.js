/** Everything you are likely to change about the New Year greeting lives here. */
export const GREETING_CONFIG = {
  // false turns the whole feature off, including ?greeting=preview.
  enabled: true,

  // First and last day it runs (YYYY-MM-DD, both included), in the visitor's local time.
  startDate: "2026-12-31",
  endDate: "2027-01-07",

  // Files in public/. The GIF is the backup for browsers that will not play the video by
  // themselves. greeting-2027.webp, next to this file, is the still for reduced motion.
  video: "/assets/happy-new-year-2027.mp4",
  mobileVideo: "/assets/happy-new-year-2027-mobile.mp4", // same video, 864x1080, 2 MB not 11
  gif: "/assets/new-year-2027.gif",

  // The visible words are part of the video. These are the same words for screen readers:
  // if you replace the video, update them to match.
  heading: "Happy New Year 2027",
  message: [
    "To you and everyone at home! May 2027 be kind to all of us and bring peace to the world.",
    "With love, Sri & family!",
    "Spend with purpose: save for freedom, cut unused costs, invest in skills.",
    "Stay close to people: meet in person, choose friends over followers, keep free time.",
    "Save more. Connect more. Happy 2027!",
  ].join(" "),

  enterLabel: "Enter site",
  closeLabel: "Close New Year greeting",
  reopenLabel: "Show New Year greeting",

  // Mobile means a viewport narrower than 768px, the site's own breakpoint.
  flakeCount: { desktop: 140, mobile: 56 },

  storageKey: "new-year-greeting-2027:seen",
};
