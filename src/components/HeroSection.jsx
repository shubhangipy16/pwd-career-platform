import React from 'react';
import { ArrowRight, Sparkles, CheckCircle2, ShieldCheck, Users, Briefcase, Award, HeartHandshake } from 'lucide-react';

export function HeroSection({ onStartJourney, onHireTalent, onOpenAria }) {
  return (
    <section style={{ position: 'relative', paddingTop: '4rem', paddingBottom: '4rem', overflow: 'hidden' }}>
      <div className="ambient-glow-top" />

      <div className="container-wide" style={{ position: 'relative', zIndex: 1 }}>
        {/* Top Tagline Pill */}
        <div style={{ textAlign: 'center', marginBottom: '1.75rem' }}>
          <div className="badge-gold" style={{ padding: '0.4rem 1.1rem', fontSize: '0.85rem' }}>
            <Sparkles size={14} className="text-gold" />
            <span>AI-Native Disability-Inclusive Career Ecosystem</span>
          </div>
        </div>

        {/* Primary Headline */}
        <div style={{ textAlign: 'center', maxWidth: '960px', margin: '0 auto' }}>
          <h1 style={{
            fontSize: 'clamp(2.5rem, 5vw, 4.2rem)',
            fontWeight: 800,
            lineHeight: 1.12,
            marginBottom: '1.25rem'
          }}>
            Empowering Every Aspiration.<br />
            <span className="text-gold-gradient">Your Disability Shouldn’t Define Your Career.</span>
          </h1>

          <p className="text-muted" style={{
            fontSize: 'clamp(1.05rem, 2vw, 1.25rem)',
            maxWidth: '780px',
            margin: '0 auto 2.25rem',
            lineHeight: 1.6
          }}>
            An AI-powered career ecosystem helping persons with disabilities discover their strengths, build job-ready skills, find accessible opportunities and connect with employers who value talent.
          </p>

          {/* Primary & Secondary CTAs */}
          <div style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '1.25rem',
            flexWrap: 'wrap',
            marginBottom: '3.5rem'
          }}>
            <button onClick={onStartJourney} className="btn-gold" style={{ fontSize: '1rem', padding: '0.9rem 2.2rem' }}>
              Start Your Career Journey <ArrowRight size={18} />
            </button>
            <button onClick={onHireTalent} className="btn-gold-outline" style={{ fontSize: '1rem', padding: '0.88rem 2rem' }}>
              <HeartHandshake size={18} /> Hire Inclusive Talent
            </button>
          </div>
        </div>

        {/* Hero Visual Card — Dual Professionals Representation */}
        <div className="gold-card" style={{
          maxWidth: '1100px',
          margin: '0 auto 4rem',
          padding: '2.25rem',
          background: 'linear-gradient(180deg, rgba(23, 21, 18, 0.95) 0%, rgba(12, 11, 9, 0.98) 100%)'
        }}>
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(12, 1fr)',
            gap: '1.75rem',
            alignItems: 'center'
          }}>
            {/* PwD Professional Feature Highlight (70% Focus) */}
            <div style={{ gridColumn: 'span 7' }}>
              <div className="badge-gold" style={{ marginBottom: '1rem' }}>
                <CheckCircle2 size={13} /> PwD Professional Spotlight
              </div>
              <h3 style={{ fontSize: '1.6rem', fontWeight: 700, marginBottom: '0.75rem' }}>
                Aarav Sharma <span style={{ fontSize: '0.9rem', color: 'var(--text-muted)', fontWeight: 400 }}>(Data Analyst & Assistive Tech Specialist)</span>
              </h3>
              <p className="text-muted" style={{ fontSize: '0.92rem', marginBottom: '1.25rem', lineHeight: 1.6 }}>
                Visually impaired software analyst using Screen Reader compatibility & AI career copilot ARIA to deliver 99.4% accuracy on enterprise data analytics pipelines.
              </p>

              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '0.75rem' }}>
                <div className="gold-card-subtle" style={{ padding: '0.75rem', textAlign: 'center' }}>
                  <div style={{ fontSize: '1.2rem', fontWeight: 800, color: 'var(--gold-primary)' }}>82%</div>
                  <div style={{ fontSize: '0.72rem', color: 'var(--text-muted)' }}>Career Readiness</div>
                </div>
                <div className="gold-card-subtle" style={{ padding: '0.75rem', textAlign: 'center' }}>
                  <div style={{ fontSize: '1.2rem', fontWeight: 800, color: '#4ADE80' }}>96%</div>
                  <div style={{ fontSize: '0.72rem', color: 'var(--text-muted)' }}>Accessibility Match</div>
                </div>
                <div className="gold-card-subtle" style={{ padding: '0.75rem', textAlign: 'center' }}>
                  <div style={{ fontSize: '1.2rem', fontWeight: 800, color: '#FFF' }}>₹6.5 LPA</div>
                  <div style={{ fontSize: '0.72rem', color: 'var(--text-muted)' }}>Placed Offer</div>
                </div>
              </div>
            </div>

            {/* Non-PwD Professional Participant (Secondary Focus) */}
            <div style={{
              gridColumn: 'span 5',
              paddingLeft: '1.5rem',
              borderLeft: '1px solid var(--border-gold)'
            }}>
              <div className="badge-purple" style={{ marginBottom: '1rem' }}>
                <Users size={13} /> Peer Candidate
              </div>
              <h4 style={{ fontSize: '1.2rem', fontWeight: 700, marginBottom: '0.5rem' }}>
                Priya Roy <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)', fontWeight: 400 }}>(Full-Stack Developer)</span>
              </h4>
              <p className="text-muted" style={{ fontSize: '0.85rem', marginBottom: '1rem' }}>
                Leveraging the same career operating system for AI skill gap analysis, interview simulation, and regional enterprise matching.
              </p>
              <div style={{ fontSize: '0.8rem', color: 'var(--gold-light)', display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                <ShieldCheck size={16} className="text-gold" /> Shared Standard Assessment Engine
              </div>
            </div>
          </div>
        </div>

        {/* Stats Banner matching Reference UI */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(4, 1fr)',
          gap: '1.5rem',
          maxWidth: '1100px',
          margin: '0 auto',
          padding: '1.5rem',
          background: 'rgba(17, 16, 14, 0.6)',
          border: '1px solid var(--border-gold)',
          borderRadius: 'var(--radius-md)',
          textAlign: 'center'
        }}>
          <div>
            <div style={{ fontSize: '2.1rem', fontWeight: 800, color: 'var(--gold-primary)', fontFamily: 'var(--font-display)' }}>
              2.4M+
            </div>
            <div style={{ fontSize: '0.82rem', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
              Candidates Onboarded
            </div>
          </div>

          <div>
            <div style={{ fontSize: '2.1rem', fontWeight: 800, color: '#4ADE80', fontFamily: 'var(--font-display)' }}>
              98%
            </div>
            <div style={{ fontSize: '0.82rem', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
              Accessibility Verification
            </div>
          </div>

          <div>
            <div style={{ fontSize: '2.1rem', fontWeight: 800, color: 'var(--gold-primary)', fontFamily: 'var(--font-display)' }}>
              500+
            </div>
            <div style={{ fontSize: '0.82rem', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
              Inclusive Employer Partners
            </div>
          </div>

          <div>
            <div style={{ fontSize: '2.1rem', fontWeight: 800, color: '#FFF', fontFamily: 'var(--font-display)' }}>
              40+
            </div>
            <div style={{ fontSize: '0.82rem', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
              Tier 2/3 Pilot Hubs
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
