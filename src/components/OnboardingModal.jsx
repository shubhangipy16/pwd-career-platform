import React, { useState } from 'react';
import { Accessibility, UserCheck, Shield, Sparkles, CheckCircle2, X, ArrowRight } from 'lucide-react';

export function OnboardingModal({ isOpen, onClose, onSelectOption }) {
  const [selected, setSelected] = useState(null);

  if (!isOpen) return null;

  const handleConfirm = () => {
    if (selected) {
      onSelectOption(selected);
      onClose();
    }
  };

  return (
    <div style={{
      position: 'fixed',
      inset: 0,
      zIndex: 1000,
      background: 'rgba(0, 0, 0, 0.82)',
      backdropFilter: 'blur(10px)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      padding: '1.5rem'
    }}>
      <div className="gold-card" style={{
        maxWidth: '640px',
        width: '100%',
        padding: '2.5rem',
        background: '#11100E',
        border: '1px solid var(--border-gold-strong)',
        boxShadow: '0 25px 60px rgba(0, 0, 0, 0.9)'
      }}>
        {/* Header */}
        <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', marginBottom: '1.5rem' }}>
          <div>
            <div className="badge-gold" style={{ marginBottom: '0.5rem' }}>
              <Sparkles size={13} /> Personalised Career Onboarding
            </div>
            <h2 style={{ fontSize: '1.6rem', fontWeight: 800 }}>
              What kind of career support do you need?
            </h2>
          </div>
          <button onClick={onClose} className="btn-ghost" style={{ padding: '4px' }} aria-label="Close modal">
            <X size={20} />
          </button>
        </div>

        <p className="text-muted" style={{ fontSize: '0.92rem', marginBottom: '2rem', lineHeight: 1.6 }}>
          CareerOS provides a single, unified career operating system. Selecting your profile enables tailored accommodation intelligence, accessibility compatibility scoring, and assistive feature matching.
        </p>

        {/* Options */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem', marginBottom: '2rem' }}>
          {/* Option 1: PwD Candidate */}
          <div
            onClick={() => setSelected('pwd')}
            style={{
              padding: '1.5rem',
              borderRadius: 'var(--radius-md)',
              background: selected === 'pwd' ? 'rgba(214, 163, 58, 0.12)' : 'var(--bg-card-inner)',
              border: selected === 'pwd' ? '2px solid var(--gold-primary)' : '1px solid var(--border-muted)',
              cursor: 'pointer',
              transition: 'var(--transition-fast)',
              display: 'flex',
              alignItems: 'flex-start',
              gap: '1.25rem'
            }}
          >
            <div style={{
              width: '46px',
              height: '46px',
              borderRadius: '12px',
              background: 'rgba(214, 163, 58, 0.2)',
              color: 'var(--gold-primary)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              flexShrink: 0
            }}>
              <Accessibility size={26} />
            </div>

            <div style={{ flexGrow: 1 }}>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '0.35rem' }}>
                <h4 style={{ fontSize: '1.1rem', fontWeight: 700 }}>
                  I am a person with a disability
                </h4>
                <span className="badge-gold" style={{ fontSize: '0.7rem' }}>Recommended Focus</span>
              </div>
              <p className="text-muted" style={{ fontSize: '0.85rem', lineHeight: 1.5 }}>
                Enables additional accessibility profile, screen reader verification, workplace accommodation matching, and ARIA assistive career copilot.
              </p>
            </div>
          </div>

          {/* Option 2: Non-PwD Candidate */}
          <div
            onClick={() => setSelected('non-pwd')}
            style={{
              padding: '1.5rem',
              borderRadius: 'var(--radius-md)',
              background: selected === 'non-pwd' ? 'rgba(255, 255, 255, 0.08)' : 'var(--bg-card-inner)',
              border: selected === 'non-pwd' ? '2px solid var(--text-main)' : '1px solid var(--border-muted)',
              cursor: 'pointer',
              transition: 'var(--transition-fast)',
              display: 'flex',
              alignItems: 'flex-start',
              gap: '1.25rem'
            }}
          >
            <div style={{
              width: '46px',
              height: '46px',
              borderRadius: '12px',
              background: 'rgba(255, 255, 255, 0.1)',
              color: '#FFF',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              flexShrink: 0
            }}>
              <UserCheck size={24} />
            </div>

            <div style={{ flexGrow: 1 }}>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '0.35rem' }}>
                <h4 style={{ fontSize: '1.1rem', fontWeight: 700 }}>
                  I am a person without a disability
                </h4>
                <span className="badge-purple" style={{ fontSize: '0.7rem' }}>Standard OS Path</span>
              </div>
              <p className="text-muted" style={{ fontSize: '0.85rem', lineHeight: 1.5 }}>
                Provides full access to AI skill gap analysis, certification tracking, employer matching, and standard career roadmap engine.
              </p>
            </div>
          </div>
        </div>

        {/* Footer actions */}
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)', display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
            <Shield size={14} className="text-gold" /> Encrypted & Secure Accessibility Profile
          </div>
          <button
            onClick={handleConfirm}
            disabled={!selected}
            className="btn-gold"
            style={{ opacity: selected ? 1 : 0.5, cursor: selected ? 'pointer' : 'not-allowed' }}
          >
            Continue to Workspace <ArrowRight size={16} />
          </button>
        </div>
      </div>
    </div>
  );
}
