import React from 'react';
import videoBg from '../assets/videoBg.webm';

// A still of the video at START_AT seconds. It lives in /public so index.html can preload it
// before the JS bundle runs, and it is shown while the 6 MB video is still buffering. The
// video starts from that same moment (media fragment), so the hand-off has no visible jump.
// (The clip's own opening is a near-white fade that makes the white hero text hard to read.)
const POSTER = '/video-poster.webp';
const START_AT = 3;

// Visitors who ask for less motion or less data get the still image instead of the video.
const prefersStillBackground = () => {
  if (typeof window === 'undefined') return false;
  const reducedMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
  const saveData = navigator.connection?.saveData === true;
  return Boolean(reducedMotion || saveData);
};

// Decorative background for the hero. It is rendered inside .hero-section and sized to it
// (see .video-bg-wrapper), so it always covers the hero's actual content height rather
// than one viewport height.
const VideoBg = () => {
  const [showStill] = React.useState(prefersStillBackground);

  return (
    <div className="video-bg-wrapper" aria-hidden="true">
      {showStill ? (
        <img src={POSTER} alt="" className="video-bg" width="1280" height="720" fetchPriority="high" />
      ) : (
        <video
          src={`${videoBg}#t=${START_AT}`}
          poster={POSTER}
          autoPlay
          loop
          muted
          playsInline
          preload="auto"
          className="video-bg"
        ></video>
      )}
    </div>
  );
};

export default VideoBg;
