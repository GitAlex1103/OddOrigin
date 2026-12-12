import React from 'react';
import { BRANCH_IDS, BRANDS } from '../data/brands';

export function Navbar({ activeBrandId, onNavigate }) {
  const origin = BRANDS.origin;
  const activeBrand = BRANDS[activeBrandId];

  return (
    <header className="navbar">
      <div className="container navbar-inner">
        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
          <button
            type="button"
            className="nav-logo-btn"
            onClick={() => onNavigate('origin')}
            aria-label="Go to Odd Origin Hub"
          >
            <img
              src={origin.assets.horizontalLight}
              alt={origin.name}
              className="nav-logo-img"
            />
          </button>
          {activeBrandId !== 'origin' && (
            <span
              className="branch-role-badge"
              style={{
                '--card-primary': activeBrand.colors.primary,
                background: 'color-mix(in srgb, var(--primary) 16%, transparent)',
                borderColor: 'color-mix(in srgb, var(--primary) 45%, transparent)',
              }}
            >
              / {activeBrand.shortName}
            </span>
          )}
        </div>

        <nav className="nav-links" aria-label="Branch navigation">
          {BRANCH_IDS.map((id) => {
            const brand = BRANDS[id];
            const isActive = id === activeBrandId;
            return (
              <button
                key={id}
                type="button"
                className={`nav-pill ${isActive ? 'is-active' : ''}`}
                style={{ '--pill-color': brand.colors.primary }}
                onClick={() => onNavigate(id)}
              >
                <span className="nav-dot" aria-hidden="true" />
                <span>{brand.shortName}</span>
              </button>
            );
          })}
        </nav>
      </div>
    </header>
  );
}
