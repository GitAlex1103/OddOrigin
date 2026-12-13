import React, { useEffect, useState } from 'react';
import { ALL_BRAND_IDS, BRANCH_IDS, BRANDS } from './data/brands';
import { Navbar } from './components/Navbar';
import { HubView } from './components/HubView';
import { BranchView } from './components/BranchView';
import { IntroSequence } from './components/IntroSequence';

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
  const [scrollThemeId, setScrollThemeId] = useState('origin');
  const [introState, setIntroState] = useState(() =>
    resolveBrandFromLocation() === 'origin' ? 'playing' : 'done'
  );

  const themeBrandId = activeBrandId === 'origin' ? scrollThemeId : activeBrandId;
  const themeBrand = BRANDS[themeBrandId] || BRANDS.origin;
  const pageBrand = BRANDS[activeBrandId] || BRANDS.origin;

  useEffect(() => {
    const onHashChange = () => {
      const next = resolveBrandFromLocation();
      setActiveBrandId(next);
      if (next === 'origin') {
        setScrollThemeId('origin');
      }
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  useEffect(() => {
    const root = document.documentElement;
    root.style.setProperty('--primary', themeBrand.colors.primary);
    root.style.setProperty('--accent', themeBrand.colors.accent);
    root.style.setProperty('--cream', themeBrand.colors.cream);
    root.style.setProperty('--bg', themeBrand.colors.dark);

    document.title =
      activeBrandId === 'origin'
        ? 'Odd Origin — Hub for Odd Studios, Odd Code & Odd Team'
        : `${pageBrand.name} — ${pageBrand.role} | Odd Origin`;

    const faviconEl = document.querySelector('link[rel="icon"]');
    if (faviconEl) {
      faviconEl.setAttribute('href', themeBrand.assets.favicon);
    }
  }, [activeBrandId, pageBrand, themeBrand]);

  const handleNavigate = (brandId) => {
    const target = BRANDS[brandId] ? brandId : 'origin';
    setActiveBrandId(target);
    if (target === 'origin') {
      setScrollThemeId('origin');
    }
    window.location.hash = target === 'origin' ? '#/' : `#/${target}`;
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleNavbarBranchSelect = (branchId) => {
    if (activeBrandId === 'origin') {
      const el = document.getElementById(`chapter-${branchId}`);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        return;
      }
    }
    handleNavigate(branchId);
  };

  const handleJumpRoadmap = () => {
    if (activeBrandId === 'origin') {
      const el = document.getElementById('roadmap');
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        return;
      }
    }
    setActiveBrandId('origin');
    setScrollThemeId('origin');
    window.location.hash = '#/';
    setTimeout(() => {
      const el = document.getElementById('roadmap');
      if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 60);
  };

  const handleReplayIntro = () => {
    setActiveBrandId('origin');
    setScrollThemeId('origin');
    window.location.hash = '#/';
    window.scrollTo({ top: 0, behavior: 'instant' });
    setIntroState('playing');
  };

  const shellIntroClass =
    activeBrandId === 'origin' && introState === 'playing'
      ? 'app-shell--intro-holding'
      : activeBrandId === 'origin' && introState === 'exiting'
        ? 'app-shell--intro-revealing'
        : '';

  return (
    <div className={`app-shell ${shellIntroClass}`}>
      {introState !== 'done' && activeBrandId === 'origin' && (
        <IntroSequence
          onStartExit={() => setIntroState('exiting')}
          onComplete={() => setIntroState('done')}
        />
      )}
      <div className="ambient-backdrop" aria-hidden="true">
        <div className="ambient-orb ambient-orb--primary" />
        <div className="ambient-orb ambient-orb--accent" />
        <div className="ambient-grid" />
      </div>

      <Navbar
        activeBrandId={activeBrandId}
        activeHighlightId={themeBrandId}
        onSelectBranch={handleNavbarBranchSelect}
        onNavigateHome={() => handleNavigate('origin')}
        onJumpRoadmap={handleJumpRoadmap}
      />

      <main className="main-content">
        <div className="container">
          {activeBrandId === 'origin' ? (
            <HubView
              activeScrollId={scrollThemeId}
              onScrollSectionChange={setScrollThemeId}
              onNavigate={handleNavigate}
              introActive={introState === 'playing'}
            />
          ) : (
            <BranchView brand={pageBrand} onNavigate={handleNavigate} />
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
            <button
              type="button"
              className="footer-link"
              onClick={handleReplayIntro}
            >
              Replay Intro
            </button>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;
