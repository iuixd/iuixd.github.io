import { useEffect, useRef, useState } from "react";
import { useReducedMotion } from "framer-motion";
import { GREETING_CONFIG } from "./config";
import still from "./greeting-2027.webp";
import styles from "./NewYearGreeting.module.css";

const SIZE = { width: 1080, height: 1350 };

// Phones, upright or sideways.
const MOBILE = "(max-width: 767px), (max-height: 500px)";

/**
 * The looping greeting, shown as supplied but for a soft fade along its top edge: the video, or
 * the GIF where the browser will not play video by itself (iOS Low Power Mode, for one), or a
 * still of its finished first scene when the visitor prefers reduced motion or nothing else loads.
 * No text alternative here, on purpose: GreetingDialog.jsx gives screen readers the same words.
 */
export default function GreetingArtwork() {
  const prefersReducedMotion = useReducedMotion();
  const [source, setSource] = useState("video");
  const videoRef = useRef(null);
  const showVideo = source === "video" && !prefersReducedMotion;

  useEffect(() => {
    if (!showVideo) return;
    videoRef.current.play()?.catch((error) => {
      // AbortError only means the greeting was closed before playback began.
      if (error.name !== "AbortError") setSource("gif");
    });
  }, [showVideo]);

  if (showVideo) {
    return (
      <video
        ref={videoRef}
        className={styles.artwork}
        {...SIZE}
        muted
        loop
        playsInline
        disablePictureInPicture
        preload="auto"
        aria-hidden="true"
      >
        <source src={GREETING_CONFIG.mobileVideo} type="video/mp4" media={MOBILE} />
        {/* The last source reports the error once none of them could be loaded. */}
        <source src={GREETING_CONFIG.video} type="video/mp4" onError={() => setSource("gif")} />
      </video>
    );
  }

  const showGif = source === "gif" && !prefersReducedMotion;
  return (
    <img
      className={styles.artwork}
      src={showGif ? GREETING_CONFIG.gif : still}
      alt=""
      {...SIZE}
      onError={() => setSource("still")}
    />
  );
}
