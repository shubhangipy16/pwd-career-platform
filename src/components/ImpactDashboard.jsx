import React from 'react';
import { Target, TrendingUp, Users, Award, ShieldCheck, CheckCircle2, BarChart2, PieChart, Sparkles } from 'lucide-react';

export function ImpactDashboard() {
  const pilotTargets = [
    { label: "Total Candidates", value: "5,000+", subtext: "Onboarded across pilot region" },
    { label: "PwD Candidates", value: "3,000+", subtext: "Accessibility intelligence enabled" },
    { label: "Candidates Trained", value: "1,500+", subtext: "In SQL, Python, QA & Digital skills" },
    { label: "Accessible Job Matches", value: "750+", subtext: "Verified inclusive positions" },
    { label: "Placements Achieved", value: "400+", subtext: "Full-time & hybrid roles" },
    { label: "Employer Partners", value: "300+", subtext: "SMEs & Enterprise corporates" },
    { label: "Six-Month Retention Target", value: "80%+", subtext: "Post-placement support target" }
  ];

  return (
    <section id="impact" style={{ padding: '4rem 0', position: 'relative' }}>
      <div className="container-wide">
        {/* Header */}
        <div style={{ textAlign: 'center', maxWidth: '850px', margin: '0 auto 3.5rem' }}>
          <div className="badge-gold" style={{ marginBottom: '0.75rem' }}>
            <Target size={14} /> Empirical Impact Roadmap
          </div>
          <h2 style={{ fontSize: '2.5rem', fontWeight: 800, marginBottom: '1rem' }}>
            From Inclusion to Employment — <span className="text-gold-gradient">Pilot Targets</span>
          </h2>
          <p className="text-muted" style={{ fontSize: '1.05rem', lineHeight: 1.6 }}>
            Measurable, transparent pilot benchmarks focused on the <strong>Jamshedpur + Ranchi + Dhanbad</strong> hub before national expansion.
          </p>
        </div>

        {/* Pilot Geography Badge Card */}
        <div className="gold-card" style={{ padding: '1.5rem', textAlign: 'center', maxWidth: '600px', margin: '0 auto 3rem' }}>
          <div style={{ fontSize: '0.85rem', color: 'var(--text-muted)', marginBottom: '0.35rem' }}>Pilot Geography Focus Area</div>
          <div style={{ fontSize: '1.4rem', fontWeight: 800, color: 'var(--gold-primary)' }}>
            Jamshedpur + Ranchi + Dhanbad (Jharkhand)
          </div>
        </div>

        {/* Pilot Target KPI Grid */}
        <div className="grid-4" style={{ marginBottom: '4rem' }}>
          {pilotTargets.map((item, idx) => (
            <div key={idx} className="gold-card" style={{ padding: '1.5rem', textAlign: 'center' }}>
              <div style={{ fontSize: '2.1rem', fontWeight: 800, color: idx === 4 ? '#4ADE80' : 'var(--gold-primary)', fontFamily: 'var(--font-display)', marginBottom: '0.35rem' }}>
                {item.value}
              </div>
              <h4 style={{ fontSize: '1.05rem', fontWeight: 700, marginBottom: '0.25rem' }}>
                {item.label}
              </h4>
              <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>
                {item.subtext}
              </div>
            </div>
          ))}
        </div>

        {/* Detailed Impact Breakdown */}
        <div className="grid-2">
          <div className="gold-card" style={{ padding: '2rem' }}>
            <h3 style={{ fontSize: '1.35rem', fontWeight: 700, marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <TrendingUp size={18} className="text-gold" /> Key Inclusion Metrics & Ratios
            </h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', fontSize: '0.88rem' }}>
              <div>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.35rem' }}>
                  <span>Women with Disabilities Participation Target</span>
                  <span style={{ fontWeight: 700, color: 'var(--gold-primary)' }}>40%</span>
                </div>
                <div style={{ height: '8px', background: '#222', borderRadius: '4px', overflow: 'hidden' }}>
                  <div style={{ width: '40%', height: '100%', background: 'var(--gold-primary)' }} />
                </div>
              </div>

              <div>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.35rem' }}>
                  <span>Tier 2/3 City Participation Rate</span>
                  <span style={{ fontWeight: 700, color: '#4ADE80' }}>65%</span>
                </div>
                <div style={{ height: '8px', background: '#222', borderRadius: '4px', overflow: 'hidden' }}>
                  <div style={{ width: '65%', height: '100%', background: '#4ADE80' }} />
                </div>
              </div>

              <div>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.35rem' }}>
                  <span>Skill-to-Job Placement Conversion</span>
                  <span style={{ fontWeight: 700, color: '#C084FC' }}>72%</span>
                </div>
                <div style={{ height: '8px', background: '#222', borderRadius: '4px', overflow: 'hidden' }}>
                  <div style={{ width: '72%', height: '100%', background: '#C084FC' }} />
                </div>
              </div>
            </div>
          </div>

          <div className="gold-card" style={{ padding: '2rem' }}>
            <h3 style={{ fontSize: '1.35rem', fontWeight: 700, marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <ShieldCheck size={18} className="text-gold" /> Verification & CSR Compliance
            </h3>
            <p className="text-muted" style={{ fontSize: '0.88rem', marginBottom: '1.25rem', lineHeight: 1.6 }}>
              All pilot data is audited against Rights of Persons with Disabilities (RPwD) Act 2016 compliance standards, offering enterprise corporate partners full CSR and ESG alignment documentation.
            </p>
            <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
              <span className="badge-green"><CheckCircle2 size={13} /> RPwD Act Compliant</span>
              <span className="badge-gold"><CheckCircle2 size={13} /> WCAG 2.1 AA Certified</span>
              <span className="badge-purple"><CheckCircle2 size={13} /> ISO 27001 Data Privacy</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
