import React from 'react';
import { Bot, Shield, User, Building2, Sparkles, Accessibility } from 'lucide-react';

export function Header({ activeTab, setActiveTab, activeMode, setActiveMode, openOnboarding, openAriaChat }) {
  return (
    <header style={{
      position: 'sticky',
      top: 0,
      zIndex: 100,
      background: 'rgba(8, 8, 8, 0.92)',
      backdropFilter: 'blur(16px)',
      borderBottom: '1px solid var(--border-gold)'
    }}>
      <div style={{
        maxWidth: '1440px',
        width: '100%',
        margin: '0 auto',
        padding: '0 1.5rem',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        height: '70px',
        gap: '1rem'
      }}>
        {/* Brand Logo & Tagline */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.85rem', flexShrink: 0 }}>
          <a
            href="#home"
            onClick={() => setActiveTab('home')}
            style={{ display: 'flex', alignItems: 'center', gap: '0.65rem', textDecoration: 'none' }}
          >
            <div style={{
              width: '36px',
              height: '36px',
              borderRadius: '10px',
              background: 'linear-gradient(135deg, #D6A33A 0%, #B98228 100%)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              boxShadow: '0 0 15px rgba(214, 163, 58, 0.35)',
              color: '#080808',
              fontWeight: 800,
              fontSize: '1.15rem',
              fontFamily: 'var(--font-heading)'
            }}>
              C
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
              <span style={{ fontSize: '1.2rem', fontWeight: 800, color: '#FFF', letterSpacing: '-0.02em', fontFamily: 'var(--font-heading)' }}>
                Career<span className="text-gold">OS</span>
              </span>
              <span className="badge-gold" style={{ padding: '0.1rem 0.4rem', fontSize: '0.65rem', whiteSpace: 'nowrap' }}>
                PwD-First AI
              </span>
            </div>
          </a>
        </div>

        {/* Navigation Items */}
        <nav style={{
          display: 'flex',
          alignItems: 'center',
          gap: '0.65rem',
          whiteSpace: 'nowrap',
          marginRight: '1.25rem',
          paddingRight: '0.5rem',
          borderRight: '1px solid var(--border-muted)',
          flexShrink: 1
        }}>
          {[
            { id: 'home', label: 'Home' },
            { id: 'candidates', label: 'Candidates' },
            { id: 'employers', label: 'Employers' },
            { id: 'opportunities', label: 'Opportunities' },
            { id: 'roadmap', label: 'Roadmap' },
            { id: 'impact', label: 'Impact' },
            { id: 'help', label: 'Help' }
          ].map(item => (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className="btn-ghost"
              style={{
                fontSize: '0.8rem',
                color: activeTab === item.id ? 'var(--gold-primary)' : 'var(--text-muted)',
                fontWeight: activeTab === item.id ? 700 : 500,
                borderBottom: activeTab === item.id ? '2px solid var(--gold-primary)' : '2px solid transparent',
                borderRadius: 0,
                padding: '0.35rem 0.2rem',
                whiteSpace: 'nowrap'
              }}
            >
              {item.label}
            </button>
          ))}
        </nav>

        {/* Right Side Actions & Persona Ladder Switcher */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', flexShrink: 0, whiteSpace: 'nowrap', marginLeft: 'auto' }}>
          {/* Segmented Persona Ladder Toggle */}
          <div style={{
            display: 'inline-flex',
            alignItems: 'center',
            background: 'rgba(255, 255, 255, 0.04)',
            padding: '3px',
            borderRadius: '9999px',
            border: '1px solid var(--border-gold)',
            boxShadow: '0 4px 15px rgba(0, 0, 0, 0.4)',
            whiteSpace: 'nowrap'
          }}>
            <button
              onClick={() => setActiveMode('pwd')}
              title="PwD Candidate View (Accessibility Intelligence Enabled)"
              style={{
                background: activeMode === 'pwd' ? 'linear-gradient(135deg, #D6A33A 0%, #B98228 100%)' : 'transparent',
                color: activeMode === 'pwd' ? '#080808' : 'var(--text-muted)',
                border: 'none',
                padding: '4px 11px',
                borderRadius: '9999px',
                fontSize: '0.74rem',
                fontWeight: 700,
                cursor: 'pointer',
                display: 'inline-flex',
                alignItems: 'center',
                gap: '5px',
                whiteSpace: 'nowrap',
                transition: 'var(--transition-fast)',
                boxShadow: activeMode === 'pwd' ? '0 2px 8px rgba(214, 163, 58, 0.35)' : 'none'
              }}
            >
              <Accessibility size={13} /> PwD Profile
            </button>

            <button
              onClick={() => setActiveMode('non-pwd')}
              title="Non-PwD Candidate View"
              style={{
                background: activeMode === 'non-pwd' ? 'rgba(255, 255, 255, 0.15)' : 'transparent',
                color: activeMode === 'non-pwd' ? '#FFF' : 'var(--text-muted)',
                border: 'none',
                padding: '4px 11px',
                borderRadius: '9999px',
                fontSize: '0.74rem',
                fontWeight: 600,
                cursor: 'pointer',
                display: 'inline-flex',
                alignItems: 'center',
                gap: '5px',
                whiteSpace: 'nowrap',
                transition: 'var(--transition-fast)'
              }}
            >
              <User size={13} /> Candidate
            </button>

            <button
              onClick={() => setActiveMode('employer')}
              title="Employer Dashboard View"
              style={{
                background: activeMode === 'employer' ? 'var(--gold-secondary)' : 'transparent',
                color: activeMode === 'employer' ? '#FFF' : 'var(--text-muted)',
                border: 'none',
                padding: '4px 11px',
                borderRadius: '9999px',
                fontSize: '0.74rem',
                fontWeight: 600,
                cursor: 'pointer',
                display: 'inline-flex',
                alignItems: 'center',
                gap: '5px',
                whiteSpace: 'nowrap',
                transition: 'var(--transition-fast)'
              }}
            >
              <Building2 size={13} /> Employer
            </button>
          </div>

          {/* ARIA AI Drawer Button */}
          <button
            onClick={openAriaChat}
            className="btn-gold-outline"
            style={{ padding: '0.45rem 0.95rem', fontSize: '0.78rem', whiteSpace: 'nowrap' }}
          >
            <Bot size={14} /> Ask ARIA
          </button>

          {/* Onboarding / Get Started Button */}
          <button
            onClick={openOnboarding}
            className="btn-gold"
            style={{ padding: '0.45rem 1.1rem', fontSize: '0.78rem', whiteSpace: 'nowrap' }}
          >
            Get Started
          </button>
        </div>
      </div>
    </header>
  );
}
