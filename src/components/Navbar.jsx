import React from 'react';
import { BRANCH_IDS, BRANDS } from '../data/brands';

export function Navbar({ activeBrandId, activeHighlightId, onSelectBranch, onNavigateHome, onJumpRoadmap }) {
  const origin = BRANDS.origin;
  const highlighted = BRANDS[activeHighlightId] || origin;

  return (
    <header className="navbar">
      <div className="container navbar-inner">
        <div className="nav-brand-group">
          <button
            type="button"
            className="nav-logo-btn"
            onClick={onNavigateHome}
            aria-label="Go to Odd Origin Hub"
          >
            <img
              src={origin.assets.horizontalLight}
              alt={origin.name}
              className="nav-logo-img"
            />
          </button>
          {activeHighlightId !== 'origin' && (
            <span className="branch-role-badge">
              / {highlighted.shortName}
            </span>
          )}
        </div>

        <nav className="nav-links" aria-label="Branch navigation">
          {BRANCH_IDS.map((id) => {
            const brand = BRANDS[id];
            const isActive = id === activeHighlightId && (activeBrandId !== 'origin' || activeHighlightId === id);
            return (
              <button
                key={id}
                type="button"
                className={`nav-pill ${isActive ? 'is-active' : ''}`}
                style={{ '--pill-color': brand.colors.primary }}
                onClick={() => onSelectBranch(id)}
              >
                <span className="nav-dot" aria-hidden="true" />
                <span>{brand.shortName}</span>
              </button>
            );
          })}
          <button
            type="button"
            className="nav-roadmap-link"
            onClick={onJumpRoadmap}
          >
            Roadmap
          </button>
        </nav>
      </div>
    </header>
  );
}
