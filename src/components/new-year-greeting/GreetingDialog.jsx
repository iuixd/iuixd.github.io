import { useEffect, useLayoutEffect, useRef } from "react";
// eslint-disable-next-line no-unused-vars
import { motion, useIsPresent } from "framer-motion";
import GreetingArtwork from "./GreetingArtwork";
import { GREETING_CONFIG } from "./config";
import { lockPage } from "./lockPage";
import { startSnowfall } from "./snowfall";
import styles from "./NewYearGreeting.module.css";

export default function GreetingDialog({ onHide }) {
  const dialogRef = useRef(null);
  const canvasRef = useRef(null);
  const pressedBackgroundRef = useRef(false);
  const isPresent = useIsPresent(); // false as soon as it is hidden, while it fades out

  useEffect(() => startSnowfall(canvasRef.current), []);

  // Tied to isPresent, not unmount: the page is usable again the moment the fade-out starts.
  // A layout effect, so the page is locked before its first paint.
  useLayoutEffect(() => {
    if (!isPresent) return undefined;
    const dialog = dialogRef.current;
    const unlockPage = lockPage();
    dialog.focus({ preventScroll: true });

    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        event.preventDefault();
        onHide();
        return;
      }
      if (event.key !== "Tab") return;

      const buttons = [...dialog.querySelectorAll("button")];
      const index = buttons.indexOf(document.activeElement);
      const isLeaving = event.shiftKey
        ? index <= 0
        : index === -1 || index === buttons.length - 1;
      if (isLeaving) {
        event.preventDefault();
        buttons.at(event.shiftKey ? -1 : 0).focus();
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      unlockPage();
    };
  }, [isPresent, onHide]);

  return (
    <motion.div
      ref={dialogRef}
      className={styles.dialog}
      role="dialog"
      aria-modal="true"
      aria-labelledby="new-year-greeting-heading"
      aria-describedby="new-year-greeting-message"
      tabIndex={-1}
      inert={!isPresent}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5, ease: "easeInOut" }}
      // Both press and release must be on the background, so a drag off a button never closes it.
      onPointerDown={(event) => {
        pressedBackgroundRef.current = event.target === event.currentTarget;
      }}
      onClick={(event) => {
        if (event.target === event.currentTarget && pressedBackgroundRef.current) onHide();
      }}
    >
      <canvas ref={canvasRef} className={styles.snow} aria-hidden="true" />

      <button
        type="button"
        className={styles.closeButton}
        aria-label={GREETING_CONFIG.closeLabel}
        onClick={onHide}
      >
        <svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true">
          <path d="M6 6l12 12M18 6L6 18" />
        </svg>
      </button>

      <div className={styles.poster}>
        <h2 id="new-year-greeting-heading" className="sr-only">
          {GREETING_CONFIG.heading}
        </h2>
        <p id="new-year-greeting-message" className="sr-only">
          {GREETING_CONFIG.message}
        </p>
        <GreetingArtwork />
        <button type="button" className={styles.enterButton} onClick={onHide}>
          {GREETING_CONFIG.enterLabel}
        </button>
      </div>
    </motion.div>
  );
}
