import { Link } from "react-router-dom";
// eslint-disable-next-line no-unused-vars
import { motion, useReducedMotion } from "framer-motion";
import myPhoto from "../assets/myPhoto.webp";

// The single 40x40 header-state instance of the profile photo. Shares layoutId
// "profile-avatar" with the hero-state instance in HeroSection so Framer Motion animates
// the swap between them instead of the two ever being visible at once.
//
// Horizontal position mirrors .body-container's own width caps (w-full / lg:w-[1000px] /
// xl:w-[1200px], centered by the flex track below) plus .photo-link's ml offset
// (mx-[10%] / md:ml-10) — the same layout the hero photo itself uses — so the avatar's left
// edge lines up with the hero photo at every breakpoint. At md (768-1023px) the 40px offset
// keeps the avatar's right edge (~80px) clear of the centered nav pill (~111px+).
export default function HeaderAvatar() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <div className="header-avatar-track">
      <div className="min-[360px]:w-full md:w-full lg:w-[1000px] xl:w-[1200px]">
        <Link
          to="/"
          className="header-avatar-link min-[360px]:ml-[10%] md:ml-10"
          aria-label="Go to homepage"
        >
          <motion.img
            layoutId="profile-avatar"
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
