import React, { useEffect, useRef, useState } from 'react';

/**
 * Resolution-independent native recreation of Odd_Origin_Intro:
 * 1. "ring"    (0ms–850ms)  : Fluid blue/crimson waves + SVG orbital ring traces in.
 * 2. "mascot"  (850ms–1750ms): Crisp Odd Origin mascot blooms inside the ring.
 * 3. "lockup"  (1750ms–3350ms): Mascot glides left, vector "Odd ORIGIN" wordmark +
 *                               divider + "A company built for the unexpected." + crimson underline draw in.
 * 4. "exiting" (3350ms–4350ms): Smooth blur-push dissolve directly into the rising homepage.
 */
export function IntroSequence({ onStartExit, onComplete }) {
  const [phase, setPhase] = useState('ring');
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

    setPhase('exiting');
    onStartExit?.();
    setTimeout(() => {
      onComplete();
    }, 1000);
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

    const t1 = setTimeout(() => setPhase('mascot'), 760);
    const t2 = setTimeout(() => setPhase('lockup'), 1620);
    const t3 = setTimeout(() => startExit(false), 3450);

    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
      clearTimeout(t3);
      document.body.style.overflow = prevOverflow;
    };
  }, []);

  const isExiting = phase === 'exiting';
  const showMascot = phase === 'mascot' || phase === 'lockup' || isExiting;
  const showLockup = phase === 'lockup' || isExiting;

  return (
    <div
      className={`intro-overlay intro-native-overlay ${isExiting ? 'is-fading-out' : ''}`}
      role="presentation"
      aria-label="Odd Origin Intro"
    >
      {/* Crisp fluid blue/crimson layered CSS atmosphere — zero video compression */}
      <div className="intro-wave-bg" aria-hidden="true">
        <div className="intro-wave intro-wave--blue-tl" />
        <div className="intro-wave intro-wave--blue-bl" />
        <div className="intro-wave intro-wave--crimson-br" />
        <div className="intro-wave intro-wave--crimson-tr" />
        <div className="intro-starfield" />
      </div>

      {/* Beat 1: Crisp vector orbital ring tracing itself in center */}
      <svg
        className={`intro-orbit-svg ${showLockup ? 'is-faded' : ''}`}
        viewBox="0 0 360 180"
        fill="none"
        aria-hidden="true"
      >
        <ellipse
          cx="180"
          cy="90"
          rx="148"
          ry="58"
          className="intro-orbit-track"
        />
        <ellipse
          cx="180"
          cy="90"
          rx="148"
          ry="58"
          className="intro-orbit-comet"
        />
      </svg>

      {/* Beats 2 & 3: Crisp responsive lockup that fits every screen size */}
      <div className={`intro-lockup ${showLockup ? 'is-expanded' : ''}`}>
        <div className={`intro-brand-mark ${showMascot ? 'is-visible' : ''}`}>
          <img
            src="./assets/origin/Artwork/web_mascot.png"
            alt="Odd Origin Mascot"
            className="intro-mascot-img"
          />
        </div>

        <div className={`intro-brand-reveal ${showLockup ? 'is-visible' : ''}`}>
          <img
            src="./assets/origin/Logos/wordmark_light.svg"
            alt="Odd Origin"
            className="intro-wordmark-svg"
          />
          <span className="intro-divider" aria-hidden="true" />
          <div className="intro-tagline">
            <span>A company built</span>
            <span>
              for the{' '}
              <em className="intro-tagline-em">
                unexpected.
                <svg
                  className="intro-underline-svg"
                  viewBox="0 0 180 18"
                  fill="none"
                  aria-hidden="true"
                >
                  <path
                    d="M4 13 C 48 5, 128 4, 176 9"
                    className="intro-underline-path"
                  />
                </svg>
              </em>
            </span>
          </div>
        </div>
      </div>

      {!isExiting && (
        <div className="intro-controls">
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
