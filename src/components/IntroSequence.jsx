import React, { useEffect, useRef, useState } from 'react';
import { BRANDS } from '../data/brands';

/**
 * 3-beat animated intro:
 * 1. "circle"  (0ms–550ms)   : Orbital portal ring sweeps into center.
 * 2. "emerge"  (550ms–1400ms): Ghost rises & emerges from inside the circle.
 * 3. "settle"  (1400ms–2300ms): Backdrop fades to reveal the homepage while the
 *                               logo smoothly flies into #hero-mascot-target.
 */
export function IntroSequence({ onComplete }) {
  const [phase, setPhase] = useState('circle');
  const [settleStyle, setSettleStyle] = useState(null);
  const stageRef = useRef(null);
  const logoRef = useRef(null);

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
    }, 520);

    let raf1 = null;
    let raf2 = null;

    const t2 = setTimeout(() => {
      const targetEl = document.getElementById('hero-mascot-target');
      const logoEl = logoRef.current;

      let nextTransform = null;
      if (targetEl && logoEl) {
        const targetRect = targetEl.getBoundingClientRect();
        const logoRect = logoEl.getBoundingClientRect();

        if (targetRect.width > 0 && logoRect.width > 0) {
          const dx =
            targetRect.left + targetRect.width / 2 - (logoRect.left + logoRect.width / 2);
          const dy =
            targetRect.top + targetRect.height / 2 - (logoRect.top + logoRect.height / 2);
          const scale = targetRect.width / logoRect.width;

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
    }, 1450);

    const t3 = setTimeout(() => {
      onComplete();
    }, 2400);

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
      ref={stageRef}
      className={`intro-overlay intro-phase--${phase}`}
      role="presentation"
      aria-label="Odd Origin Intro Animation"
    >
      <div className="intro-backdrop" />

      <div className="intro-center-stage">
        {/* The orbital portal circle */}
        <div className="intro-portal-ring" aria-hidden="true">
          <div className="intro-portal-inner-glow" />
        </div>

        {/* Circular aperture so the ghost genuinely emerges from inside the circle */}
        <div className="intro-aperture">
          <div
            ref={logoRef}
            className="intro-ghost-wrap"
            style={phase === 'settle' && settleStyle ? settleStyle : undefined}
          >
            <img
              src={BRANDS.origin.assets.mascot}
              alt="Odd Origin"
              className="intro-ghost-img"
            />
          </div>
        </div>
      </div>

      {phase !== 'settle' && (
        <button type="button" className="intro-skip-btn" onClick={handleSkip}>
          Skip intro
        </button>
      )}
    </div>
  );
}
