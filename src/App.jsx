import React, { useState } from 'react';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { OnboardingModal } from './components/OnboardingModal';
import { CandidateDashboard } from './components/CandidateDashboard';
import { AriaChatAgent } from './components/AriaChatAgent';
import { JobMarketplace } from './components/JobMarketplace';
import { EmployerPortal } from './components/EmployerPortal';
import { Tier2Tier3Strategy } from './components/Tier2Tier3Strategy';
import { ImpactDashboard } from './components/ImpactDashboard';
import { WhyPwdSection } from './components/WhyPwdSection';
import { FinalCTA } from './components/FinalCTA';
import { Footer } from './components/Footer';
import { AccessibilityToolbar } from './components/AccessibilityToolbar';

export default function App() {
  const [activeTab, setActiveTab] = useState('home');
  const [activeMode, setActiveMode] = useState('pwd'); // 'pwd', 'non-pwd', 'employer'
  const [isOnboardingOpen, setIsOnboardingOpen] = useState(false);
  const [isAriaChatOpen, setIsAriaChatOpen] = useState(false);

  const handleOnboardingSelect = (mode) => {
    setActiveMode(mode);
    if (mode === 'pwd' || mode === 'non-pwd') {
      setActiveTab('candidates');
    } else {
      setActiveTab('employers');
    }
  };

  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column', background: 'var(--bg-dark)' }}>
      {/* WCAG Accessibility Toolbar (Floating Bottom Left) */}
      <AccessibilityToolbar />

      {/* Header Navigation */}
      <Header
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        activeMode={activeMode}
        setActiveMode={setActiveMode}
        openOnboarding={() => setIsOnboardingOpen(true)}
        openAriaChat={() => setIsAriaChatOpen(true)}
      />

      {/* Main Content Area */}
      <main style={{ flexGrow: 1 }}>
        {/* Onboarding Modal */}
        <OnboardingModal
          isOpen={isOnboardingOpen}
          onClose={() => setIsOnboardingOpen(false)}
          onSelectOption={handleOnboardingSelect}
        />

        {/* ARIA Interactive AI Drawer / Modal */}
        {isAriaChatOpen && (
          <AriaChatAgent
            isModal={true}
            onClose={() => setIsAriaChatOpen(false)}
          />
        )}

        {/* Tab / Page Views */}
        {activeTab === 'home' && (
          <>
            <HeroSection
              onStartJourney={() => setIsOnboardingOpen(true)}
              onHireTalent={() => setActiveTab('employers')}
              onOpenAria={() => setIsAriaChatOpen(true)}
            />

            <WhyPwdSection onStartJourney={() => setIsOnboardingOpen(true)} />

            {/* Live Interactive Candidate Dashboard Showcase */}
            <div style={{ background: 'rgba(17, 16, 14, 0.5)', borderTop: '1px solid var(--border-gold)', borderBottom: '1px solid var(--border-gold)' }}>
              <div className="container-wide" style={{ paddingTop: '2rem', textAlign: 'center' }}>
                <span className="badge-gold">Live Dashboard Intelligence Preview</span>
              </div>
              <CandidateDashboard
                isPwdMode={activeMode === 'pwd'}
                onOpenAriaChat={() => setIsAriaChatOpen(true)}
                onOpenJobs={() => setActiveTab('opportunities')}
              />
            </div>

            {/* Signature Feature: ARIA AI Mentor */}
            <AriaChatAgent isModal={false} />

            {/* Accessible Job Marketplace */}
            <JobMarketplace onApplyJob={() => {}} />

            {/* Employer Inclusion Framework & Business Case */}
            <EmployerPortal onContactEmployer={() => setIsOnboardingOpen(true)} />

            {/* Tier 2/3 Strategy & Pipeline */}
            <Tier2Tier3Strategy />

            {/* Impact Dashboard */}
            <ImpactDashboard />

            {/* Final CTA */}
            <FinalCTA
              onStartJourney={() => setIsOnboardingOpen(true)}
              onPartner={() => setActiveTab('employers')}
            />
          </>
        )}

        {activeTab === 'candidates' && (
          <CandidateDashboard
            isPwdMode={activeMode === 'pwd'}
            onOpenAriaChat={() => setIsAriaChatOpen(true)}
            onOpenJobs={() => setActiveTab('opportunities')}
          />
        )}

        {activeTab === 'employers' && (
          <EmployerPortal onContactEmployer={() => setIsOnboardingOpen(true)} />
        )}

        {activeTab === 'opportunities' && (
          <JobMarketplace onApplyJob={() => {}} />
        )}

        {activeTab === 'roadmap' && (
          <Tier2Tier3Strategy />
        )}

        {activeTab === 'impact' && (
          <ImpactDashboard />
        )}

        {activeTab === 'help' && (
          <div className="container-wide" style={{ padding: '5rem 0', textAlign: 'center' }}>
            <h2 style={{ fontSize: '2rem', fontWeight: 800, marginBottom: '1rem' }}>
              How Can We Assist You?
            </h2>
            <p className="text-muted" style={{ maxWidth: '600px', margin: '0 auto 2rem' }}>
              Our accessibility support team is available via screen reader voice chat, captioned video, or text.
            </p>
            <button onClick={() => setIsAriaChatOpen(true)} className="btn-gold">
              Launch ARIA Accessibility Help Assistant
            </button>
          </div>
        )}
      </main>

      {/* Footer */}
      <Footer setActiveTab={setActiveTab} />
    </div>
  );
}
