import React, { Suspense, lazy, useEffect, useRef, useState } from "react";
import SocialLinks from './SocialLinks';
import TrainParticleFooter from "./TrainParticleFooter";
import footerSignature from '../assets/SRIKUMAR.DESIGN.svg';

// The game pulls in ~20 MB of track and rider artwork. Loading it only once the visitor
// scrolls near the footer keeps it from competing with the hero video and the rest of the
// page on first load. .footer-game-reveal reserves the same height either way, so nothing
// shifts when it arrives.
const FooterRacingGame = lazy(() => import('./footer-racing-game/FooterRacingGame'));

function useNearViewport(enabled) {
  const ref = useRef(null);
  const [isNear, setIsNear] = useState(false);

  useEffect(() => {
    if (!enabled || isNear) return undefined;
    const node = ref.current;
    if (!node || typeof IntersectionObserver === "undefined") {
      setIsNear(true);
      return undefined;
    }
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsNear(true);
          observer.disconnect();
        }
      },
      { rootMargin: "1000px 0px" }
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, [enabled, isNear]);

  return [ref, isNear];
}

export default function Footer({ withGame = true, gameEnabled = true }) {
  const showGame = withGame && gameEnabled;
  const [gameSlotRef, shouldLoadGame] = useNearViewport(showGame);

  return (
    <footer id="main-footer" className={`footer${withGame ? "" : " footer-subpage"}`}>
      {showGame && (
        <div ref={gameSlotRef} className="footer-game-reveal">
          {shouldLoadGame ? (
            <Suspense fallback={<div className="footer-game-placeholder" aria-hidden="true" />}>
              <FooterRacingGame />
            </Suspense>
          ) : (
            <div className="footer-game-placeholder" aria-hidden="true" />
          )}
        </div>
      )}
      <div className="footer-meta">
        <SocialLinks size="12px" gap="12px" minTarget={32} />
        <p>© 2026 srikumar.design</p>
      </div>
      <div
        className="footer-particle-artwork"
        style={{
          width: "100%",
          height: "auto",
          // Cancel the footer's 24px flex gap only for the artwork so it begins
          // immediately after the copyright line.
          marginTop: "-24px",
        }}
      >
        <img
          className="footer-signature-artwork"
          src={footerSignature}
          alt=""
          aria-hidden="true"
        />
        <TrainParticleFooter
          className="footer-particle-layer"
          imageSrc="/assets/tajmahal-clean-reference.webp"
          desktopDensity={3}
          mobileDensity={4}
        />
      </div>
    </footer>
  );
}
