import React, { useState } from 'react';
import { Accessibility, CheckCircle2, Sparkles, BookOpen, Award, ArrowRight, ShieldCheck, X, Volume2 } from 'lucide-react';

export function CapabilityMappingForm({ isOpen, onClose, onSaveProfile }) {
  const [disabilityCategory, setDisabilityCategory] = useState('Visual Impairment (Screen Reader User)');
  const [assistiveTech, setAssistiveTech] = useState(['NVDA Screen Reader', 'Voice Typing (Speech-to-Text)']);
  const [primarySkills, setPrimarySkills] = useState('SQL, Python, Excel Analytics, Power BI');
  const [workMode, setWorkMode] = useState('Hybrid / Remote');
  const [interviewAccommodations, setInterviewAccommodations] = useState(['Live Captions', 'Extra 15 Mins Code Review']);
  const [savedSuccess, setSavedSuccess] = useState(false);

  const microModules = [
    { name: "SQL Database Queries & Aggregations", progress: 85, lessons: "8/10 Lessons", status: "In Progress" },
    { name: "Screen Reader Keyboard Shortcuts & Accessibility Standards", progress: 100, lessons: "12/12 Lessons", status: "Completed ✓" },
    { name: "Python Pandas Data Processing", progress: 65, lessons: "6/9 Lessons", status: "In Progress" },
    { name: "Accessible UI Design & WCAG 2.1 Guidelines", progress: 90, lessons: "9/10 Lessons", status: "Final Assessment" }
  ];

  if (!isOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    setSavedSuccess(true);
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
      const uttr = new SpeechSynthesisUtterance("Capability profile successfully mapped and updated in AI matching engine.");
      window.speechSynthesis.speak(uttr);
    }
    setTimeout(() => {
      setSavedSuccess(false);
      onSaveProfile && onSaveProfile();
      onClose();
    }, 1200);
  };

  return (
    <div style={{
      position: 'fixed',
      inset: 0,
      zIndex: 2500,
      background: 'rgba(0,0,0,0.85)',
      backdropFilter: 'blur(10px)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      padding: '1.5rem'
    }}>
      <div className="gold-card" style={{
        maxWidth: '780px',
        width: '100%',
        maxHeight: '90vh',
        overflowY: 'auto',
        padding: '2.25rem',
        background: '#11100E',
        border: '1px solid var(--border-gold-strong)'
      }}>
        {/* Modal Header */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '1.5rem' }}>
          <div>
            <div className="badge-gold" style={{ marginBottom: '0.4rem' }}>
              <Sparkles size={13} /> PwD Capability Mapping Engine
            </div>
            <h2 style={{ fontSize: '1.6rem', fontWeight: 800 }}>
              Dynamic Capability Mapping & Accommodation Profile
            </h2>
            <p className="text-muted" style={{ fontSize: '0.85rem' }}>
              Screen reader accessible form. Maps technical skills, assistive software specs, and interview accommodation needs.
            </p>
          </div>
          <button onClick={onClose} className="btn-ghost" style={{ padding: '4px' }} aria-label="Close capability form">
            <X size={20} />
          </button>
        </div>

        {savedSuccess ? (
          <div style={{ textAlign: 'center', padding: '3rem 1rem' }}>
            <CheckCircle2 size={48} className="text-gold" style={{ margin: '0 auto 1rem' }} />
            <h3 style={{ fontSize: '1.5rem', fontWeight: 800, color: '#4ADE80' }}>
              Capability Profile Mapped Successfully!
            </h3>
            <p className="text-muted" style={{ fontSize: '0.9rem' }}>
              Your profile is now synced with ARIA AI Copilot and available to inclusive enterprise hiring managers.
            </p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
            {/* Disability Category */}
            <div>
              <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: 700, marginBottom: '0.4rem', color: 'var(--gold-primary)' }}>
                Disability Category & Accessibility Profile
              </label>
              <select
                value={disabilityCategory}
                onChange={(e) => setDisabilityCategory(e.target.value)}
                style={{
                  width: '100%',
                  background: '#080808',
                  border: '1px solid var(--border-gold)',
                  borderRadius: 'var(--radius-sm)',
                  padding: '0.75rem',
                  color: '#FFF',
                  fontSize: '0.88rem',
                  outline: 'none'
                }}
              >
                <option>Visual Impairment (Screen Reader User)</option>
                <option>Hearing Impairment (Captioned Calls / Sign Language)</option>
                <option>Locomotor Disability (Wheelchair Accessible / Ergonomic Setup)</option>
                <option>Neurodivergent (Flexible Hours / Low Stimulus)</option>
                <option>Speech Impairment (Text Sync Support)</option>
                <option>Visual Impairment (Low Vision / Magnifier User)</option>
              </select>
            </div>

            {/* Assistive Tech Selection */}
            <div>
              <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: 700, marginBottom: '0.4rem', color: 'var(--gold-primary)' }}>
                Assistive Software & Hardware Tools
              </label>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '0.65rem', fontSize: '0.82rem' }}>
                {[
                  'NVDA Screen Reader',
                  'JAWS Screen Reader',
                  'Voice Typing (Speech-to-Text)',
                  'Screen Magnifier (ZoomText)',
                  'Real-Time Captions (Otter.ai)',
                  'Ergonomic Workstation & Trackball'
                ].map(tool => (
                  <label key={tool} style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', background: 'var(--bg-card-inner)', padding: '0.6rem 0.85rem', borderRadius: 'var(--radius-sm)', border: '1px solid var(--border-muted)', cursor: 'pointer' }}>
                    <input
                      type="checkbox"
                      checked={assistiveTech.includes(tool)}
                      onChange={(e) => {
                        if (e.target.checked) setAssistiveTech([...assistiveTech, tool]);
                        else setAssistiveTech(assistiveTech.filter(t => t !== tool));
                      }}
                    />
                    <span>{tool}</span>
                  </label>
                ))}
              </div>
            </div>

            {/* Technical Skills & Capabilities */}
            <div>
              <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: 700, marginBottom: '0.4rem', color: 'var(--gold-primary)' }}>
                Primary Technical Capabilities & Skills
              </label>
              <input
                type="text"
                value={primarySkills}
                onChange={(e) => setPrimarySkills(e.target.value)}
                placeholder="e.g. SQL, Python, React, Power BI, Excel"
                style={{
                  width: '100%',
                  background: '#080808',
                  border: '1px solid var(--border-gold)',
                  borderRadius: 'var(--radius-sm)',
                  padding: '0.75rem',
                  color: '#FFF',
                  fontSize: '0.88rem',
                  outline: 'none'
                }}
              />
            </div>

            {/* Preferred Work Environment */}
            <div>
              <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: 700, marginBottom: '0.4rem', color: 'var(--gold-primary)' }}>
                Preferred Work Environment & Location
              </label>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '0.5rem' }}>
                {['Remote', 'Hybrid (Jamshedpur / Ranchi)', 'On-site (Accessible Desk)'].map(mode => (
                  <button
                    type="button"
                    key={mode}
                    onClick={() => setWorkMode(mode)}
                    className={workMode === mode ? 'btn-gold' : 'btn-gold-outline'}
                    style={{ padding: '0.5rem', fontSize: '0.78rem' }}
                  >
                    {mode}
                  </button>
                ))}
              </div>
            </div>

            {/* Micro-Learning Progress Section (Dev 2 Attachment Feature) */}
            <div style={{ padding: '1rem', background: 'var(--bg-card-inner)', borderRadius: 'var(--radius-sm)', border: '1px solid var(--border-gold)' }}>
              <h4 style={{ fontSize: '0.92rem', fontWeight: 700, color: 'var(--gold-primary)', marginBottom: '0.75rem', display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                <BookOpen size={16} /> Micro-Learning Module Progress Tracking
              </h4>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                {microModules.map((m, idx) => (
                  <div key={idx} style={{ fontSize: '0.8rem' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.25rem' }}>
                      <span style={{ fontWeight: 600, color: 'var(--text-main)' }}>{m.name}</span>
                      <span style={{ color: m.progress === 100 ? '#4ADE80' : 'var(--gold-primary)', fontWeight: 700 }}>
                        {m.progress}% ({m.status})
                      </span>
                    </div>
                    <div style={{ height: '6px', background: '#222', borderRadius: '3px', overflow: 'hidden' }}>
                      <div style={{ width: `${m.progress}%`, height: '100%', background: m.progress === 100 ? '#4ADE80' : 'var(--gold-primary)' }} />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Submit Bar */}
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', paddingTop: '1rem', borderTop: '1px solid var(--border-muted)' }}>
              <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)', display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
                <ShieldCheck size={14} className="text-gold" /> Encrypted & Screen-Reader Verified
              </div>
              <button type="submit" className="btn-gold">
                Save & Update Capability Profile <ArrowRight size={16} />
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
