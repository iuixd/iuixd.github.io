import React, { useLayoutEffect, useRef, useState } from 'react';
import videoBg from '../assets/videoBg.webm';
import videoBgMobile from '../assets/videoBg-mobile.webm';

// index.html declares the hero video (#hero-video-early) so the browser starts downloading it
// while the JS bundle is still loading, instead of only once React renders the hero. The
// first time the hero mounts it adopts that element (one download, already buffering). Later
// mounts, e.g. after visiting another page, render their own <video> from the HTTP cache.
const takeEarlyVideo = () => {
  if (typeof document === 'undefined') return null;
  const early = document.getElementById('hero-video-early');
  return early && early.isConnected ? early : null;
};

// Decorative background for the hero. It is rendered inside .hero-section and sized to it
// (see .video-bg-wrapper), so it always covers the hero's actual content height rather
// than one viewport height.
const VideoBg = () => {
  const wrapperRef = useRef(null);
  const [earlyVideo] = useState(takeEarlyVideo);

  useLayoutEffect(() => {
    const wrapper = wrapperRef.current;
    if (!earlyVideo || !wrapper) return;
    earlyVideo.removeAttribute('id');
    earlyVideo.removeAttribute('hidden');
    earlyVideo.className = 'video-bg';
    wrapper.appendChild(earlyVideo);
    earlyVideo.play().catch(() => {});
  }, [earlyVideo]);

  return (
    <div ref={wrapperRef} className="video-bg-wrapper" aria-hidden="true">
      {!earlyVideo && (
        <video autoPlay loop muted playsInline className="video-bg">
          {/* Same phone/desktop split as the early element in index.html. */}
          <source src={videoBgMobile} type="video/webm" media="(max-width: 767px)" />
          <source src={videoBg} type="video/webm" />
        </video>
      )}
    </div>
  );
};

export default VideoBg;
