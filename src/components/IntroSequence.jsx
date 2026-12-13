import React, { useEffect, useRef, useState } from 'react';

/**
 * Combined crisp native intro:
 * 1. "ring"    (0ms–720ms)  : Fluid blue/crimson backdrop + actual Odd Origin red ring swoops in
 *                             along its natural orbital curve.
 * 2. "ghost"   (720ms–1620ms): White Odd Origin ghost rises up out of the inside of the red ring.
 * 3. "lockup"  (1620ms–3450ms): Assembled mascot glides left to reveal vector "Odd ORIGIN" +
 *                               divider + "A company built for the unexpected." + crimson underline.
 * 4. "exiting" (3450ms–4450ms): Smooth blur-push dissolve directly into the rising homepage.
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

    const t1 = setTimeout(() => setPhase('ghost'), 680);
    const t2 = setTimeout(() => setPhase('lockup'), 1620);
    const t3 = setTimeout(() => startExit(false), 3500);

    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
      clearTimeout(t3);
      document.body.style.overflow = prevOverflow;
    };
  }, []);

  const isExiting = phase === 'exiting';
  const showGhost = phase === 'ghost' || phase === 'lockup' || isExiting;
  const showLockup = phase === 'lockup' || isExiting;

  return (
    <div
      className={`intro-overlay intro-native-overlay ${isExiting ? 'is-fading-out' : ''}`}
      role="presentation"
      aria-label="Odd Origin Intro"
    >
      <div className="intro-wave-bg" aria-hidden="true">
        <div className="intro-wave intro-wave--blue-tl" />
        <div className="intro-wave intro-wave--blue-bl" />
        <div className="intro-wave intro-wave--crimson-br" />
        <div className="intro-wave intro-wave--crimson-tr" />
        <div className="intro-starfield" />
      </div>

      {/* Tilted vector orbital trace matching the exact angle of the Odd Origin logo's red ring */}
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
          ry="54"
          className="intro-orbit-track"
        />
        <ellipse
          cx="180"
          cy="90"
          rx="148"
          ry="54"
          className="intro-orbit-comet"
        />
      </svg>

      {/* Responsive lockup: Ring swoops in -> Ghost rises out of ring -> Wordmark & tagline expand */}
      <div className={`intro-lockup ${showLockup ? 'is-expanded' : ''}`}>
        <div className="intro-brand-mark">
          {/* Ghost clipped to the tilted plane of the red ring so it emerges from inside it */}
          <div className={`intro-ghost-clip ${showLockup ? 'is-unclipped' : ''}`}>
            <img
              src="./assets/origin/Artwork/intro_ghost.png"
              alt="Odd Origin Mascot"
              className={`intro-layer-img intro-ghost-layer ${showGhost ? 'is-risen' : ''}`}
            />
          </div>

          {/* Actual red orbital ring from the Odd Origin logo swooping in front */}
          <img
            src="./assets/origin/Artwork/intro_ring.png"
            alt=""
            aria-hidden="true"
            className="intro-layer-img intro-ring-layer"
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
