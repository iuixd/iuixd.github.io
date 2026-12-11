import { Link } from "react-router-dom";
// eslint-disable-next-line no-unused-vars
import { motion, useReducedMotion } from "framer-motion";
import myPhoto from "../assets/myPhoto.webp";

// The single 40x40 header-state instance of the profile photo. Shares layoutId
// "profile-avatar" with the hero-state instance in HeroSection so Framer Motion animates
// the swap between them instead of the two ever being visible at once. That morph only
// runs on Home (morph=true): on other pages the photo has no layoutId, so a route change or
// the scroll reset that comes with it never makes it fly in from somewhere else.
//
// Horizontal position mirrors .body-container's own width caps (w-full / lg:w-[1000px] /
// xl:w-[1200px], centered by the flex track below) plus .photo-link's left offset
// (mx-[10%] / calc(40px+8%)) so the avatar lines up with the hero photo. The exception is
// md (768-1023px): there calc(40px+8%) would push the avatar into the centered nav pill
// (~111px+), so it stays at 40px and only matches the hero photo again from lg up.
export default function HeaderAvatar({ morph = false }) {
  const shouldReduceMotion = useReducedMotion();

  return (
    <div className="header-avatar-track">
      <div className="min-[360px]:w-full md:w-full lg:w-[1000px] xl:w-[1200px]">
        <Link
          to="/"
          className="header-avatar-link min-[360px]:ml-[10%] md:ml-10 lg:ml-[calc(40px+8%)]"
          aria-label="Go to homepage"
        >
          <motion.img
            key={morph ? "morph" : "static"}
            layoutId={morph ? "profile-avatar" : undefined}
            transition={shouldReduceMotion ? { duration: 0 } : { type: "spring", stiffness: 300, damping: 30 }}
            src={myPhoto}
            className="header-avatar-img"
            alt="Srikumar's Photo"
            width="40"
            height="40"
            fetchPriority="high"
          />
        </Link>
      </div>
    </div>
  );
}
