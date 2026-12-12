import React, { useState } from 'react';
import { Check, Copy } from 'lucide-react';

export function BrandKitSection({ brand }) {
  const [copiedHex, setCopiedHex] = useState(null);

  const swatches = [
    { label: 'Primary', hex: brand.colors.primary },
    { label: 'Accent', hex: brand.colors.accent },
    { label: 'Cream', hex: brand.colors.cream },
    { label: 'Dark Void', hex: brand.colors.dark },
  ];

  const handleCopy = async (hex) => {
    try {
      await navigator.clipboard.writeText(hex);
      setCopiedHex(hex);
      setTimeout(() => setCopiedHex(null), 1600);
    } catch {
      setCopiedHex(null);
    }
  };

  return (
    <section className="section" id="brand-kit">
      <div className="section-header">
        <div>
          <div className="section-kicker">Approved Identity</div>
          <h2 className="section-title">{brand.name} Visual System</h2>
        </div>
        <p className="section-subtitle">
          Vector lockups, symbols, and agreed color tokens from the final media collection.
        </p>
      </div>

      <div className="kit-grid">
        <div className="kit-panel">
          <div className="section-kicker">Lockups &amp; Symbols</div>
          <div className="kit-assets-row">
            <div className="asset-tile">
              <img src={brand.assets.horizontalLight} alt={`${brand.name} horizontal logo`} />
              <span className="asset-label">Horizontal Light</span>
            </div>
            <div className="asset-tile">
              <img src={brand.assets.stackedLight} alt={`${brand.name} stacked logo`} />
              <span className="asset-label">Stacked Light</span>
            </div>
            <div className="asset-tile">
              <img src={brand.assets.symbolPrimary} alt={`${brand.name} primary symbol`} />
              <span className="asset-label">Symbol Primary</span>
            </div>
            <div className="asset-tile">
              <img src={brand.assets.symbolAccent} alt={`${brand.name} accent symbol`} />
              <span className="asset-label">Symbol Accent</span>
            </div>
          </div>
        </div>

        <div className="kit-panel">
          <div className="section-kicker">Color Tokens (Click to Copy)</div>
          <div className="swatch-list">
            {swatches.map((swatch) => {
              const isCopied = copiedHex === swatch.hex;
              return (
                <button
                  key={swatch.label}
                  type="button"
                  className="swatch-btn"
                  onClick={() => handleCopy(swatch.hex)}
                >
                  <span className="swatch-meta">
                    <span
                      className="swatch-chip"
                      style={{ backgroundColor: swatch.hex }}
                      aria-hidden="true"
                    />
                    <span className="swatch-name">{swatch.label}</span>
                  </span>
                  <span className="swatch-hex" style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
                    {swatch.hex}
                    {isCopied ? <Check size={14} /> : <Copy size={14} />}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
