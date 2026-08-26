import React from 'react';
import { AlertTriangle, ArrowRight, CheckCircle2, ShieldCheck, Sparkles, XCircle } from 'lucide-react';

export function WhyPwdSection({ onStartJourney }) {
  const problems = [
    {
      title: "Inaccessible Sourcing Tools",
      desc: "Traditional recruitment portals break for screen reader users and lack accessibility labels."
    },
    {
      title: "Biased Qualification Filters",
      desc: "Physical attendance mandates eliminate highly skilled candidates capable of remote/hybrid execution."
    },
    {
      title: "Unprepared Interview Panels",
      desc: "Hiring managers lack awareness on accommodation needs, leading to friction during evaluations."
    },
    {
      title: "Geographic Centralization",
      desc: "Opportunities concentrated in Tier 1 metros exclude talent in Jamshedpur, Ranchi, and smaller towns."
    }
  ];

  const solutions = [
    {
      title: "Accessibility-First Platform",
      desc: "100% WCAG 2.1 AA compliant UI built with screen-reader and keyboard navigation in mind."
    },
    {
      title: "AI Compatibility Intelligence",
      desc: "ARIA matches candidate assistive technology directly with verified employer workplace setups."
    },
    {
      title: "Pre-Configured Interview Rooms",
      desc: "Captioned calls, extra time, and interpreter requests embedded directly into interview schedules."
    },
    {
      title: "Tier 2/3 Regional Ecosystem",
      desc: "Local SME network and remote work infrastructure connecting talent without forced relocation."
    }
  ];

  return (
    <section style={{ padding: '4rem 0', position: 'relative' }}>
      <div className="container-wide">
        <div style={{ textAlign: 'center', maxWidth: '850px', margin: '0 auto 3.5rem' }}>
          <div className="badge-gold" style={{ marginBottom: '0.75rem' }}>
            <Sparkles size={14} /> Systemic Transformation
          </div>
          <h2 style={{ fontSize: '2.5rem', fontWeight: 800, marginBottom: '1rem' }}>
            Why PwD Talent Gets Left Behind — <span className="text-gold-gradient">And How We Change The Journey</span>
          </h2>
          <p className="text-muted" style={{ fontSize: '1.05rem', lineHeight: 1.6 }}>
            Persons with disabilities face systemic friction at every stage of the traditional hiring stack. CareerOS replaces charities and pity-based recruitment with a high-performance career operating system.
          </p>
        </div>

        <div className="grid-2">
          {/* Traditional Hiring Card */}
          <div className="gold-card" style={{ padding: '2rem', borderColor: 'rgba(239, 68, 68, 0.3)' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1.25rem', color: '#F87171' }}>
              <XCircle size={22} />
              <h3 style={{ fontSize: '1.35rem', fontWeight: 700 }}>Traditional Hiring Friction</h3>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
              {problems.map((p, idx) => (
                <div key={idx} className="gold-card-subtle" style={{ padding: '1rem' }}>
                  <div style={{ fontWeight: 700, fontSize: '0.95rem', color: '#FCA5A5', marginBottom: '0.2rem' }}>
                    {p.title}
                  </div>
                  <div style={{ fontSize: '0.82rem', color: 'var(--text-muted)' }}>{p.desc}</div>
                </div>
              ))}
            </div>
          </div>

          {/* CareerOS Solution Card */}
          <div className="gold-card" style={{ padding: '2rem', borderColor: 'var(--border-gold-strong)' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1.25rem', color: '#4ADE80' }}>
              <CheckCircle2 size={22} />
              <h3 style={{ fontSize: '1.35rem', fontWeight: 700 }}>The CareerOS Advantage</h3>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
              {solutions.map((s, idx) => (
                <div key={idx} className="gold-card-subtle" style={{ padding: '1rem', borderLeft: '3px solid var(--gold-primary)' }}>
                  <div style={{ fontWeight: 700, fontSize: '0.95rem', color: 'var(--gold-primary)', marginBottom: '0.2rem' }}>
                    {s.title}
                  </div>
                  <div style={{ fontSize: '0.82rem', color: 'var(--text-muted)' }}>{s.desc}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
