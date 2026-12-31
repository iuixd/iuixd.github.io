import { useEffect, useState } from "react";
import { GREETING_CONFIG } from "./config";
import { DEFAULT_SPOT, findFreeSpot } from "./placement";
import styles from "./NewYearGreeting.module.css";

const SETTLE_MS = 150;
const REVEAL_MS = 900; // Reveal.jsx keeps sliding content up for 0.75s after it scrolls into view

export default function SnowflakeButton({ ref, onClick }) {
  const [spot, setSpot] = useState(DEFAULT_SPOT);

  // Phones have content edge to edge, and the footer game puts touch controls in both bottom
  // corners. So once scrolling or a layout change settles, move to a spot that covers nothing.
  useEffect(() => {
    const root = document.getElementById("root");
    if (!root) return undefined;
    let timer = null;
    let recheckTimer = null;

    const place = () => setSpot((current) => findFreeSpot(current, root));
    const settle = () => {
      timer = null;
      place();
      clearTimeout(recheckTimer);
      recheckTimer = setTimeout(place, REVEAL_MS);
    };
    const onScroll = () => {
      clearTimeout(timer);
      timer = setTimeout(settle, SETTLE_MS);
    };
    // Does not restart the wait, so a page that keeps changing cannot postpone it forever.
    const onLayoutChange = () => {
      timer ??= setTimeout(settle, SETTLE_MS);
    };

    settle();
    window.addEventListener("scroll", onScroll, { passive: true });
    const mutations = new MutationObserver(onLayoutChange);
    mutations.observe(root, { childList: true, subtree: true });
    const sizes = new ResizeObserver(onLayoutChange);
    sizes.observe(root);
    window.addEventListener("resize", onLayoutChange);

    return () => {
      clearTimeout(timer);
      clearTimeout(recheckTimer);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onLayoutChange);
      mutations.disconnect();
      sizes.disconnect();
    };
  }, []);

  return (
    <button
      ref={ref}
      type="button"
      className={styles.snowflakeButton}
      style={{ [spot.side]: 12, bottom: 12 + spot.lift }}
      aria-label={GREETING_CONFIG.reopenLabel}
      title={GREETING_CONFIG.reopenLabel}
      onClick={onClick}
    >
      <svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true">
        {[0, 60, 120].map((angle) => (
          <path
            key={angle}
            transform={`rotate(${angle} 12 12)`}
            d="M12 2v20M9 4l3 3 3-3M9 20l3-3 3 3"
          />
        ))}
      </svg>
    </button>
  );
}
