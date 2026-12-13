import React, { useEffect, useRef, useState } from 'react';
import { Volume2, VolumeX } from 'lucide-react';

export function IntroSequence({ onComplete }) {
  const [fadingOut, setFadingOut] = useState(false);
  const [isMuted, setIsMuted] = useState(true);
  const videoRef = useRef(null);
  const finishedRef = useRef(false);

  const finishIntro = () => {
    if (finishedRef.current) return;
    finishedRef.current = true;
    setFadingOut(true);
    document.body.style.overflow = '';
    setTimeout(() => {
      onComplete();
    }, 680);
  };

  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReduced) {
      onComplete();
      return undefined;
    }

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const videoEl = videoRef.current;
    if (videoEl) {
      const playPromise = videoEl.play();
      if (playPromise && typeof playPromise.catch === 'function') {
        playPromise.catch(() => {
          // If autoplay is blocked by browser policy, gracefully reveal homepage
          finishIntro();
        });
      }
    }

    // Safety fallback so overlay can never get stuck
    const fallbackTimer = setTimeout(() => {
      finishIntro();
    }, 6500);

    return () => {
      clearTimeout(fallbackTimer);
      document.body.style.overflow = prevOverflow;
    };
  }, [onComplete]);

  const handleTimeUpdate = () => {
    const videoEl = videoRef.current;
    if (!videoEl || finishedRef.current) return;
    if (videoEl.duration && videoEl.currentTime >= Math.min(4.25, videoEl.duration - 0.75)) {
      finishIntro();
    }
  };

  const handleToggleMute = () => {
    const videoEl = videoRef.current;
    if (!videoEl) return;
    const nextMuted = !isMuted;
    videoEl.muted = nextMuted;
    setIsMuted(nextMuted);
  };

  const handleSkip = () => {
    if (finishedRef.current) return;
    finishedRef.current = true;
    document.body.style.overflow = '';
    onComplete();
  };

  return (
    <div
      className={`intro-overlay intro-video-overlay ${fadingOut ? 'is-fading-out' : ''}`}
      role="presentation"
      aria-label="Odd Origin Video Intro"
    >
      <video
        ref={videoRef}
        className="intro-video"
        src="./assets/origin/Odd_Origin_Intro.mp4"
        autoPlay
        muted={isMuted}
        playsInline
        preload="auto"
        onTimeUpdate={handleTimeUpdate}
        onEnded={finishIntro}
        onError={finishIntro}
      />

      {!fadingOut && (
        <div className="intro-controls">
          <button
            type="button"
            className="intro-control-btn"
            onClick={handleToggleMute}
            aria-label={isMuted ? 'Unmute intro audio' : 'Mute intro audio'}
          >
            {isMuted ? <VolumeX size={15} /> : <Volume2 size={15} />}
            <span>{isMuted ? 'Unmute' : 'Sound On'}</span>
          </button>
          <button type="button" className="intro-control-btn" onClick={handleSkip}>
            Skip intro
          </button>
        </div>
      )}
    </div>
  );
}
