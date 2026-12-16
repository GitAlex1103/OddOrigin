import React from 'react';
import { ArrowLeft, ArrowRight, Sparkles } from 'lucide-react';
import { BRANCH_IDS, BRANDS } from '../data/brands';
import { BrandKitSection } from './BrandKitSection';
import { NoDawnShowcase } from './NoDawnShowcase';

export function BranchView({ brand, onNavigate }) {
  const siblingBranches = BRANCH_IDS.filter((id) => id !== brand.id).map((id) => BRANDS[id]);

  return (
    <>
      <button
        type="button"
        className="breadcrumb"
        onClick={() => onNavigate('origin')}
      >
        <ArrowLeft size={14} />
        <span>Back to Odd Origin Hub</span>
      </button>

      <section className="hero">
        <div>
          <div className="eyebrow">
            <Sparkles size={14} />
            <span>{brand.role}</span>
          </div>
          <h1 className="hero-title">
            <span className="hero-title-accent">{brand.name}</span>
          </h1>
          <p className="hero-lead">{brand.description}</p>
          <div className="hero-actions">
            {brand.id === 'studios' && (
              <a href="#no-dawn" className="btn btn-primary">
                <span>Explore No Dawn</span>
                <ArrowRight size={17} />
              </a>
            )}
            <a href="#focus" className={brand.id === 'studios' ? 'btn btn-secondary' : 'btn btn-primary'}>
              <span>Focus Areas</span>
              <ArrowRight size={17} />
            </a>
            <a href="#brand-kit" className="btn btn-secondary">
              <span>Assets &amp; Colors</span>
            </a>
          </div>
        </div>

        <div className="hero-visual">
          <div className="hero-orbit-ring" aria-hidden="true" />
          <img
            src={brand.assets.mascot}
            alt={`${brand.name} Mascot`}
            className="hero-mascot"
          />
        </div>
      </section>

      {brand.id === 'studios' && <NoDawnShowcase />}

      <section className="section" id="focus">
        <div className="section-header">
          <div>
            <div className="section-kicker">Branch Focus</div>
            <h2 className="section-title">What {brand.name} Drives</h2>
          </div>
          <p className="section-subtitle">{brand.tagline}</p>
        </div>

        <div className="pillars-grid">
          {brand.pillars.map((pillar, idx) => (
            <div key={pillar.title} className="pillar-card">
              <div className="pillar-index">0{idx + 1}</div>
              <h3 className="pillar-title">{pillar.title}</h3>
              <p className="pillar-detail">{pillar.detail}</p>
            </div>
          ))}
        </div>
      </section>

      <BrandKitSection brand={brand} />

      <section className="section">
        <div className="section-header">
          <div>
            <div className="section-kicker">Other Branches</div>
            <h2 className="section-title">Continue Exploring Odd</h2>
          </div>
        </div>

        <div className="pillars-grid" style={{ gridTemplateColumns: 'repeat(2, minmax(0, 1fr))' }}>
          {siblingBranches.map((sibling) => (
            <button
              key={sibling.id}
              type="button"
              className="branch-card"
              style={{ '--card-primary': sibling.colors.primary }}
              onClick={() => onNavigate(sibling.id)}
            >
              <div className="branch-card-top">
                <span className="branch-role-badge">{sibling.role}</span>
                <img src={sibling.assets.symbolPrimary} alt="" className="branch-symbol" />
              </div>
              <img
                src={sibling.assets.horizontalLight}
                alt={sibling.name}
                className="branch-logo"
              />
              <p className="branch-summary">{sibling.summary}</p>
              <div className="branch-card-footer">
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
                  <span>Switch to {sibling.shortName}</span>
                  <ArrowRight size={15} />
                </span>
              </div>
            </button>
          ))}
        </div>
      </section>
    </>
  );
}
