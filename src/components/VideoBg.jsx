import React from 'react';
import videoBg from '../assets/videoBg.webm';

// Decorative background for the hero. It is rendered inside .hero-section and sized to it
// (see .video-bg-wrapper), so it always covers the hero's actual content height rather
// than one viewport height.
const VideoBg = () => (
  <div className="video-bg-wrapper" aria-hidden="true">
    <video src={videoBg} autoPlay loop muted playsInline className="video-bg"></video>
  </div>
);

export default VideoBg;
