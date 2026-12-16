import React, { useState } from 'react';
import { ArrowUpRight, BookOpen, Cpu, ShieldAlert, Skull } from 'lucide-react';
import { NO_DAWN_SHOWCASE } from '../data/brands';

export function NoDawnShowcase() {
  const [activeId, setActiveId] = useState(NO_DAWN_SHOWCASE.roster[0].id);
  const active =
    NO_DAWN_SHOWCASE.roster.find((item) => item.id === activeId) ||
    NO_DAWN_SHOWCASE.roster[0];

  return (
    <section className="section" id="no-dawn">
      <div className="section-header">
        <div>
          <div className="section-kicker">Flagship Game IP · In Development</div>
          <h2 className="section-title">{NO_DAWN_SHOWCASE.title}</h2>
        </div>
        <p className="section-subtitle">{NO_DAWN_SHOWCASE.tagline}</p>
      </div>

      <div className="nodawn-overview">
        <div className="nodawn-overview-copy">
          <div className="nodawn-meta-row">
            <span className="nodawn-badge">
              <Cpu size={13} />
              <span>{NO_DAWN_SHOWCASE.engine}</span>
            </span>
            <span className="nodawn-badge nodawn-badge--accent">
              <ShieldAlert size={13} />
              <span>{NO_DAWN_SHOWCASE.genre}</span>
            </span>
          </div>
          <p className="nodawn-lead">{NO_DAWN_SHOWCASE.summary}</p>
          <div className="nodawn-systems">
            {NO_DAWN_SHOWCASE.pillars.map((p) => (
              <div key={p.title} className="nodawn-system-item">
                <h4>{p.title}</h4>
                <p>{p.detail}</p>
              </div>
            ))}
          </div>
          <div className="nodawn-links">
            <a
              href={NO_DAWN_SHOWCASE.docsUrl}
              target="_blank"
              rel="noreferrer"
              className="btn btn-primary"
            >
              <BookOpen size={16} />
              <span>Read Full Design Docs</span>
              <ArrowUpRight size={15} />
            </a>
          </div>
        </div>

        <div className="nodawn-overview-shot">
          <img
            src={NO_DAWN_SHOWCASE.heroImage}
            alt="No Dawn — Flatline Hospital Courtyard in Unreal Engine 5.9"
          />
          <div className="nodawn-shot-caption">
            <span>Flatline Slice · Unreal Engine 5.9 (TSR · Linux &amp; Windows)</span>
          </div>
        </div>
      </div>

      <div className="nodawn-roster-block">
        <div className="nodawn-roster-header">
          <div>
            <div className="section-kicker">
              <Skull size={13} style={{ display: 'inline', verticalAlign: '-2px', marginRight: 6 }} />
              Infected Roster · 5 Sculpted Archetypes
            </div>
            <h3 className="nodawn-roster-title">Character &amp; Mutation Studies</h3>
          </div>
          <div className="nodawn-tabs" role="tablist" aria-label="No Dawn Infected Roster">
            {NO_DAWN_SHOWCASE.roster.map((mob) => (
              <button
                key={mob.id}
                type="button"
                role="tab"
                aria-selected={mob.id === active.id}
                className={`nodawn-tab ${mob.id === active.id ? 'nodawn-tab--active' : ''}`}
                onClick={() => setActiveId(mob.id)}
              >
                {mob.name}
              </button>
            ))}
          </div>
        </div>

        <div className="nodawn-spotlight">
          <div className="nodawn-spotlight-media">
            <img src={active.image} alt={`${active.name} — ${active.role}`} />
          </div>
          <div className="nodawn-spotlight-info">
            <span className="branch-role-badge">{active.role}</span>
            <h4 className="nodawn-mob-name">{active.name}</h4>
            <p className="nodawn-mob-desc">{active.description}</p>
            <div className="nodawn-mob-trait">
              <span className="nodawn-trait-label">Signature Mutation</span>
              <span className="nodawn-trait-value">{active.mutation}</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
