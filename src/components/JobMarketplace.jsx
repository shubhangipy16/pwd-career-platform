import React, { useState } from 'react';
import { Search, MapPin, Briefcase, DollarSign, CheckCircle2, ShieldCheck, Filter, ArrowUpRight, Sparkles, Accessibility, X, Check } from 'lucide-react';

export function JobMarketplace({ onApplyJob }) {
  const [selectedLocation, setSelectedLocation] = useState('All');
  const [selectedSkill, setSelectedSkill] = useState('All');
  const [selectedJob, setSelectedJob] = useState(null);
  const [appliedJobs, setAppliedJobs] = useState([]);

  const jobData = [
    {
      id: 1,
      title: "Data Analyst",
      company: "Tata Steel Digital Hub",
      location: "Jamshedpur, Jharkhand",
      type: "Hybrid",
      salary: "₹5.5 – 7.5 LPA",
      experience: "1 – 3 Yrs",
      aiMatch: "94%",
      accessibilityMatch: "96%",
      skills: ["Python", "SQL", "Excel", "Power BI"],
      accessibilityBadges: [
        "Screen Reader Compatible",
        "Accessible Interview",
        "Flexible Working Hours",
        "Workplace Accommodation"
      ],
      description: "Analyze enterprise supply chain metrics and digital transformation datasets with full NVDA/JAWS screen reader support."
    },
    {
      id: 2,
      title: "Junior Software Developer",
      company: "Wipro Digital Solutions",
      location: "Ranchi, Jharkhand",
      type: "Remote",
      salary: "₹6.0 – 8.5 LPA",
      experience: "0 – 2 Yrs",
      aiMatch: "92%",
      accessibilityMatch: "98%",
      skills: ["JavaScript", "React", "Node.js", "Accessibility Standards"],
      accessibilityBadges: [
        "100% Remote Option",
        "Voice-to-Text Software",
        "Captioned Video Interviews",
        "Ergonomic Tech Allowance"
      ],
      description: "Build accessible Web applications for Indian public sector digital services."
    },
    {
      id: 3,
      title: "SQL & Analytics Specialist",
      company: "Coal India Technology Labs",
      location: "Dhanbad, Jharkhand",
      type: "On-site (Accessible Office)",
      salary: "₹7.0 – 9.5 LPA",
      experience: "2 – 4 Yrs",
      aiMatch: "89%",
      accessibilityMatch: "94%",
      skills: ["SQL", "PostgreSQL", "Data Warehousing", "Tableau"],
      accessibilityBadges: [
        "Wheelchair Ramp & Elevator",
        "Extra Interview Time",
        "Accessible Restrooms",
        "Ergonomic Dual Monitors"
      ],
      description: "Query mining operations databases and generate reporting models."
    },
    {
      id: 4,
      title: "Accessibility Tester & QA Analyst",
      company: "Infosys Inclusive Tech",
      location: "Bengaluru / Remote",
      type: "Remote",
      salary: "₹8.0 – 12.0 LPA",
      experience: "1 – 4 Yrs",
      aiMatch: "97%",
      accessibilityMatch: "99%",
      skills: ["WCAG 2.1", "Screen Readers", "Manual QA", "Accessibility Auditing"],
      accessibilityBadges: [
        "PwD Preference Hire",
        "Full Screen Reader Suite",
        "Flexible Hours",
        "Sign Interpreter On-Demand"
      ],
      description: "Test digital products for WCAG 2.1 compliance and screen reader usability."
    },
    {
      id: 5,
      title: "UI/UX Accessibility Designer",
      company: "Jamshedpur SmartCity Innovations",
      location: "Jamshedpur, Jharkhand",
      type: "Hybrid",
      salary: "₹6.5 – 9.0 LPA",
      experience: "2 – 5 Yrs",
      aiMatch: "91%",
      accessibilityMatch: "95%",
      skills: ["Figma", "Design Systems", "High Contrast UI", "User Research"],
      accessibilityBadges: [
        "Assistive Tech Support",
        "Flexible Commute Allowance",
        "Accessible Office",
        "Dedicated Mentor"
      ],
      description: "Design inclusive civic technology mobile interfaces for Tier 2/3 city citizens."
    }
  ];

  const filteredJobs = jobData.filter(job => {
    const locMatch = selectedLocation === 'All' || job.location.includes(selectedLocation) || (selectedLocation === 'Remote' && job.type === 'Remote');
    return locMatch;
  });

  const handleApply = (jobId) => {
    if (!appliedJobs.includes(jobId)) {
      setAppliedJobs([...appliedJobs, jobId]);
    }
  };

  return (
    <section id="opportunities" style={{ padding: '4rem 0', position: 'relative' }}>
      <div className="container-wide">
        {/* Header */}
        <div style={{ textAlign: 'center', maxWidth: '850px', margin: '0 auto 3rem' }}>
          <div className="badge-gold" style={{ marginBottom: '0.75rem' }}>
            <Sparkles size={14} /> PwD Accessible Job Marketplace
          </div>
          <h2 style={{ fontSize: '2.5rem', fontWeight: 800, marginBottom: '1rem' }}>
            Inclusive Opportunities <span className="text-gold-gradient">Designed for Ability</span>
          </h2>
          <p className="text-muted" style={{ fontSize: '1.05rem', lineHeight: 1.6 }}>
            Every position is pre-audited for screen reader compatibility, interview accommodations, and workplace readiness, connecting talent across Jamshedpur, Ranchi, Dhanbad, and Remote India.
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
            <span style={{ fontSize: '0.85rem', fontWeight: 700, color: 'var(--text-muted)', display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
              <Filter size={15} /> Location Hub:
            </span>
            {['All', 'Jamshedpur', 'Ranchi', 'Dhanbad', 'Remote'].map((loc) => (
              <button
                key={loc}
                onClick={() => setSelectedLocation(loc)}
                className={selectedLocation === loc ? 'btn-gold' : 'btn-gold-outline'}
                style={{ padding: '0.35rem 0.9rem', fontSize: '0.78rem' }}
              >
                {loc}
              </button>
            ))}
          </div>

          <div style={{ fontSize: '0.82rem', color: 'var(--text-muted)' }}>
            Showing <span style={{ color: 'var(--gold-primary)', fontWeight: 700 }}>{filteredJobs.length}</span> audited positions
          </div>
        </div>

        {/* Job Grid */}
        <div className="grid-2">
          {filteredJobs.map((job) => {
            const isApplied = appliedJobs.includes(job.id);
            return (
              <div key={job.id} className="gold-card" style={{ padding: '1.75rem', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
                <div>
                  {/* Top Tags */}
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1rem', flexWrap: 'wrap', gap: '0.5rem' }}>
                    <div style={{ display: 'flex', gap: '0.5rem' }}>
                      <span className="badge-gold">
                        {job.aiMatch} Career Match
                      </span>
                      <span className="badge-green">
                        <ShieldCheck size={13} /> {job.accessibilityMatch} Accessibility Match
                      </span>
                    </div>
                    <span className="badge-purple" style={{ fontSize: '0.75rem' }}>{job.type}</span>
                  </div>

                  {/* Title & Company */}
                  <h3 style={{ fontSize: '1.4rem', fontWeight: 800, marginBottom: '0.35rem' }}>{job.title}</h3>
                  <div style={{ fontSize: '0.9rem', color: 'var(--gold-primary)', fontWeight: 600, marginBottom: '1rem' }}>
                    {job.company}
                  </div>

                  {/* Details pill row */}
                  <div style={{ display: 'flex', gap: '1.25rem', fontSize: '0.82rem', color: 'var(--text-muted)', marginBottom: '1.25rem', flexWrap: 'wrap' }}>
                    <span style={{ display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
                      <MapPin size={14} className="text-gold" /> {job.location}
                    </span>
                    <span style={{ display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
                      <DollarSign size={14} className="text-gold" /> {job.salary}
                    </span>
                    <span style={{ display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
                      <Briefcase size={14} className="text-gold" /> {job.experience}
                    </span>
                  </div>

                  <p className="text-muted" style={{ fontSize: '0.86rem', marginBottom: '1.25rem', lineHeight: 1.5 }}>
                    {job.description}
                  </p>

                  {/* Skills tags */}
                  <div style={{ display: 'flex', gap: '0.4rem', flexWrap: 'wrap', marginBottom: '1.25rem' }}>
                    {job.skills.map((skill, sIdx) => (
                      <span key={sIdx} className="gold-card-subtle" style={{ padding: '0.2rem 0.6rem', fontSize: '0.75rem' }}>
                        {skill}
                      </span>
                    ))}
                  </div>

                  {/* Accessibility Badges list */}
                  <div style={{
                    padding: '0.85rem',
                    background: 'var(--bg-card-inner)',
                    borderRadius: 'var(--radius-sm)',
                    border: '1px solid var(--border-muted)',
                    marginBottom: '1.5rem',
                    fontSize: '0.78rem'
                  }}>
                    <div style={{ fontWeight: '700', color: 'var(--gold-primary)', marginBottom: '0.4rem', display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                      <Accessibility size={14} /> Verified Accessibility Features:
                    </div>
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '0.35rem', color: 'var(--text-muted)' }}>
                      {job.accessibilityBadges.map((badge, bIdx) => (
                        <div key={bIdx} style={{ display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
                          <CheckCircle2 size={12} className="text-gold" /> {badge}
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Footer Action */}
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', paddingTop: '1rem', borderTop: '1px solid var(--border-muted)' }}>
                  <button
                    onClick={() => setSelectedJob(job)}
                    className="btn-gold-outline"
                    style={{ fontSize: '0.82rem', padding: '0.5rem 1.1rem' }}
                  >
                    View Details
                  </button>

                  <button
                    onClick={() => handleApply(job.id)}
                    className={isApplied ? 'btn-gold-outline' : 'btn-gold'}
                    style={{ fontSize: '0.82rem', padding: '0.5rem 1.3rem' }}
                  >
                    {isApplied ? (
                      <span style={{ color: '#4ADE80', display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
                        <Check size={15} /> Application Sent
                      </span>
                    ) : (
                      <>Apply with Accessibility Profile <ArrowUpRight size={15} /></>
                    )}
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Opportunity Details Modal */}
      {selectedJob && (
        <div style={{
          position: 'fixed',
          inset: 0,
          zIndex: 2000,
          background: 'rgba(0, 0, 0, 0.85)',
          backdropFilter: 'blur(8px)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          padding: '1.5rem'
        }}>
          <div className="gold-card" style={{ maxWidth: '650px', width: '100%', padding: '2rem' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '1rem' }}>
              <div>
                <span className="badge-gold" style={{ marginBottom: '0.4rem' }}>
                  {selectedJob.accessibilityMatch} Accessibility Compatibility
                </span>
                <h3 style={{ fontSize: '1.6rem', fontWeight: 800 }}>{selectedJob.title}</h3>
                <div style={{ color: 'var(--gold-primary)', fontWeight: 600 }}>{selectedJob.company}</div>
              </div>
              <button onClick={() => setSelectedJob(null)} className="btn-ghost" style={{ padding: '4px' }}>
                <X size={20} />
              </button>
            </div>

            <p className="text-muted" style={{ fontSize: '0.9rem', marginBottom: '1.5rem', lineHeight: 1.6 }}>
              {selectedJob.description}
            </p>

            <div style={{ padding: '1rem', background: 'var(--bg-card-inner)', borderRadius: 'var(--radius-sm)', marginBottom: '1.5rem' }}>
              <h4 style={{ fontSize: '0.92rem', fontWeight: 700, marginBottom: '0.5rem', color: 'var(--gold-primary)' }}>
                Guaranteed Accommodations Provided by Employer:
              </h4>
              <ul style={{ paddingLeft: '1.25rem', fontSize: '0.84rem', color: 'var(--text-muted)', lineHeight: 1.8 }}>
                {selectedJob.accessibilityBadges.map((badge, idx) => (
                  <li key={idx}>{badge}</li>
                ))}
              </ul>
            </div>

            <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '0.75rem' }}>
              <button onClick={() => setSelectedJob(null)} className="btn-ghost">Close</button>
              <button
                onClick={() => { handleApply(selectedJob.id); setSelectedJob(null); }}
                className="btn-gold"
              >
                Confirm & Submit Profile
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
