import React from "react";
import SocialLinks from './SocialLinks';
import TrainParticleFooter from "./TrainParticleFooter";
import FooterRacingGame from './footer-racing-game/FooterRacingGame';
import footerSignature from '../assets/SRIKUMAR.DESIGN.svg';

export default function Footer({ withGame = true, gameEnabled = true }) {
  return (
    <footer id="main-footer" className={`footer${withGame ? "" : " footer-subpage"}`}>
      {withGame && gameEnabled && (
        <div className="footer-game-reveal">
          <FooterRacingGame />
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
