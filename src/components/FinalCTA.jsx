import React from 'react';
import { ArrowRight, HeartHandshake, Sparkles, Accessibility } from 'lucide-react';

export function FinalCTA({ onStartJourney, onPartner }) {
  return (
    <section style={{ padding: '5rem 0', position: 'relative', overflow: 'hidden' }}>
      <div className="ambient-glow-top" />
      <div className="container-wide">
        <div className="gold-card" style={{
          padding: '4rem 2rem',
          textAlign: 'center',
          maxWidth: '1000px',
          margin: '0 auto',
          background: 'linear-gradient(180deg, rgba(23, 21, 18, 0.95) 0%, rgba(8, 8, 8, 0.99) 100%)',
          border: '1px solid var(--border-gold-strong)',
          boxShadow: '0 20px 60px rgba(214, 163, 58, 0.2)'
        }}>
          <div className="badge-gold" style={{ marginBottom: '1.25rem', padding: '0.4rem 1.1rem' }}>
            <Sparkles size={14} /> Core Brand Promise
          </div>

          <h2 style={{
            fontSize: 'clamp(2.2rem, 4.5vw, 3.8rem)',
            fontWeight: 800,
            lineHeight: 1.15,
            marginBottom: '1.25rem'
          }}>
            Talent Is Everywhere.<br />
            <span className="text-gold-gradient">Opportunity Should Be Too.</span>
          </h2>

          <p className="text-muted" style={{
            fontSize: '1.1rem',
            maxWidth: '680px',
            margin: '0 auto 2.5rem',
            lineHeight: 1.6
          }}>
            Join India’s premier PwD-first AI career operating system. Discover your strengths, prove your job readiness, and connect with inclusive employers today.
          </p>

          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '1.25rem', flexWrap: 'wrap' }}>
            <button onClick={onStartJourney} className="btn-gold" style={{ fontSize: '1rem', padding: '0.9rem 2.2rem' }}>
              Start Your Career Journey <ArrowRight size={18} />
            </button>
            <button onClick={onPartner} className="btn-gold-outline" style={{ fontSize: '1rem', padding: '0.88rem 2rem' }}>
              <HeartHandshake size={18} /> Partner With Us
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
