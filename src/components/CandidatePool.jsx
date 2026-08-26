import React, { useState } from 'react';
import { User, CheckCircle2, ShieldCheck, Accessibility, MapPin, Sparkles, Calendar, ArrowUpRight, Filter, Search, Award, Briefcase, MessageSquare } from 'lucide-react';

export function CandidatePool({ onRequestInterview }) {
  const [selectedRole, setSelectedRole] = useState('All');
  const [selectedLocation, setSelectedLocation] = useState('All');
  const [selectedCandidate, setSelectedCandidate] = useState(null);
  const [shortlisted, setShortlisted] = useState([]);

  const candidates = [
    {
      id: 1,
      name: "Aarav Sharma",
      role: "Data Analyst & SQL Specialist",
      experience: "3 Yrs Exp",
      location: "Jamshedpur, Jharkhand",
      workMode: "Hybrid / Remote",
      disabilityCategory: "Visual Impairment",
      assistiveTech: "NVDA & JAWS Screen Reader + Voice Typing",
      interviewPref: "Live Captioned Call + Code Walkthrough",
      readinessScore: 82,
      skillMatch: 96,
      skills: ["Python", "SQL", "Excel Analytics", "Power BI", "Keyboard Shortcuts"],
      availability: "Immediate (15 Days Notice)",
      summary: "High-accuracy data analyst specializing in supply chain databases and automated reporting scripts using screen-reader optimized IDEs."
    },
    {
      id: 2,
      name: "Ananya Verma",
      role: "Full-Stack React & Node Developer",
      experience: "2 Yrs Exp",
      location: "Ranchi, Jharkhand",
      workMode: "Remote / Hybrid",
      disabilityCategory: "Hearing Impairment",
      assistiveTech: "Real-time Captioned Video & Chat Sync",
      interviewPref: "Text-assisted Video Call + Screen Share",
      readinessScore: 94,
      skillMatch: 94,
      skills: ["React", "TypeScript", "Node.js", "WCAG 2.1 AA", "PostgreSQL"],
      availability: "Available Immediately",
      summary: "Frontend engineer focused on WCAG AA accessible web apps, clean component architecture, and responsive user interfaces."
    },
    {
      id: 3,
      name: "Vikramaditya Singh",
      role: "Accessibility QA Lead & Tester",
      experience: "4 Yrs Exp",
      location: "Dhanbad, Jharkhand",
      workMode: "Remote / On-site (Accessible)",
      disabilityCategory: "Locomotor Disability",
      assistiveTech: "Wheelchair Accessible Workspace + Ergonomic Desk",
      interviewPref: "Standard Video Call",
      readinessScore: 98,
      skillMatch: 98,
      skills: ["Axe-core", "NVDA Testing", "Manual QA", "Accessibility Auditing", "Jira"],
      availability: "Available Immediately",
      summary: "Certified accessibility auditor who has audited over 40+ Indian public & enterprise web platforms for WCAG 2.1 AA compliance."
    },
    {
      id: 4,
      name: "Meera Iyer",
      role: "UI/UX Accessibility Designer",
      experience: "3 Yrs Exp",
      location: "Bengaluru / Remote",
      workMode: "Remote",
      disabilityCategory: "Neurodivergent (ADHD)",
      assistiveTech: "Flexible Work Schedule & Noise-Cancelling Environment",
      interviewPref: "Asynchronous Design Task + 1-on-1 Discussion",
      readinessScore: 90,
      skillMatch: 92,
      skills: ["Figma", "Design Systems", "High Contrast UI", "User Research", "Wireframing"],
      availability: "1 Week Notice",
      summary: "Product designer passionate about inclusive design tokens, high contrast color palettes, and clear cognitive user flows."
    },
    {
      id: 5,
      name: "Rohan Kulkarni",
      role: "Customer Operations & Success Lead",
      experience: "2 Yrs Exp",
      location: "Jamshedpur / Remote",
      workMode: "Remote",
      disabilityCategory: "Speech Impairment",
      assistiveTech: "Speech-Assisted Voice Output & Live Chat Tooling",
      interviewPref: "Chat-Integrated Interview Call",
      readinessScore: 88,
      skillMatch: 90,
      skills: ["Zendesk", "Salesforce", "Email Support", "Technical Documentation", "CRM"],
      availability: "Available Immediately",
      summary: "Customer success analyst with 99.1% resolution rating in written technical support and chat-based enterprise account management."
    },
    {
      id: 6,
      name: "Pooja Sundaram",
      role: "Financial Analyst & Accountant",
      experience: "4 Yrs Exp",
      location: "Ranchi, Jharkhand",
      workMode: "Hybrid / On-site",
      disabilityCategory: "Visual Impairment (Low Vision)",
      assistiveTech: "Screen Magnifier + Dual High-Contrast Displays",
      interviewPref: "Captioned Call + Extra Document Review Time",
      readinessScore: 92,
      skillMatch: 95,
      skills: ["Tally Prime", "Excel Macro", "Financial Auditing", "Taxation", "GST Compliance"],
      availability: "3 Weeks Notice",
      summary: "Chartered accountant assistant adept at financial forecasting, audit preparation, and corporate tax compliance."
    }
  ];

  const roles = ['All', 'Data Analyst', 'Developer', 'Accessibility QA', 'UI/UX Designer', 'Customer Operations', 'Financial Analyst'];

  const filteredCandidates = candidates.filter(c => {
    const roleMatch = selectedRole === 'All' || c.role.toLowerCase().includes(selectedRole.toLowerCase());
    const locMatch = selectedLocation === 'All' || c.location.includes(selectedLocation) || (selectedLocation === 'Remote' && c.workMode.includes('Remote'));
    return roleMatch && locMatch;
  });

  const toggleShortlist = (id) => {
    if (shortlisted.includes(id)) {
      setShortlisted(shortlisted.filter(item => item !== id));
    } else {
      setShortlisted([...shortlisted, id]);
    }
  };

  return (
    <section style={{ padding: '4rem 0', position: 'relative' }}>
      <div className="container-wide">
        {/* Header */}
        <div style={{ textAlign: 'center', maxWidth: '850px', margin: '0 auto 3rem' }}>
          <div className="badge-gold" style={{ marginBottom: '0.75rem' }}>
            <Sparkles size={14} /> Pre-Verified PwD Talent Pool
          </div>
          <h2 style={{ fontSize: '2.5rem', fontWeight: 800, marginBottom: '1rem' }}>
            Job-Ready Candidates <span className="text-gold-gradient">Available for Immediate Hiring</span>
          </h2>
          <p className="text-muted" style={{ fontSize: '1.05rem', lineHeight: 1.6 }}>
            Explore candidates across Data Analytics, Software Development, Accessibility QA, and Operations with verified assistive technology accommodations and readiness scores.
          </p>
        </div>

        {/* Filter Toolbar */}
        <div className="gold-card" style={{
          padding: '1.25rem 1.5rem',
          marginBottom: '2.5rem',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          flexWrap: 'wrap',
          gap: '1rem'
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', flexWrap: 'wrap' }}>
            <span style={{ fontSize: '0.82rem', fontWeight: 700, color: 'var(--text-muted)' }}>
              Filter Role Track:
            </span>
            {roles.map(r => (
              <button
                key={r}
                onClick={() => setSelectedRole(r)}
                className={selectedRole === r ? 'btn-gold' : 'btn-gold-outline'}
                style={{ padding: '0.35rem 0.85rem', fontSize: '0.76rem' }}
              >
                {r}
              </button>
            ))}
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <span style={{ fontSize: '0.82rem', color: 'var(--text-muted)' }}>Location Hub:</span>
            {['All', 'Jamshedpur', 'Ranchi', 'Dhanbad', 'Remote'].map(loc => (
              <button
                key={loc}
                onClick={() => setSelectedLocation(loc)}
                style={{
                  background: selectedLocation === loc ? 'var(--gold-primary)' : 'rgba(255, 255, 255, 0.05)',
                  color: selectedLocation === loc ? '#080808' : 'var(--text-muted)',
                  border: 'none',
                  padding: '3px 9px',
                  borderRadius: '9999px',
                  fontSize: '0.72rem',
                  fontWeight: 600,
                  cursor: 'pointer'
                }}
              >
                {loc}
              </button>
            ))}
          </div>
        </div>

        {/* Candidate Grid */}
        <div className="grid-3">
          {filteredCandidates.map(c => {
            const isSaved = shortlisted.includes(c.id);
            return (
              <div key={c.id} className="gold-card" style={{ padding: '1.75rem', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
                <div>
                  {/* Top Badges */}
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1rem' }}>
                    <span className="badge-green">
                      <ShieldCheck size={13} /> {c.availability}
                    </span>
                    <span className="badge-gold">
                      {c.skillMatch}% Skill Fit
                    </span>
                  </div>

                  {/* Candidate Name & Title */}
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1rem' }}>
                    <div style={{
                      width: '46px',
                      height: '46px',
                      borderRadius: '12px',
                      background: 'linear-gradient(135deg, #D6A33A 0%, #B98228 100%)',
                      color: '#080808',
                      fontWeight: 800,
                      fontSize: '1.2rem',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      boxShadow: '0 4px 15px rgba(214, 163, 58, 0.3)'
                    }}>
                      {c.name.split(' ').map(n => n[0]).join('')}
                    </div>

                    <div>
                      <h3 style={{ fontSize: '1.25rem', fontWeight: 800 }}>{c.name}</h3>
                      <div style={{ fontSize: '0.85rem', color: 'var(--gold-primary)', fontWeight: 600 }}>{c.role}</div>
                      <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>{c.experience} • {c.location}</div>
                    </div>
                  </div>

                  <p className="text-muted" style={{ fontSize: '0.84rem', marginBottom: '1.25rem', lineHeight: 1.5 }}>
                    {c.summary}
                  </p>

                  {/* Disability & Assistive Tech Box */}
                  <div style={{
                    padding: '0.85rem',
                    background: 'var(--bg-card-inner)',
                    borderRadius: 'var(--radius-sm)',
                    border: '1px solid var(--border-gold)',
                    marginBottom: '1.25rem',
                    fontSize: '0.78rem'
                  }}>
                    <div style={{ color: 'var(--gold-primary)', fontWeight: 700, marginBottom: '0.35rem', display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
                      <Accessibility size={14} /> {c.disabilityCategory}
                    </div>
                    <div style={{ color: 'var(--text-main)', fontWeight: 600, marginBottom: '0.25rem' }}>
                      Assistive Tech: <span style={{ color: 'var(--text-muted)', fontWeight: 400 }}>{c.assistiveTech}</span>
                    </div>
                    <div style={{ color: 'var(--text-main)', fontWeight: 600 }}>
                      Interview Mode: <span style={{ color: '#4ADE80', fontWeight: 400 }}>{c.interviewPref}</span>
                    </div>
                  </div>

                  {/* Skill Chips */}
                  <div style={{ display: 'flex', gap: '0.35rem', flexWrap: 'wrap', marginBottom: '1.25rem' }}>
                    {c.skills.map((sk, skIdx) => (
                      <span key={skIdx} className="gold-card-subtle" style={{ padding: '0.2rem 0.55rem', fontSize: '0.72rem' }}>
                        {sk}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Card Actions */}
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', paddingTop: '1rem', borderTop: '1px solid var(--border-muted)' }}>
                  <button
                    onClick={() => setSelectedCandidate(c)}
                    className="btn-gold-outline"
                    style={{ flexGrow: 1, fontSize: '0.78rem', padding: '0.5rem 0.75rem' }}
                  >
                    View Capability Profile
                  </button>

                  <button
                    onClick={() => { toggleShortlist(c.id); onRequestInterview && onRequestInterview(c); }}
                    className={isSaved ? 'btn-gold-outline' : 'btn-gold'}
                    style={{ fontSize: '0.78rem', padding: '0.5rem 0.9rem' }}
                  >
                    {isSaved ? 'Shortlisted ✓' : 'Interview Request'}
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Candidate Capability Modal */}
      {selectedCandidate && (
        <div style={{
          position: 'fixed',
          inset: 0,
          zIndex: 2000,
          background: 'rgba(0,0,0,0.85)',
          backdropFilter: 'blur(8px)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          padding: '1.5rem'
        }}>
          <div className="gold-card" style={{ maxWidth: '680px', width: '100%', padding: '2rem' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '1.25rem' }}>
              <div>
                <span className="badge-gold" style={{ marginBottom: '0.35rem' }}>Verified Capability Profile</span>
                <h3 style={{ fontSize: '1.6rem', fontWeight: 800 }}>{selectedCandidate.name}</h3>
                <div style={{ color: 'var(--gold-primary)', fontWeight: 600 }}>{selectedCandidate.role} • {selectedCandidate.location}</div>
              </div>
              <button onClick={() => setSelectedCandidate(null)} className="btn-ghost" style={{ padding: '4px' }}>✕</button>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '1rem', marginBottom: '1.5rem', fontSize: '0.84rem' }}>
              <div className="gold-card-subtle" style={{ padding: '0.85rem' }}>
                <div style={{ color: 'var(--text-muted)', fontSize: '0.75rem' }}>Readiness Score</div>
                <div style={{ fontSize: '1.4rem', fontWeight: 800, color: 'var(--gold-primary)' }}>{selectedCandidate.readinessScore}%</div>
              </div>

              <div className="gold-card-subtle" style={{ padding: '0.85rem' }}>
                <div style={{ color: 'var(--text-muted)', fontSize: '0.75rem' }}>Skill Fit</div>
                <div style={{ fontSize: '1.4rem', fontWeight: 800, color: '#4ADE80' }}>{selectedCandidate.skillMatch}%</div>
              </div>
            </div>

            <div style={{ padding: '1rem', background: 'var(--bg-card-inner)', borderRadius: 'var(--radius-sm)', marginBottom: '1.5rem', fontSize: '0.84rem' }}>
              <h4 style={{ color: 'var(--gold-primary)', fontWeight: 700, marginBottom: '0.5rem' }}>Assistive Technology & Accommodation Specification:</h4>
              <p style={{ color: 'var(--text-main)', marginBottom: '0.5rem' }}>• <strong>Assistive Software:</strong> {selectedCandidate.assistiveTech}</p>
              <p style={{ color: 'var(--text-main)', marginBottom: '0.5rem' }}>• <strong>Interview Format:</strong> {selectedCandidate.interviewPref}</p>
              <p style={{ color: 'var(--text-main)' }}>• <strong>Work Environment:</strong> {selectedCandidate.workMode}</p>
            </div>

            <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '0.75rem' }}>
              <button onClick={() => setSelectedCandidate(null)} className="btn-ghost">Close</button>
              <button
                onClick={() => { toggleShortlist(selectedCandidate.id); setSelectedCandidate(null); }}
                className="btn-gold"
              >
                Send Interview Invitation
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
