import React from 'react';
import videoBg from '../assets/videoBg.webm';

// A still of the video at LOOP_FROM seconds. It lives in /public so index.html can preload it
// before the JS bundle runs, and it shows while the 6 MB video is still buffering.
//
// The clip opens on a near-white fade that makes the white hero text hard to read, so the
// video plays from 0 but stays transparent over the still until it reaches REVEAL_AT, then
// fades in on nearly the same frame. It must not *start* at LOOP_FROM: seeking a WebM before
// it has downloaded needs the seek index at the end of the file, which on a slow connection
// leaves the video paused for many seconds. Looping back to LOOP_FROM is safe, because by
// then the whole file is buffered.
const POSTER = '/video-poster.webp';
const REVEAL_AT = 2.5;
const LOOP_FROM = 3;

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
  const [revealed, setRevealed] = React.useState(false);

  const handleTimeUpdate = (event) => {
    if (!revealed && event.currentTarget.currentTime >= REVEAL_AT) setRevealed(true);
  };

  const handleEnded = (event) => {
    const video = event.currentTarget;
    video.currentTime = LOOP_FROM;
    video.play().catch(() => {});
  };

  return (
    <div className="video-bg-wrapper" aria-hidden="true">
      <img src={POSTER} alt="" className="video-bg" width="1280" height="720" fetchPriority="high" />
      {!showStill && (
        <video
          src={videoBg}
          autoPlay
          muted
          playsInline
          preload="auto"
          onTimeUpdate={handleTimeUpdate}
          onEnded={handleEnded}
          className={`video-bg transition-opacity duration-700 ease-out ${revealed ? 'opacity-100' : 'opacity-0'}`}
        ></video>
      )}
    </div>
  );
};

export default VideoBg;
