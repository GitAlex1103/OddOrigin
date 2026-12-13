import React, { useEffect } from 'react';
import { ArrowDown, ArrowRight, ArrowUpRight, Compass, Rocket } from 'lucide-react';
import { ALL_BRAND_IDS, BRANCH_IDS, BRANDS, ORG_STORY, ROADMAP_ITEMS } from '../data/brands';

export function HubView({ activeScrollId, onScrollSectionChange, onNavigate, introActive }) {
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
        rootMargin: '-30% 0px -30% 0px',
        threshold: [0.15, 0.35, 0.6],
      }
    );

    sections.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [onScrollSectionChange]);

  const scrollToSection = (id) => {
    const el = document.getElementById(id);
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
              onClick={() => scrollToSection(`chapter-${id}`)}
              aria-label={`Jump to ${brand.name}`}
            >
              <span className="rail-dot" />
              <span className="rail-tooltip">{brand.name}</span>
            </button>
          );
        })}
      </aside>

      {/* Hero Section */}
      <section id="chapter-origin" data-brand-section="origin" className="hero">
        <div>
          <div className="eyebrow">
            <Compass size={14} />
            <span>{ORG_STORY.eyebrow}</span>
          </div>
          <h1 className="hero-title">
            {ORG_STORY.headlineLead}{' '}
            <span className="hero-title-accent">{ORG_STORY.headlineAccent}</span>
          </h1>
          <p className="hero-lead">{ORG_STORY.subhead}</p>

          <div className="hero-actions">
            <button
              type="button"
              className="btn btn-primary"
              onClick={() => scrollToSection('chapter-studios')}
            >
              <span>Explore the Branches</span>
              <ArrowDown size={17} />
            </button>
            <button
              type="button"
              className="btn btn-secondary"
              onClick={() => scrollToSection('roadmap')}
            >
              <Rocket size={16} />
              <span>What&apos;s Next</span>
            </button>
          </div>

          <div className="hero-stats">
            {ORG_STORY.stats.map((stat) => (
              <div key={stat.label} className="stat-tile">
                <div className="stat-value">{stat.value}</div>
                <div className="stat-label">{stat.label}</div>
                <div className="stat-note">{stat.note}</div>
              </div>
            ))}
          </div>
        </div>

        <div className="hero-visual">
          <div className="hero-orbit-ring" aria-hidden="true" />
          <img
            id="hero-mascot-target"
            src={origin.assets.mascot}
            alt="Odd Origin Mascot"
            className={`hero-mascot ${introActive ? 'is-intro-hidden' : ''}`}
          />
          <div className="visual-meta-bar">
            <img src={origin.assets.symbolPrimary} alt="" className="visual-symbol" />
            <div className="quick-jump-group">
              {BRANCH_IDS.map((id) => {
                const branch = BRANDS[id];
                return (
                  <button
                    key={id}
                    type="button"
                    className="quick-jump-chip"
                    style={{ '--chip-color': branch.colors.primary }}
                    onClick={() => scrollToSection(`chapter-${id}`)}
                  >
                    <span
                      className="nav-dot"
                      style={{ '--pill-color': branch.colors.primary, width: 6, height: 6 }}
                      aria-hidden="true"
                    />
                    <span>{branch.shortName}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Why We Do It Section */}
      <section data-brand-section="origin" className="section">
        <div className="section-header">
          <div>
            <div className="section-kicker">Why We Exist</div>
            <h2 className="section-title">{ORG_STORY.whyTitle}</h2>
          </div>
          <p className="section-subtitle">{ORG_STORY.whyLead}</p>
        </div>

        <div className="pillars-grid">
          {ORG_STORY.principles.map((item) => (
            <div key={item.index} className="pillar-card">
              <div className="pillar-index">{item.index}</div>
              <h3 className="pillar-title">{item.title}</h3>
              <p className="pillar-detail">{item.detail}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Scroll-Driven Branch Bento Chapters */}
      {BRANCH_IDS.map((id, index) => {
        const branch = BRANDS[id];
        return (
          <section
            key={id}
            id={`chapter-${id}`}
            data-brand-section={id}
            className="chapter-section"
          >
            <div className="chapter-bento">
              <div className="bento-main-card">
                <div>
                  <div className="bento-top-row">
                    <div className="eyebrow" style={{ marginBottom: 0 }}>
                      <span>0{index + 1} / {branch.role}</span>
                    </div>
                    <span className="status-pill">
                      <span className="status-pill-dot" aria-hidden="true" />
                      <span>{branch.status}</span>
                    </span>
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
                </div>

                <div>
                  <div className="bento-status-bar">
                    <span className="bento-status-tag">Now Building</span>
                    <span>{branch.nowBuilding}</span>
                  </div>

                  <div className="hero-actions">
                    <button
                      type="button"
                      className="btn btn-primary"
                      onClick={() => onNavigate(id)}
                    >
                      <span>Explore {branch.name}</span>
                      <ArrowRight size={17} />
                    </button>
                  </div>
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
                    <span>{branch.name}</span>
                  </span>
                </div>
              </div>

              <div className="chapter-bento-bottom">
                {branch.pillars.map((pillar) => (
                  <div key={pillar.title} className="bento-mini-card">
                    <h3 className="bento-mini-title">{pillar.title}</h3>
                    <p className="bento-mini-detail">{pillar.detail}</p>
                  </div>
                ))}
              </div>
            </div>
          </section>
        );
      })}

      {/* What's Next / Roadmap Section */}
      <section id="roadmap" data-brand-section="origin" className="roadmap-section">
        <div className="section-header">
          <div>
            <div className="section-kicker">Building In Public</div>
            <h2 className="section-title">What&apos;s Next Across Odd</h2>
          </div>
          <p className="section-subtitle">
            We are early and moving deliberately. Here is what is live, what is actively in motion, and what comes next.
          </p>
        </div>

        <div className="roadmap-grid">
          {ROADMAP_ITEMS.map((item) => {
            const branch = BRANDS[item.branchId];
            return (
              <div
                key={item.id}
                className="roadmap-card"
                style={{ '--card-color': branch.colors.primary }}
              >
                <div className="roadmap-card-top">
                  <span className="roadmap-branch-tag">
                    <span
                      className="nav-dot"
                      style={{ '--pill-color': branch.colors.primary }}
                      aria-hidden="true"
                    />
                    <span>{branch.name}</span>
                  </span>
                  <span className={`roadmap-status roadmap-status--${item.statusTone}`}>
                    {item.status}
                  </span>
                </div>
                <h3 className="roadmap-title">{item.title}</h3>
                <p className="roadmap-detail">{item.detail}</p>
              </div>
            );
          })}
        </div>

        <div className="cta-banner">
          <div>
            <h3 className="cta-title">Follow the build from day one.</h3>
            <p className="cta-copy">
              Odd Origin is growing in the open. Check out our repositories on GitHub or dive into any branch above.
            </p>
          </div>
          <div className="hero-actions">
            <a
              href="https://github.com/GitAlex1103/OddOrigin"
              target="_blank"
              rel="noreferrer"
              className="btn btn-primary"
            >
              <span>View on GitHub</span>
              <ArrowUpRight size={17} />
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
