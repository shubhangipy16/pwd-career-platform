import React from 'react';
import { ShieldCheck, Heart, Sparkles, Accessibility } from 'lucide-react';

export function Footer({ setActiveTab }) {
  return (
    <footer style={{
      background: '#050505',
      borderTop: '1px solid var(--border-gold)',
      padding: '4rem 0 2rem',
      color: 'var(--text-muted)',
      fontSize: '0.85rem'
    }}>
      <div className="container-wide">
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(12, 1fr)', gap: '2.5rem', marginBottom: '3rem' }}>
          {/* Brand Col */}
          <div style={{ gridColumn: 'span 4' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem', marginBottom: '1rem' }}>
              <div style={{
                width: '32px',
                height: '32px',
                borderRadius: '8px',
                background: 'var(--gold-primary)',
                color: '#080808',
                fontWeight: 800,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontFamily: 'var(--font-heading)'
              }}>
                C
              </div>
              <span style={{ fontSize: '1.2rem', fontWeight: 800, color: '#FFF' }}>
                Career<span className="text-gold">OS</span>
              </span>
            </div>

            <p style={{ lineHeight: 1.6, marginBottom: '1.25rem' }}>
              An AI-powered career and employment ecosystem helping persons with disabilities discover strengths, build job-ready skills, find accessible opportunities, and connect with employers who value talent.
            </p>

            <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
              <span className="badge-gold"><Accessibility size={12} /> WCAG 2.1 AA Compliant</span>
              <span className="badge-green"><ShieldCheck size={12} /> RPwD Act Audited</span>
            </div>
          </div>

          {/* Links Cols */}
          <div style={{ gridColumn: 'span 2' }}>
            <h4 style={{ color: '#FFF', fontSize: '0.92rem', fontWeight: 700, marginBottom: '1rem' }}>Candidates</h4>
            <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
              <li><button onClick={() => setActiveTab('candidates')} className="btn-ghost" style={{ padding: 0 }}>Career Dashboard</button></li>
              <li><button onClick={() => setActiveTab('opportunities')} className="btn-ghost" style={{ padding: 0 }}>Accessible Jobs</button></li>
              <li><button onClick={() => setActiveTab('roadmap')} className="btn-ghost" style={{ padding: 0 }}>Career Roadmap</button></li>
              <li><button onClick={() => setActiveTab('candidates')} className="btn-ghost" style={{ padding: 0 }}>Accessibility Profile</button></li>
            </ul>
          </div>

          <div style={{ gridColumn: 'span 2' }}>
            <h4 style={{ color: '#FFF', fontSize: '0.92rem', fontWeight: 700, marginBottom: '1rem' }}>Employers</h4>
            <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
              <li><button onClick={() => setActiveTab('employers')} className="btn-ghost" style={{ padding: 0 }}>Employer Portal</button></li>
              <li><button onClick={() => setActiveTab('employers')} className="btn-ghost" style={{ padding: 0 }}>5-Step Framework</button></li>
              <li><button onClick={() => setActiveTab('employers')} className="btn-ghost" style={{ padding: 0 }}>Inclusion ROI</button></li>
              <li><button onClick={() => setActiveTab('employers')} className="btn-ghost" style={{ padding: 0 }}>Accessibility Audit</button></li>
            </ul>
          </div>

          <div style={{ gridColumn: 'span 4' }}>
            <h4 style={{ color: '#FFF', fontSize: '0.92rem', fontWeight: 700, marginBottom: '1rem' }}>Pilot Regional Hubs</h4>
            <p style={{ marginBottom: '0.75rem', lineHeight: 1.5 }}>
              Focused on driving PwD employment in Tier 2/3 cities: <strong>Jamshedpur • Ranchi • Dhanbad</strong>.
            </p>
            <div style={{ fontSize: '0.78rem', color: 'var(--gold-primary)', background: 'var(--bg-card-inner)', padding: '0.75rem', borderRadius: 'var(--radius-sm)', border: '1px solid var(--border-gold)' }}>
              "Talent Has No Disability. Opportunity Should Have No Barrier."
            </div>
          </div>
        </div>

        <div style={{ borderTop: '1px solid var(--border-muted)', paddingTop: '1.5rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1rem' }}>
          <div>© 2026 CareerOS Inc. All rights reserved. Built for Smart India & PwD Inclusion.</div>
          <div style={{ display: 'flex', gap: '1.5rem' }}>
            <a href="#privacy" style={{ color: 'var(--text-muted)', textDecoration: 'none' }}>Privacy Policy</a>
            <a href="#terms" style={{ color: 'var(--text-muted)', textDecoration: 'none' }}>Terms of Service</a>
            <a href="#accessibility" style={{ color: 'var(--gold-primary)', textDecoration: 'none' }}>Accessibility Statement</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
