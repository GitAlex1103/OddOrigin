import React, { useEffect, useState } from 'react';
import { ALL_BRAND_IDS, BRANCH_IDS, BRANDS } from './data/brands';
import { Navbar } from './components/Navbar';
import { HubView } from './components/HubView';
import { BranchView } from './components/BranchView';

function resolveBrandFromLocation() {
  const hash = window.location.hash.replace(/^#\/?/, '').toLowerCase();
  if (ALL_BRAND_IDS.includes(hash)) {
    return hash;
  }
  const path = window.location.pathname.replace(/^\/+|\/+$/g, '').toLowerCase();
  if (ALL_BRAND_IDS.includes(path)) {
    return path;
  }
  return 'origin';
}

export function App() {
  const [activeBrandId, setActiveBrandId] = useState(resolveBrandFromLocation);
  const activeBrand = BRANDS[activeBrandId];

  useEffect(() => {
    const onHashChange = () => {
      setActiveBrandId(resolveBrandFromLocation());
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  useEffect(() => {
    const root = document.documentElement;
    root.style.setProperty('--primary', activeBrand.colors.primary);
    root.style.setProperty('--accent', activeBrand.colors.accent);
    root.style.setProperty('--cream', activeBrand.colors.cream);
    root.style.setProperty('--bg', activeBrand.colors.dark);

    document.title =
      activeBrand.id === 'origin'
        ? 'Odd Origin — Hub for Odd Studios, Odd Code & Odd Team'
        : `${activeBrand.name} — ${activeBrand.role} | Odd Origin`;

    const faviconEl = document.querySelector('link[rel="icon"]');
    if (faviconEl) {
      faviconEl.setAttribute('href', activeBrand.assets.favicon);
    }
  }, [activeBrand]);

  const handleNavigate = (brandId) => {
    const target = BRANDS[brandId] ? brandId : 'origin';
    setActiveBrandId(target);
    window.location.hash = target === 'origin' ? '#/' : `#/${target}`;
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="app-shell">
      <div className="ambient-backdrop" aria-hidden="true">
        <div className="ambient-orb ambient-orb--primary" />
        <div className="ambient-orb ambient-orb--accent" />
        <div className="ambient-grid" />
      </div>

      <Navbar activeBrandId={activeBrandId} onNavigate={handleNavigate} />

      <main className="main-content">
        <div className="container">
          {activeBrandId === 'origin' ? (
            <HubView onNavigate={handleNavigate} />
          ) : (
            <BranchView brand={activeBrand} onNavigate={handleNavigate} />
          )}
        </div>
      </main>

      <footer className="footer">
        <div className="container footer-inner">
          <button
            type="button"
            className="footer-link"
            onClick={() => handleNavigate('origin')}
          >
            Odd Origin Hub
          </button>
          <div className="footer-branches">
            {BRANCH_IDS.map((id) => (
              <button
                key={id}
                type="button"
                className="footer-link"
                onClick={() => handleNavigate(id)}
              >
                {BRANDS[id].name}
              </button>
            ))}
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;
