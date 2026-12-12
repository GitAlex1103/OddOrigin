import React from 'react';
import { ALL_BRAND_IDS, BRANDS } from '../data/brands';

export function Navbar({ activeBrandId, onNavigate }) {
  const activeBrand = BRANDS[activeBrandId];

  return (
    <header className="navbar">
      <div className="container navbar-inner">
        <button
          type="button"
          className="nav-logo-btn"
          onClick={() => onNavigate('origin')}
          aria-label="Go to Odd Origin Hub"
        >
          <img
            src={activeBrand.assets.horizontalLight}
            alt={activeBrand.name}
            className="nav-logo-img"
          />
        </button>

        <nav className="nav-links" aria-label="Brand navigation">
          {ALL_BRAND_IDS.map((id) => {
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
