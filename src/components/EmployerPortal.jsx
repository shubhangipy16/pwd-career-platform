import React from 'react';
import { Building2, TrendingUp, ShieldCheck, Users, Award, CheckCircle2, ArrowRight, Sparkles, DollarSign, Target, BarChart3, Briefcase } from 'lucide-react';

export function EmployerPortal({ onContactEmployer }) {
  const steps = [
    {
      number: "01",
      title: "ACCESSIBILITY AUDIT",
      subtitle: "Evaluate physical & digital infrastructure",
      description: "AI-assisted automated check of job postings, screening tools, and workplace systems for screen reader compatibility & physical access."
    },
    {
      number: "02",
      title: "INCLUSIVE JOB DESIGN",
      subtitle: "Structure skill-first role criteria",
      description: "Remove unnecessary physical requirements from job specifications and explicitly define assistive technology compatibility."
    },
    {
      number: "03",
      title: "AI TALENT MATCHING",
      subtitle: "Filter candidates by ability & compatibility",
      description: "Match job requirements directly against PwD candidate skill matrices and verified accommodation capabilities."
    },
    {
      number: "04",
      title: "WORKPLACE ACCOMMODATION",
      subtitle: "Deploy seamless candidate support",
      description: "Provide screen reader software licenses, captioned call integration, or ergonomic modifications before day one."
    },
    {
      number: "05",
      title: "RETENTION & GROWTH",
      subtitle: "Sustain long-term career development",
      description: "Track candidate performance, provide ARIA mentorship, and achieve 80%+ 6-month retention rates."
    }
  ];

  const businessCaseItems = [
    {
      title: "Larger Talent Pool",
      stat: "28% Increase",
      desc: "Tap into millions of skilled PwD professionals previously overlooked by traditional recruitment filters."
    },
    {
      title: "Lower Hiring Friction",
      stat: "2.4x Faster",
      desc: "Pre-verified accessibility profiles eliminate interview delay and misaligned expectations."
    },
    {
      title: "Better Skill Matching",
      stat: "91% Skill Fit",
      desc: "AI engine matches candidates based strictly on demonstrated technical ability and project output."
    },
    {
      title: "Reduced Recruitment Cost",
      stat: "42% Savings",
      desc: "Streamlined sourcing and direct candidate onboarding lower agency costs substantially."
    },
    {
      title: "Higher Retention Rate",
      stat: "91% 1-Year Retention",
      desc: "Inclusive employment programs produce higher tenure, loyalty, and reduced staff turnover."
    },
    {
      title: "Improved Productivity",
      stat: "+38% Team ROI",
      desc: "Diverse perspective and structured work environments boost team problem-solving performance."
    },
    {
      title: "Stronger Employer Brand",
      stat: "ISO/WCAG Certified",
      desc: "Position your brand as a recognized leader in diversity, equity, and accessibility leadership."
    },
    {
      title: "Measurable Inclusion Outcomes",
      stat: "100% Audit Ready",
      desc: "Track ESG and CSR diversity compliance metrics with automated reporting analytics."
    }
  ];

  return (
    <section id="employers" style={{ padding: '4rem 0', position: 'relative' }}>
      <div className="container-wide">
        {/* Header */}
        <div style={{ textAlign: 'center', maxWidth: '850px', margin: '0 auto 3.5rem' }}>
          <div className="badge-gold" style={{ marginBottom: '0.75rem' }}>
            <Sparkles size={14} /> Enterprise & SME Employer Portal
          </div>
          <h2 style={{ fontSize: '2.5rem', fontWeight: 800, marginBottom: '1rem' }}>
            Build a Workforce That Sees <span className="text-gold-gradient">Ability Before Disability.</span>
          </h2>
          <p className="text-muted" style={{ fontSize: '1.05rem', lineHeight: 1.6 }}>
            Inclusion is not just social responsibility — it is a high-performance business advantage. Sourcing pre-verified PwD talent expands your skills pipeline while boosting retention.
          </p>
        </div>

        {/* Employer Metrics Dashboard Banner matching UI reference */}
        <div className="gold-card" style={{ padding: '2rem', marginBottom: '3.5rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1.5rem', flexWrap: 'wrap', gap: '1rem' }}>
            <div>
              <span className="badge-gold">Enterprise Partner Dashboard</span>
              <h3 style={{ fontSize: '1.4rem', fontWeight: 700, marginTop: '0.4rem' }}>
                Tata Consultancy Services — Inclusive Talent Hub
              </h3>
            </div>
            <button onClick={onContactEmployer} className="btn-gold" style={{ padding: '0.65rem 1.4rem', fontSize: '0.85rem' }}>
              Partner With Us <ArrowRight size={16} />
            </button>
          </div>

          <div className="grid-4">
            <div className="gold-card-subtle" style={{ padding: '1.25rem' }}>
              <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>Inclusive Hiring Score</div>
              <div style={{ fontSize: '2rem', fontWeight: 800, color: 'var(--gold-primary)', fontFamily: 'var(--font-display)' }}>
                92/100
              </div>
              <div style={{ fontSize: '0.72rem', color: '#4ADE80' }}>✓ Top 5% Employer Tier</div>
            </div>

            <div className="gold-card-subtle" style={{ padding: '1.25rem' }}>
              <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>AI Candidate Matches</div>
              <div style={{ fontSize: '2rem', fontWeight: 800, color: '#FFF', fontFamily: 'var(--font-display)' }}>
                185
              </div>
              <div style={{ fontSize: '0.72rem', color: 'var(--gold-primary)' }}>Across Jamshedpur & Remote</div>
            </div>

            <div className="gold-card-subtle" style={{ padding: '1.25rem' }}>
              <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>PwD Shortlisted</div>
              <div style={{ fontSize: '2rem', fontWeight: 800, color: '#C084FC', fontFamily: 'var(--font-display)' }}>
                28
              </div>
              <div style={{ fontSize: '0.72rem', color: 'var(--text-muted)' }}>12 Offers Extended</div>
            </div>

            <div className="gold-card-subtle" style={{ padding: '1.25rem' }}>
              <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>Retention Rate & ROI</div>
              <div style={{ fontSize: '2rem', fontWeight: 800, color: '#4ADE80', fontFamily: 'var(--font-display)' }}>
                91%
              </div>
              <div style={{ fontSize: '0.72rem', color: '#4ADE80' }}>+38% Hiring Efficiency</div>
            </div>
          </div>
        </div>

        {/* 5 Steps to Become an Inclusive Employer (SME Inclusion Framework) */}
        <div style={{ marginBottom: '4rem' }}>
          <div style={{ textAlign: 'center', marginBottom: '2.5rem' }}>
            <h3 style={{ fontSize: '1.8rem', fontWeight: 800 }}>
              SME Inclusion Framework — <span className="text-gold">5 Steps to Become an Inclusive Employer</span>
            </h3>
            <p className="text-muted" style={{ fontSize: '0.92rem' }}>
              A practical, step-by-step roadmap for Indian SMEs to transition into accessible, high-performance workplaces.
            </p>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(5, 1fr)', gap: '1rem' }} className="framework-grid">
            {steps.map((step, sIdx) => (
              <div key={sIdx} className="gold-card" style={{ padding: '1.25rem', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
                <div>
                  <div style={{ fontSize: '2rem', fontWeight: 800, color: 'var(--gold-primary)', fontFamily: 'var(--font-display)', marginBottom: '0.5rem' }}>
                    {step.number}
                  </div>
                  <h4 style={{ fontSize: '0.95rem', fontWeight: 800, marginBottom: '0.25rem', letterSpacing: '0.02em' }}>
                    {step.title}
                  </h4>
                  <div style={{ fontSize: '0.75rem', color: 'var(--gold-light)', fontWeight: 600, marginBottom: '0.75rem' }}>
                    {step.subtitle}
                  </div>
                  <p className="text-muted" style={{ fontSize: '0.78rem', lineHeight: 1.5 }}>
                    {step.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Business Case Section */}
        <div>
          <div style={{ textAlign: 'center', marginBottom: '2.5rem' }}>
            <div className="badge-gold" style={{ marginBottom: '0.5rem' }}>
              <TrendingUp size={13} /> Financial & Operational Impact
            </div>
            <h3 style={{ fontSize: '2rem', fontWeight: 800 }}>
              Inclusion Is Good Business.
            </h3>
            <p className="text-muted" style={{ fontSize: '0.95rem' }}>
              Empirical data demonstrates that disability-inclusive organizations outperform peers across revenue, margin, and retention metrics.
            </p>
          </div>

          <div className="grid-4">
            {businessCaseItems.map((item, bIdx) => (
              <div key={bIdx} className="gold-card" style={{ padding: '1.5rem' }}>
                <div style={{ fontSize: '1.4rem', fontWeight: 800, color: 'var(--gold-primary)', marginBottom: '0.35rem', fontFamily: 'var(--font-display)' }}>
                  {item.stat}
                </div>
                <h4 style={{ fontSize: '1.05rem', fontWeight: 700, marginBottom: '0.5rem' }}>
                  {item.title}
                </h4>
                <p className="text-muted" style={{ fontSize: '0.82rem', lineHeight: 1.5 }}>
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
