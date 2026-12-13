import React, { useEffect, useRef, useState } from 'react';
import { Volume2, VolumeX } from 'lucide-react';

export function IntroSequence({ onStartExit, onComplete }) {
  const [fadingOut, setFadingOut] = useState(false);
  const [isMuted, setIsMuted] = useState(true);
  const videoRef = useRef(null);
  const exitingRef = useRef(false);

  const startExit = (immediate = false) => {
    if (exitingRef.current) return;
    exitingRef.current = true;
    document.body.style.overflow = '';

    if (immediate) {
      onStartExit?.();
      onComplete();
      return;
    }

    setFadingOut(true);
    onStartExit?.();
    setTimeout(() => {
      onComplete();
    }, 1050);
  };

  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReduced) {
      startExit(true);
      return undefined;
    }

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const videoEl = videoRef.current;
    if (videoEl) {
      const playPromise = videoEl.play();
      if (playPromise && typeof playPromise.catch === 'function') {
        playPromise.catch(() => {
          startExit(true);
        });
      }
    }

    // Safety fallback so overlay can never get stuck
    const fallbackTimer = setTimeout(() => {
      startExit(false);
    }, 6200);

    return () => {
      clearTimeout(fallbackTimer);
      document.body.style.overflow = prevOverflow;
    };
  }, []);

  const handleTimeUpdate = () => {
    const videoEl = videoRef.current;
    if (!videoEl || exitingRef.current) return;
    // Start the handoff while the Odd Origin lockup is at peak glow, before the video's own black fade
    if (videoEl.duration && videoEl.currentTime >= Math.min(3.85, videoEl.duration - 1.15)) {
      startExit(false);
    }
  };

  const handleToggleMute = () => {
    const videoEl = videoRef.current;
    if (!videoEl) return;
    const nextMuted = !isMuted;
    videoEl.muted = nextMuted;
    setIsMuted(nextMuted);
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
        onEnded={() => startExit(false)}
        onError={() => startExit(true)}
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
          <button
            type="button"
            className="intro-control-btn"
            onClick={() => startExit(false)}
          >
            Skip intro
          </button>
        </div>
      )}
    </div>
  );
}
