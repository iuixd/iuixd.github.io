/**
 * Stops the page behind the greeting from scrolling or taking focus. Returns the undo.
 *
 * The site reserves scrollbar space (scrollbar-gutter: stable), which a fixed overlay cannot
 * cover. So that space is released while locked and handed back as padding: here for the page,
 * and in NewYearGreeting.module.css for the fixed header. Nothing shifts sideways.
 */
export function lockPage() {
  const html = document.documentElement;
  const { body } = document;
  const root = document.getElementById("root");
  const scrollbarWidth = window.innerWidth - html.clientWidth;
  const previous = {
    overflow: html.style.overflow,
    scrollbarGutter: html.style.scrollbarGutter,
    paddingRight: body.style.paddingRight,
  };

  html.style.setProperty("--greeting-scrollbar", `${scrollbarWidth}px`);
  html.style.overflow = "hidden";
  html.style.scrollbarGutter = "auto";
  body.style.paddingRight = `${scrollbarWidth}px`;
  if (root) root.inert = true;

  return () => {
    html.style.removeProperty("--greeting-scrollbar");
    html.style.overflow = previous.overflow;
    html.style.scrollbarGutter = previous.scrollbarGutter;
    body.style.paddingRight = previous.paddingRight;
    if (root) root.inert = false;
  };
}
