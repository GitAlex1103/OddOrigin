import React, { useEffect, useRef, useState } from 'react';

/**
 * 3-beat logo-native animated intro:
 * 1. "swoop"  (0ms–580ms)   : The actual red orbital ring from the Odd Origin logo swoops in.
 * 2. "emerge" (580ms–1480ms): The white Odd Origin ghost rises up out of the inside of the red ring.
 * 3. "settle" (1480ms–2400ms): The dark backdrop fades to reveal the homepage while the assembled
 *                              logo smoothly glides into #hero-mascot-target.
 */
export function IntroSequence({ onComplete }) {
  const [phase, setPhase] = useState('swoop');
  const [settleStyle, setSettleStyle] = useState(null);
  const assemblyRef = useRef(null);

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

    const t1 = setTimeout(() => {
      setPhase('emerge');
    }, 580);

    let raf1 = null;
    let raf2 = null;

    const t2 = setTimeout(() => {
      const targetEl = document.getElementById('hero-mascot-target');
      const assemblyEl = assemblyRef.current;

      let nextTransform = null;
      if (targetEl && assemblyEl) {
        const targetRect = targetEl.getBoundingClientRect();
        const assemblyRect = assemblyEl.getBoundingClientRect();

        if (targetRect.width > 0 && assemblyRect.width > 0) {
          const dx =
            targetRect.left + targetRect.width / 2 - (assemblyRect.left + assemblyRect.width / 2);
          const dy =
            targetRect.top + targetRect.height / 2 - (assemblyRect.top + assemblyRect.height / 2);
          const scale = targetRect.width / assemblyRect.width;

          nextTransform = {
            transform: `translate3d(${dx}px, ${dy}px, 0) scale(${scale})`,
          };
        }
      }

      document.body.style.overflow = prevOverflow;
      setPhase('settle');

      if (nextTransform) {
        raf1 = requestAnimationFrame(() => {
          raf2 = requestAnimationFrame(() => {
            setSettleStyle(nextTransform);
          });
        });
      }
    }, 1500);

    const t3 = setTimeout(() => {
      onComplete();
    }, 2420);

    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
      clearTimeout(t3);
      if (raf1) cancelAnimationFrame(raf1);
      if (raf2) cancelAnimationFrame(raf2);
      document.body.style.overflow = prevOverflow;
    };
  }, [onComplete]);

  const handleSkip = () => {
    document.body.style.overflow = '';
    onComplete();
  };

  return (
    <div
      className={`intro-overlay intro-phase--${phase}`}
      role="presentation"
      aria-label="Odd Origin Intro Animation"
    >
      <div className="intro-backdrop" />

      <div
        ref={assemblyRef}
        className="intro-logo-assembly"
        style={phase === 'settle' && settleStyle ? settleStyle : undefined}
      >
        <div className="intro-ambient-halo" aria-hidden="true" />

        {/* Ghost layer clipped to the tilted plane of the red ring so it rises from inside it */}
        <div className="intro-ghost-clip">
          <img
            src="./assets/origin/Artwork/intro_ghost.png"
            alt="Odd Origin Ghost"
            className="intro-layer-img intro-ghost-layer"
          />
        </div>

        {/* Actual red orbital ring from the Odd Origin logo — sits in front of the ghost's base */}
        <img
          src="./assets/origin/Artwork/intro_ring.png"
          alt=""
          aria-hidden="true"
          className="intro-layer-img intro-ring-layer"
        />
      </div>

      {phase !== 'settle' && (
        <button type="button" className="intro-skip-btn" onClick={handleSkip}>
          Skip intro
        </button>
      )}
    </div>
  );
}
