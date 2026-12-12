import React, { useEffect } from 'react';
import { ArrowDown, ArrowRight, Compass, Layers } from 'lucide-react';
import { ALL_BRAND_IDS, BRANCH_IDS, BRANDS } from '../data/brands';
import { BrandKitSection } from './BrandKitSection';

export function HubView({ activeScrollId, onScrollSectionChange, onNavigate }) {
  const origin = BRANDS.origin;

  useEffect(() => {
    const sections = Array.from(document.querySelectorAll('[data-brand-section]'));
    if (sections.length === 0) return undefined;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);

        if (visible.length > 0) {
          const id = visible[0].target.getAttribute('data-brand-section');
          if (id && BRANDS[id]) {
            onScrollSectionChange(id);
          }
        }
      },
      {
        rootMargin: '-32% 0px -32% 0px',
        threshold: [0.15, 0.35, 0.6],
      }
    );

    sections.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [onScrollSectionChange]);

  const scrollToSection = (id) => {
    const el = document.getElementById(`chapter-${id}`);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <>
      <aside className="scroll-rail" aria-label="Homepage sections">
        {ALL_BRAND_IDS.map((id) => {
          const brand = BRANDS[id];
          const isActive = activeScrollId === id;
          return (
            <button
              key={id}
              type="button"
              className={`rail-item ${isActive ? 'is-active' : ''}`}
              style={{ '--rail-color': brand.colors.primary }}
              onClick={() => scrollToSection(id)}
              aria-label={`Jump to ${brand.name}`}
            >
              <span className="rail-dot" />
              <span className="rail-tooltip">{brand.name}</span>
            </button>
          );
        })}
      </aside>

      <section id="chapter-origin" data-brand-section="origin" className="hero">
        <div>
          <div className="eyebrow">
            <Compass size={14} />
            <span>{origin.role}</span>
          </div>
          <h1 className="hero-title">
            The Hub for <span className="hero-title-accent">Everything Odd.</span>
          </h1>
          <p className="hero-lead">{origin.summary}</p>
          <div className="hero-actions">
            <button
              type="button"
              className="btn btn-primary"
              onClick={() => scrollToSection('studios')}
            >
              <span>Scroll the Branches</span>
              <ArrowDown size={17} />
            </button>
            <a href="#brand-kit" className="btn btn-secondary">
              <Layers size={17} />
              <span>Brand System</span>
            </a>
          </div>
        </div>

        <div className="hero-visual">
          <div className="hero-orbit-ring" aria-hidden="true" />
          <img
            src={origin.assets.mascot}
            alt="Odd Origin Mascot"
            className="hero-mascot"
          />
          <div className="visual-meta-bar">
            <img src={origin.assets.symbolPrimary} alt="" className="visual-symbol" />
            <span className="swatch-pair">
              <span className="swatch-dot" style={{ backgroundColor: origin.colors.primary }} />
              <span className="swatch-dot" style={{ backgroundColor: origin.colors.accent }} />
              <span>{origin.colors.primary}</span>
            </span>
          </div>
        </div>
      </section>

      {BRANCH_IDS.map((id, index) => {
        const branch = BRANDS[id];
        const isReversed = index % 2 === 1;
        return (
          <section
            key={id}
            id={`chapter-${id}`}
            data-brand-section={id}
            className="chapter-section"
          >
            <div className={`chapter-grid ${isReversed ? 'is-reversed' : ''}`}>
              <div>
                <div className="eyebrow">
                  <span>0{index + 1} / {branch.role}</span>
                </div>
                <img
                  src={branch.assets.horizontalLight}
                  alt={branch.name}
                  className="chapter-logo"
                />
                <h2 className="chapter-title">
                  <span className="hero-title-accent">{branch.tagline}</span>
                </h2>
                <p className="hero-lead">{branch.description}</p>

                <div className="chapter-pillars">
                  {branch.pillars.map((pillar) => (
                    <div key={pillar.title} className="chapter-pillar-item">
                      <span className="chapter-pillar-dot" aria-hidden="true" />
                      <div>
                        <div className="chapter-pillar-title">{pillar.title}</div>
                        <div className="chapter-pillar-detail">{pillar.detail}</div>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="hero-actions">
                  <button
                    type="button"
                    className="btn btn-primary"
                    onClick={() => onNavigate(id)}
                  >
                    <span>Open {branch.name}</span>
                    <ArrowRight size={17} />
                  </button>
                </div>
              </div>

              <div className="hero-visual">
                <div className="hero-orbit-ring" aria-hidden="true" />
                <img
                  src={branch.assets.mascot}
                  alt={`${branch.name} Mascot`}
                  className="hero-mascot"
                />
                <div className="visual-meta-bar">
                  <img src={branch.assets.symbolPrimary} alt="" className="visual-symbol" />
                  <span className="swatch-pair">
                    <span className="swatch-dot" style={{ backgroundColor: branch.colors.primary }} />
                    <span className="swatch-dot" style={{ backgroundColor: branch.colors.accent }} />
                    <span>{branch.colors.primary}</span>
                  </span>
                </div>
              </div>
            </div>
          </section>
        );
      })}

      <div data-brand-section="origin">
        <BrandKitSection brand={origin} />
      </div>
    </>
  );
}
