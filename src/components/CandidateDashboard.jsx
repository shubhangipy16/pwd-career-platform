import { CapabilityMappingForm } from './CapabilityMappingForm';
import { CandidatePool } from './CandidatePool';
import { BookOpen, Layers, Target } from 'lucide-react';

export function CandidateDashboard({ isPwdMode = true, onOpenAriaChat, onOpenJobs }) {
  const [candidateName, setCandidateName] = useState(isPwdMode ? 'Aarav Sharma' : 'Priya Roy');
  const [disabilityCategory, setDisabilityCategory] = useState('Visual Impairment (Screen Reader User)');
  const [isCapabilityFormOpen, setIsCapabilityFormOpen] = useState(false);

  return (
    <section style={{ padding: '3.5rem 0', position: 'relative' }}>
      <CapabilityMappingForm
        isOpen={isCapabilityFormOpen}
        onClose={() => setIsCapabilityFormOpen(false)}
        onSaveProfile={() => {}}
      />

      <div className="container-wide">
        {/* Top Header Greeting */}
        <div style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          marginBottom: '2rem',
          flexWrap: 'wrap',
          gap: '1rem'
        }}>
          <div>
            <div className="badge-gold" style={{ marginBottom: '0.4rem' }}>
              <Sparkles size={13} /> Candidate Operating System
            </div>
            <h2 style={{ fontSize: '2.1rem', fontWeight: 800 }}>
              Good morning, <span className="text-gold">{candidateName}</span>
            </h2>
            <p className="text-muted" style={{ fontSize: '0.92rem' }}>
              {isPwdMode
                ? 'Your Accessibility Profile & AI Career Copilot ARIA are active and synced.'
                : 'Your AI Career Profile is updated with standard enterprise skill matching.'}
            </p>
          </div>

          <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap' }}>
            <button onClick={() => setIsCapabilityFormOpen(true)} className="btn-gold" style={{ fontSize: '0.85rem' }}>
              <Layers size={15} /> Map My Capabilities
            </button>
            <button onClick={onOpenAriaChat} className="btn-gold-outline" style={{ fontSize: '0.85rem' }}>
              <Sparkles size={15} /> Ask ARIA Copilot
            </button>
            <button onClick={onOpenJobs} className="btn-gold-outline" style={{ fontSize: '0.85rem' }}>
              Explore Jobs <ArrowUpRight size={16} />
            </button>
          </div>
        </div>

        {/* Dashboard Top Banner — Readiness Score & Compact KPI Cards matching attached UI */}
        <div className="dashboard-grid">
          {/* Main Readiness & Candidate Profile Card (7 Columns) */}
          <div className="gold-card" style={{
            gridColumn: 'span 7',
            padding: '2rem',
            background: 'linear-gradient(180deg, rgba(23, 21, 18, 0.95) 0%, rgba(12, 11, 9, 0.98) 100%)'
          }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '2rem', flexWrap: 'wrap' }}>
              {/* Circular Readiness SVG Meter */}
              <div className="circular-progress-container">
                <svg className="circular-progress-svg" viewBox="0 0 120 120">
                  <defs>
                    <linearGradient id="gold-gradient" x1="0%" y1="0%" x2="100%" y2="100%">
                      <stop offset="0%" stopColor="#FFF0D4" />
                      <stop offset="50%" stopColor="#D6A33A" />
                      <stop offset="100%" stopColor="#B98228" />
                    </linearGradient>
                  </defs>
                  <circle className="circular-bg" cx="60" cy="60" r="52" />
                  <circle
                    className="circular-meter"
                    cx="60"
                    cy="60"
                    r="52"
                    style={{ strokeDashoffset: isPwdMode ? 58 : 45 }}
                  />
                </svg>
                <div className="circular-text">
                  <div style={{ fontSize: '1.8rem', fontWeight: 800, color: 'var(--gold-primary)', fontFamily: 'var(--font-display)' }}>
                    82%
                  </div>
                  <div style={{ fontSize: '0.62rem', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.04em' }}>
                    Readiness
                  </div>
                </div>
              </div>

              {/* Profile Overview Stats */}
              <div style={{ flexGrow: 1 }}>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '0.75rem' }}>
                  <div>
                    <h3 style={{ fontSize: '1.35rem', fontWeight: 700 }}>
                      Data Analyst & SQL Specialist
                    </h3>
                    <div style={{ fontSize: '0.82rem', color: 'var(--text-muted)' }}>
                      Jamshedpur, Jharkhand • Hybrid / Remote
                    </div>
                  </div>
                  <span className="badge-green">
                    <CheckCircle2 size={12} /> Verification Complete
                  </span>
                </div>

                {/* Compact KPI Grid */}
                <div style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(3, 1fr)',
                  gap: '0.85rem',
                  marginTop: '1.25rem'
                }}>
                  <div className="gold-card-subtle" style={{ padding: '0.85rem' }}>
                    <div style={{ fontSize: '0.72rem', color: 'var(--text-muted)', marginBottom: '0.2rem' }}>Skill Match</div>
                    <div style={{ fontSize: '1.25rem', fontWeight: 800, color: 'var(--gold-primary)' }}>91/100</div>
                    <div style={{ fontSize: '0.68rem', color: '#4ADE80' }}>+4% this week</div>
                  </div>

                  <div className="gold-card-subtle" style={{ padding: '0.85rem' }}>
                    <div style={{ fontSize: '0.72rem', color: 'var(--text-muted)', marginBottom: '0.2rem' }}>Accessible Matches</div>
                    <div style={{ fontSize: '1.25rem', fontWeight: 800, color: '#FFF' }}>14</div>
                    <div style={{ fontSize: '0.68rem', color: 'var(--text-muted)' }}>Tier 2/3 & Remote</div>
                  </div>

                  <div className="gold-card-subtle" style={{ padding: '0.85rem' }}>
                    <div style={{ fontSize: '0.72rem', color: 'var(--text-muted)', marginBottom: '0.2rem' }}>Upcoming Interviews</div>
                    <div style={{ fontSize: '1.25rem', fontWeight: 800, color: '#C084FC' }}>3</div>
                    <div style={{ fontSize: '0.68rem', color: '#4ADE80' }}>Captions Ready</div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Career Roadmap Card (5 Columns) matching Reference UI */}
          <div className="gold-card" style={{
            gridColumn: 'span 5',
            padding: '1.75rem',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between'
          }}>
            <div>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1rem' }}>
                <h4 style={{ fontSize: '1.1rem', fontWeight: 700 }}>Career Roadmap</h4>
                <span className="badge-gold" style={{ fontSize: '0.7rem' }}>82% On Track</span>
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', fontSize: '0.84rem' }}>
                {[
                  { step: 'Career Assessment', status: 'Completed', done: true },
                  { step: 'Skill Gap Analysis', status: 'Completed', done: true },
                  { step: 'Skill Development', status: 'In Progress', active: true },
                  { step: 'Projects & Certification', status: 'Upcoming', done: false },
                  { step: 'Accessible Job Matching', status: 'Active', active: true },
                  { step: 'Interview Preparation', status: 'Upcoming', done: false },
                  { step: 'Employment', status: 'Goal', isGoal: true }
                ].map((item, idx) => (
                  <div
                    key={idx}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      padding: '0.45rem 0.75rem',
                      borderRadius: 'var(--radius-sm)',
                      background: item.active ? 'rgba(214, 163, 58, 0.1)' : 'transparent',
                      border: item.active ? '1px solid var(--border-gold)' : 'none'
                    }}
                  >
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem' }}>
                      {item.done ? (
                        <CheckCircle2 size={16} className="text-gold" />
                      ) : item.active ? (
                        <div style={{ width: '10px', height: '10px', borderRadius: '50%', background: '#D6A33A' }} />
                      ) : (
                        <div style={{ width: '10px', height: '10px', borderRadius: '50%', background: '#333' }} />
                      )}
                      <span style={{
                        color: item.done ? 'var(--text-main)' : item.active ? 'var(--gold-primary)' : 'var(--text-muted)',
                        fontWeight: item.active || item.done ? 600 : 400
                      }}>
                        {item.step}
                      </span>
                    </div>

                    <span style={{
                      fontSize: '0.72rem',
                      color: item.done ? '#4ADE80' : item.active ? 'var(--gold-primary)' : 'var(--text-muted)'
                    }}>
                      {item.status}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Section 2: PwD Accessibility Profile & Accessibility Compatibility Score */}
        {isPwdMode && (
          <div className="dashboard-grid">
            {/* Dedicated Accessibility Profile Card (7 Columns) */}
            <div className="gold-card" style={{ gridColumn: 'span 7', padding: '2rem' }}>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1.25rem' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem' }}>
                  <div style={{ width: '34px', height: '34px', borderRadius: '8px', background: 'rgba(214, 163, 58, 0.2)', color: 'var(--gold-primary)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    <Accessibility size={20} />
                  </div>
                  <div>
                    <h3 style={{ fontSize: '1.25rem', fontWeight: 700 }}>Your Accessibility Profile</h3>
                    <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>Encrypted & used strictly for workplace matching</div>
                  </div>
                </div>
                <span className="badge-gold">Verified Active</span>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '1.25rem', fontSize: '0.85rem' }}>
                <div className="gold-card-subtle" style={{ padding: '1rem' }}>
                  <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginBottom: '0.35rem' }}>Disability Category</div>
                  <div style={{ fontWeight: 700, color: 'var(--text-main)' }}>{disabilityCategory}</div>
                  <div style={{ fontSize: '0.72rem', color: 'var(--gold-primary)', marginTop: '0.35rem' }}>✓ Certification Uploaded</div>
                </div>

                <div className="gold-card-subtle" style={{ padding: '1rem' }}>
                  <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginBottom: '0.35rem' }}>Assistive Technology</div>
                  <div style={{ fontWeight: 700, color: 'var(--text-main)' }}>NVDA / JAWS Screen Reader + Speech-to-Text</div>
                  <div style={{ fontSize: '0.72rem', color: '#4ADE80', marginTop: '0.35rem' }}>100% Software Compatible</div>
                </div>

                <div className="gold-card-subtle" style={{ padding: '1rem' }}>
                  <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginBottom: '0.35rem' }}>Preferred Work Environment</div>
                  <div style={{ fontWeight: 700, color: 'var(--text-main)' }}>Hybrid (Jamshedpur Hub) or Fully Remote</div>
                  <div style={{ fontSize: '0.72rem', color: 'var(--text-muted)', marginTop: '0.35rem' }}>Ergonomic workstation needed</div>
                </div>

                <div className="gold-card-subtle" style={{ padding: '1rem' }}>
                  <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginBottom: '0.35rem' }}>Interview Accessibility</div>
                  <div style={{ fontWeight: 700, color: 'var(--text-main)' }}>Live Automated Captions + Extra Time</div>
                  <div style={{ fontSize: '0.72rem', color: '#C084FC', marginTop: '0.35rem' }}>Pre-configured in ARIA Room</div>
                </div>
              </div>
            </div>

            {/* Accessibility Compatibility Score Breakdown Card (5 Columns) */}
            <div className="gold-card" style={{ gridColumn: 'span 5', padding: '2rem' }}>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1rem' }}>
                <h3 style={{ fontSize: '1.25rem', fontWeight: 700 }}>Accessibility Match</h3>
                <div style={{ fontSize: '2rem', fontWeight: 800, color: '#4ADE80', fontFamily: 'var(--font-display)' }}>
                  94%
                </div>
              </div>

              <p className="text-muted" style={{ fontSize: '0.82rem', marginBottom: '1.25rem' }}>
                AI engine compatibility score based on your assistive technology requirements and verified employer workplace audits.
              </p>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem', marginBottom: '1.5rem', fontSize: '0.84rem' }}>
                {[
                  { title: 'Workplace Accessibility', match: '96%' },
                  { title: 'Interview Accessibility', match: '98%' },
                  { title: 'Assistive Tech Support', match: '92%' },
                  { title: 'Flexible Work Arrangement', match: '100%' },
                  { title: 'Accommodation Support', match: '95%' }
                ].map((item, i) => (
                  <div key={i} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                    <span style={{ color: 'var(--text-muted)' }}>{item.title}</span>
                    <span style={{ fontWeight: 700, color: 'var(--gold-primary)' }}>{item.match}</span>
                  </div>
                ))}
              </div>

              <div style={{ padding: '0.85rem', background: 'rgba(34, 197, 94, 0.08)', borderRadius: 'var(--radius-sm)', border: '1px solid rgba(34, 197, 94, 0.25)', fontSize: '0.78rem' }}>
                <div style={{ fontWeight: 700, color: '#4ADE80', marginBottom: '0.3rem', display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                  <ShieldCheck size={14} /> Guaranteed Accommodations Included
                </div>
                <div style={{ color: 'var(--text-muted)' }}>
                  ✓ Screen Reader Compatible • ✓ Accessible Interview • ✓ Flexible Working Hours • ✓ Remote Work License
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Section 3: Micro-Learning Module Progress Tracking UI (Dev 2 Feature) */}
        <div className="gold-card" style={{ padding: '2rem', marginBottom: '3rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1.5rem', flexWrap: 'wrap', gap: '1rem' }}>
            <div>
              <span className="badge-gold">Continuous Upskilling Feed</span>
              <h3 style={{ fontSize: '1.4rem', fontWeight: 700, marginTop: '0.35rem' }}>
                Micro-Learning Module Progress Tracking
              </h3>
            </div>
            <button onClick={() => setIsCapabilityFormOpen(true)} className="btn-gold-outline" style={{ fontSize: '0.82rem' }}>
              Update Upskilling Goals
            </button>
          </div>

          <div className="grid-4">
            {[
              { name: "SQL Database Queries & Aggregations", progress: 85, status: "8/10 Lessons", tag: "Analytics Track" },
              { name: "Screen Reader Shortcuts & WCAG AA", progress: 100, status: "12/12 Completed ✓", tag: "Accessibility Certification" },
              { name: "Python Pandas Data Wrangling", progress: 65, status: "6/9 Lessons", tag: "Data Science" },
              { name: "Accessible UI/UX Design Guidelines", progress: 90, status: "9/10 Lessons", tag: "Design Track" }
            ].map((mod, idx) => (
              <div key={idx} className="gold-card-subtle" style={{ padding: '1.25rem' }}>
                <span className="badge-purple" style={{ fontSize: '0.68rem', marginBottom: '0.5rem' }}>{mod.tag}</span>
                <h4 style={{ fontSize: '0.95rem', fontWeight: 700, marginBottom: '0.5rem', lineHeight: 1.4 }}>{mod.name}</h4>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.78rem', color: 'var(--text-muted)', marginBottom: '0.4rem' }}>
                  <span>{mod.status}</span>
                  <span style={{ fontWeight: 700, color: mod.progress === 100 ? '#4ADE80' : 'var(--gold-primary)' }}>{mod.progress}%</span>
                </div>
                <div style={{ height: '6px', background: '#222', borderRadius: '3px', overflow: 'hidden' }}>
                  <div style={{ width: `${mod.progress}%`, height: '100%', background: mod.progress === 100 ? '#4ADE80' : 'linear-gradient(90deg, #D6A33A 0%, #B98228 100%)' }} />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Section 4: Ready-To-Hire PwD Candidates Gallery */}
        <CandidatePool onRequestInterview={(c) => {}} />
      </div>
    </section>
  );
}
