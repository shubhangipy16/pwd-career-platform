import React from 'react';
import { MapPin, ArrowRight, CheckCircle2, Sparkles, Building, GraduationCap, Laptop, ShieldCheck } from 'lucide-react';

export function Tier2Tier3Strategy() {
  const pipelineSteps = [
    "PWD CANDIDATE",
    "Digital Career Assessment",
    "AI Career Profile",
    "Skill Gap Analysis",
    "Personalized Training",
    "Job-Ready Assessment",
    "Accessible Job Matching",
    "Accessible Interview",
    "Employer Selection",
    "Accessible Onboarding",
    "Employment",
    "Retention & Growth"
  ];

  return (
    <section id="roadmap" style={{ padding: '4rem 0', position: 'relative', background: 'rgba(17, 16, 14, 0.4)' }}>
      <div className="container-wide">
        {/* Tier 2/3 Strategy Banner */}
        <div style={{ textAlign: 'center', maxWidth: '850px', margin: '0 auto 3rem' }}>
          <div className="badge-gold" style={{ marginBottom: '0.75rem' }}>
            <MapPin size={14} /> Regional Employment Engine
          </div>
          <h2 style={{ fontSize: '2.5rem', fontWeight: 800, marginBottom: '1rem' }}>
            Opportunity Beyond Metro Cities — <span className="text-gold-gradient">Tier 2/3 India First</span>
          </h2>
          <p className="text-muted" style={{ fontSize: '1.05rem', lineHeight: 1.6 }}>
            Empowering candidates in <strong>Jamshedpur, Ranchi, Dhanbad</strong> and non-metro hubs to access global remote roles and local SME opportunities without leaving their hometowns.
          </p>
        </div>

        {/* City Focus Cards Grid */}
        <div className="grid-3" style={{ marginBottom: '4rem' }}>
          <div className="gold-card" style={{ padding: '1.75rem' }}>
            <div className="badge-gold" style={{ marginBottom: '0.75rem' }}>Pilot Hub #1</div>
            <h3 style={{ fontSize: '1.4rem', fontWeight: 800, marginBottom: '0.5rem' }}>Jamshedpur</h3>
            <p className="text-muted" style={{ fontSize: '0.85rem', marginBottom: '1.25rem' }}>
              Industrial & Tech Services Pilot Hub with Tata group ecosystem integration and local vocational accessibility centers.
            </p>
            <div style={{ fontSize: '0.8rem', color: 'var(--gold-primary)', fontWeight: 600 }}>
              • 1,200+ PwD Candidates Registered<br />
              • 42 Local SME Employer Partners
            </div>
          </div>

          <div className="gold-card" style={{ padding: '1.75rem' }}>
            <div className="badge-gold" style={{ marginBottom: '0.75rem' }}>Pilot Hub #2</div>
            <h3 style={{ fontSize: '1.4rem', fontWeight: 800, marginBottom: '0.5rem' }}>Ranchi</h3>
            <p className="text-muted" style={{ fontSize: '0.85rem', marginBottom: '1.25rem' }}>
              Digital & IT Services Hub partnering with state skill development councils and university disability cells.
            </p>
            <div style={{ fontSize: '0.8rem', color: 'var(--gold-primary)', fontWeight: 600 }}>
              • 1,100+ PwD Candidates Registered<br />
              • 38 Remote Global IT Employers
            </div>
          </div>

          <div className="gold-card" style={{ padding: '1.75rem' }}>
            <div className="badge-gold" style={{ marginBottom: '0.75rem' }}>Pilot Hub #3</div>
            <h3 style={{ fontSize: '1.4rem', fontWeight: 800, marginBottom: '0.5rem' }}>Dhanbad</h3>
            <p className="text-muted" style={{ fontSize: '0.85rem', marginBottom: '1.25rem' }}>
              Data Processing & Analytics Pilot connecting youth to back-office analytics and software QA jobs.
            </p>
            <div style={{ fontSize: '0.8rem', color: 'var(--gold-primary)', fontWeight: 600 }}>
              • 700+ PwD Candidates Registered<br />
              • 25 Enterprise Partners
            </div>
          </div>
        </div>

        {/* Visual Product Pipeline Component */}
        <div className="gold-card" style={{ padding: '2.5rem' }}>
          <div style={{ textAlign: 'center', marginBottom: '2.25rem' }}>
            <span className="badge-gold" style={{ marginBottom: '0.5rem' }}>End-to-End Operating Model</span>
            <h3 style={{ fontSize: '1.8rem', fontWeight: 800 }}>
              The PwD Employment Pipeline
            </h3>
            <p className="text-muted" style={{ fontSize: '0.88rem' }}>
              From initial digital assessment to post-placement career retention.
            </p>
          </div>

          <div style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            flexWrap: 'wrap',
            gap: '0.75rem'
          }}>
            {pipelineSteps.map((step, idx) => (
              <React.Fragment key={idx}>
                <div style={{
                  padding: '0.6rem 0.9rem',
                  borderRadius: 'var(--radius-sm)',
                  background: idx === 0 || idx === pipelineSteps.length - 1 ? 'rgba(214, 163, 58, 0.2)' : 'var(--bg-card-inner)',
                  border: idx === 0 || idx === pipelineSteps.length - 1 ? '1px solid var(--gold-primary)' : '1px solid var(--border-muted)',
                  color: idx === 0 || idx === pipelineSteps.length - 1 ? 'var(--gold-primary)' : 'var(--text-main)',
                  fontSize: '0.78rem',
                  fontWeight: 700,
                  textAlign: 'center'
                }}>
                  {step}
                </div>
                {idx < pipelineSteps.length - 1 && (
                  <ArrowRight size={14} className="text-gold" style={{ opacity: 0.6 }} />
                )}
              </React.Fragment>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
