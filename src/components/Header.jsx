import React from 'react';
import { Bot, Shield, User, Building2, Sparkles, Accessibility } from 'lucide-react';

export function Header({ activeTab, setActiveTab, activeMode, setActiveMode, openOnboarding, openAriaChat }) {
  return (
    <header style={{
      position: 'sticky',
      top: 0,
      zIndex: 100,
      background: 'rgba(8, 8, 8, 0.88)',
      backdropFilter: 'blur(16px)',
      borderBottom: '1px solid var(--border-gold)'
    }}>
      <div className="container-wide" style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        height: '74px'
      }}>
        {/* Brand Logo & Tagline */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '1.25rem' }}>
          <a
            href="#home"
            onClick={() => setActiveTab('home')}
            style={{ display: 'flex', alignItems: 'center', gap: '0.65rem', textDecoration: 'none' }}
          >
            <div style={{
              width: '38px',
              height: '38px',
              borderRadius: '10px',
              background: 'linear-gradient(135deg, #D6A33A 0%, #B98228 100%)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              boxShadow: '0 0 15px rgba(214, 163, 58, 0.35)',
              color: '#080808',
              fontWeight: 800,
              fontSize: '1.2rem',
              fontFamily: 'var(--font-heading)'
            }}>
              C
            </div>
            <div>
              <span style={{ fontSize: '1.25rem', fontWeight: 800, color: '#FFF', letterSpacing: '-0.02em', fontFamily: 'var(--font-heading)' }}>
                Career<span className="text-gold">OS</span>
              </span>
              <span className="badge-gold" style={{ marginLeft: '0.5rem', padding: '0.1rem 0.45rem', fontSize: '0.68rem' }}>
                PwD-First AI
              </span>
            </div>
          </a>
        </div>

        {/* Navigation Items */}
        <nav style={{ display: 'flex', alignItems: 'center', gap: '1.5rem' }}>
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
                fontSize: '0.88rem',
                color: activeTab === item.id ? 'var(--gold-primary)' : 'var(--text-muted)',
                fontWeight: activeTab === item.id ? 700 : 500,
                borderBottom: activeTab === item.id ? '2px solid var(--gold-primary)' : '2px solid transparent',
                borderRadius: 0,
                padding: '0.5rem 0.2rem'
              }}
            >
              {item.label}
            </button>
          ))}
        </nav>

        {/* Right Side Actions & Mode Switcher */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.85rem' }}>
          {/* Platform Persona Selector Toggle */}
          <div style={{
            display: 'flex',
            background: 'rgba(255, 255, 255, 0.04)',
            padding: '3px',
            borderRadius: '9999px',
            border: '1px solid var(--border-muted)'
          }}>
            <button
              onClick={() => setActiveMode('pwd')}
              title="PwD Candidate View (Accessibility Intelligence Enabled)"
              style={{
                background: activeMode === 'pwd' ? 'var(--gold-primary)' : 'transparent',
                color: activeMode === 'pwd' ? '#080808' : 'var(--text-muted)',
                border: 'none',
                padding: '4px 10px',
                borderRadius: '9999px',
                fontSize: '0.75rem',
                fontWeight: 700,
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                gap: '4px',
                transition: 'var(--transition-fast)'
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
                padding: '4px 10px',
                borderRadius: '9999px',
                fontSize: '0.75rem',
                fontWeight: 600,
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                gap: '4px',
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
                padding: '4px 10px',
                borderRadius: '9999px',
                fontSize: '0.75rem',
                fontWeight: 600,
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                gap: '4px',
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
            style={{ padding: '0.5rem 1rem', fontSize: '0.82rem' }}
          >
            <Bot size={15} /> Ask ARIA
          </button>

          {/* Onboarding / Get Started Button */}
          <button
            onClick={openOnboarding}
            className="btn-gold"
            style={{ padding: '0.5rem 1.25rem', fontSize: '0.82rem' }}
          >
            Get Started
          </button>
        </div>
      </div>
    </header>
  );
}
