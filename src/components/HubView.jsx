import React from 'react';
import { ArrowRight, Compass, Layers } from 'lucide-react';
import { BRANCH_IDS, BRANDS } from '../data/brands';
import { BrandKitSection } from './BrandKitSection';

export function HubView({ onNavigate }) {
  const origin = BRANDS.origin;

  return (
    <>
      <section className="hero">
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
            <a href="#branches" className="btn btn-primary">
              <span>Explore Branches</span>
              <ArrowRight size={17} />
            </a>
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
        </div>
      </section>

      <section className="section" id="branches">
        <div className="section-header">
          <div>
            <div className="section-kicker">Three Branches</div>
            <h2 className="section-title">Enter an Odd Branch</h2>
          </div>
          <p className="section-subtitle">
            Each branch carries its own focus, mascot, and palette. Select one to switch into its dedicated space.
          </p>
        </div>

        <div className="branch-grid">
          {BRANCH_IDS.map((id) => {
            const branch = BRANDS[id];
            return (
              <button
                key={id}
                type="button"
                className="branch-card"
                style={{ '--card-primary': branch.colors.primary }}
                onClick={() => onNavigate(id)}
              >
                <div className="branch-card-top">
                  <span className="branch-role-badge">{branch.role}</span>
                  <img
                    src={branch.assets.symbolPrimary}
                    alt=""
                    className="branch-symbol"
                  />
                </div>

                <div className="branch-mascot-wrap">
                  <img
                    src={branch.assets.mascot}
                    alt={`${branch.name} mascot`}
                    className="branch-mascot"
                  />
                </div>

                <img
                  src={branch.assets.horizontalLight}
                  alt={branch.name}
                  className="branch-logo"
                />
                <p className="branch-summary">{branch.summary}</p>

                <div className="branch-card-footer">
                  <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
                    <span>Open {branch.shortName}</span>
                    <ArrowRight size={15} />
                  </span>
                  <span className="swatch-pair" aria-hidden="true">
                    <span
                      className="swatch-dot"
                      style={{ backgroundColor: branch.colors.primary }}
                    />
                    <span
                      className="swatch-dot"
                      style={{ backgroundColor: branch.colors.accent }}
                    />
                  </span>
                </div>
              </button>
            );
          })}
        </div>
      </section>

      <section className="section">
        <div className="section-header">
          <div>
            <div className="section-kicker">Architecture</div>
            <h2 className="section-title">How Odd Origin Connects</h2>
          </div>
        </div>

        <div className="pillars-grid">
          {origin.pillars.map((pillar, idx) => (
            <div key={pillar.title} className="pillar-card">
              <div className="pillar-index">0{idx + 1}</div>
              <h3 className="pillar-title">{pillar.title}</h3>
              <p className="pillar-detail">{pillar.detail}</p>
            </div>
          ))}
        </div>
      </section>

      <BrandKitSection brand={origin} />
    </>
  );
}
