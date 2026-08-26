import React, { useState, useEffect, useRef } from 'react';
import { Bot, Send, Sparkles, Volume2, CheckCircle2, ShieldCheck, ArrowRight, User, X, RefreshCw } from 'lucide-react';

export function AriaChatAgent({ isModal = false, onClose }) {
  const [messages, setMessages] = useState([
    {
      sender: 'aria',
      text: `Hello Aarav! I am **ARIA**, your AI Career Copilot. I've analyzed your profile and accessibility requirements (Visual Impairment / NVDA Screen Reader user in Jamshedpur).

How can I help accelerate your career journey today?`,
      timestamp: '10:42 AM'
    }
  ]);
  const [inputValue, setInputValue] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const chatEndRef = useRef(null);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isTyping]);

  const quickPrompts = [
    "Can I become a data analyst?",
    "Find Accessible Jobs",
    "Build My Roadmap",
    "Improve My Resume",
    "Prepare For Interview",
    "Check Accessibility",
    "Find Skill Gaps"
  ];

  const handleSend = (textToSend) => {
    const query = textToSend || inputValue;
    if (!query.trim()) return;

    // Add user message
    const userMsg = {
      sender: 'user',
      text: query,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    setMessages((prev) => [...prev, userMsg]);
    if (!textToSend) setInputValue('');
    setIsTyping(true);

    // AI Intelligence logic
    setTimeout(() => {
      let replyText = "";
      const lower = query.toLowerCase();

      if (lower.includes("data analyst")) {
        replyText = `Based on your current background in Excel and logical reasoning:

1. **Career Compatibility**: **94% Match**. Data Analysis is highly accessible with screen readers when using Python, SQL, and structured datasets.
2. **Recommended Action Plan**:
   - Master **SQL Queries** (Joins, Aggregations)
   - Complete 2 Portfolio Projects using accessible Jupyter Notebooks
   - Learn **Power BI** with High-Contrast dashboard design
3. **Target Salary**: ₹5.5L – ₹7.5LPA with hybrid/remote flexibility in Jamshedpur or Bengaluru.`;
      } else if (lower.includes("jobs") || lower.includes("accessible jobs")) {
        replyText = `I found **14 active accessible job matches** tailored to your NVDA Screen Reader profile:

- **Data Analyst** at *Tata Consultancy Services (Jamshedpur)* — 96% Accessibility Match (Screen Reader Verified, Hybrid)
- **Junior Business Analyst** at *Wipro Remote* — 94% Match (100% Remote, Voice-to-Text Support)
- **SQL Developer** at *Steel City Tech (Ranchi)* — 91% Match (Ergonomic Workstation provided)`;
      } else if (lower.includes("roadmap") || lower.includes("build my roadmap")) {
        replyText = `Here is your customized **4-Week Job Readiness Roadmap**:

- **Week 1 (Current)**: SQL Advanced Filtering & Database Normalization
- **Week 2**: Python Pandas & Data Wrangling (Screen-reader friendly keyboard shortcuts)
- **Week 3**: Accessible Data Visualization Portfolio Build
- **Week 4**: Mock Interview prep in ARIA Captioned Interview Suite`;
      } else if (lower.includes("resume")) {
        replyText = `I scanned your resume against 120+ inclusive enterprise hiring filters:

- **Score**: 88/100
- **Suggestion**: Highlight your Screen Reader keyboard navigation speed and your recent certification in SQL Database Management. Would you like me to rewrite your summary section?`;
      } else if (lower.includes("interview") || lower.includes("prepare")) {
        replyText = `Let's prepare for your upcoming Tata Consultancy interview!

**Key Focus Areas**:
1. SQL Window functions & GROUP BY queries
2. Explaining your workplace accommodation preference (NVDA & extra 15 mins for code review)
3. Walkthrough of your capstone analytics project.`;
      } else if (lower.includes("accessibility") || lower.includes("check")) {
        replyText = `**Your Accessibility Status**:
- Screen Reader NVDA/JAWS Compatibility: **Verified (100%)**
- Captioned Video Call Preference: **Enabled**
- Remote Work Station Specification: **Completed**

All prospective employers will receive your accommodation sheet upon interview request.`;
      } else {
        replyText = `Thank you for asking! As your PwD Career AI mentor, I am continuously analyzing skills, accessibility accommodations, and employer inclusivity metrics. 

You can ask me to evaluate any job description, suggest upskilling courses, or simulate a technical interview whenever you are ready!`;
      }

      setMessages((prev) => [
        ...prev,
        {
          sender: 'aria',
          text: replyText,
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
        }
      ]);
      setIsTyping(false);
    }, 900);
  };

  const handleSpeak = (text) => {
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
      // Strip markdown asterisks for clear speech output
      const cleanText = text.replace(/\*/g, '');
      const uttr = new SpeechSynthesisUtterance(cleanText);
      uttr.rate = 1.0;
      uttr.onstart = () => setIsSpeaking(true);
      uttr.onend = () => setIsSpeaking(false);
      window.speechSynthesis.speak(uttr);
    }
  };

  const renderContent = () => (
    <div style={{ display: 'flex', flexDirection: 'column', height: isModal ? '550px' : '620px' }}>
      {/* Header */}
      <div style={{
        padding: '1.25rem 1.5rem',
        borderBottom: '1px solid var(--border-gold)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        background: 'rgba(17, 16, 14, 0.95)'
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
          <div style={{
            width: '40px',
            height: '40px',
            borderRadius: '12px',
            background: 'linear-gradient(135deg, #D6A33A 0%, #B98228 100%)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            color: '#080808',
            boxShadow: '0 0 15px rgba(214, 163, 58, 0.4)'
          }}>
            <Bot size={22} />
          </div>
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <h3 style={{ fontSize: '1.15rem', fontWeight: 800 }}>ARIA Career Intelligence</h3>
              <span className="badge-gold" style={{ fontSize: '0.68rem' }}>AI Mentor v3.2</span>
            </div>
            <div style={{ fontSize: '0.75rem', color: '#4ADE80', display: 'flex', alignItems: 'center', gap: '0.3rem' }}>
              <span style={{ width: '6px', height: '6px', borderRadius: '50%', background: '#4ADE80' }} />
              Active • Voice & Screen-Reader Synced
            </div>
          </div>
        </div>

        {isModal && (
          <button onClick={onClose} className="btn-ghost" style={{ padding: '4px' }}>
            <X size={20} />
          </button>
        )}
      </div>

      {/* Messages Scroll Area */}
      <div style={{
        flexGrow: 1,
        padding: '1.5rem',
        overflowY: 'auto',
        display: 'flex',
        flexDirection: 'column',
        gap: '1.25rem',
        background: '#0C0B09'
      }}>
        {messages.map((msg, index) => (
          <div
            key={index}
            style={{
              display: 'flex',
              gap: '0.75rem',
              alignSelf: msg.sender === 'user' ? 'flex-end' : 'flex-start',
              maxWidth: '85%'
            }}
          >
            {msg.sender === 'aria' && (
              <div style={{
                width: '32px',
                height: '32px',
                borderRadius: '50%',
                background: 'rgba(214, 163, 58, 0.2)',
                color: 'var(--gold-primary)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                flexShrink: 0
              }}>
                <Bot size={18} />
              </div>
            )}

            <div
              className={msg.sender === 'user' ? 'btn-gold' : 'gold-card-subtle'}
              style={{
                padding: '1rem 1.25rem',
                borderRadius: msg.sender === 'user' ? '18px 18px 2px 18px' : '18px 18px 18px 2px',
                background: msg.sender === 'user' ? 'linear-gradient(135deg, #D6A33A 0%, #B98228 100%)' : '#141310',
                color: msg.sender === 'user' ? '#080808' : 'var(--text-main)',
                fontSize: '0.88rem',
                lineHeight: 1.6,
                border: msg.sender === 'user' ? 'none' : '1px solid var(--border-gold)',
                whiteSpace: 'pre-line'
              }}
            >
              {msg.text}

              <div style={{
                marginTop: '0.5rem',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                fontSize: '0.7rem',
                opacity: 0.75
              }}>
                <span>{msg.timestamp}</span>
                {msg.sender === 'aria' && (
                  <button
                    onClick={() => handleSpeak(msg.text)}
                    style={{ background: 'none', border: 'none', color: 'var(--gold-primary)', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '3px' }}
                    aria-label="Read text aloud"
                  >
                    <Volume2 size={12} /> Speak
                  </button>
                )}
              </div>
            </div>

            {msg.sender === 'user' && (
              <div style={{
                width: '32px',
                height: '32px',
                borderRadius: '50%',
                background: 'rgba(255, 255, 255, 0.1)',
                color: '#FFF',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                flexShrink: 0
              }}>
                <User size={18} />
              </div>
            )}
          </div>
        ))}

        {isTyping && (
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--gold-primary)', fontSize: '0.8rem' }}>
            <RefreshCw size={14} className="animate-spin" /> ARIA is calculating career intelligence...
          </div>
        )}
        <div ref={chatEndRef} />
      </div>

      {/* Quick Prompt Chips */}
      <div style={{
        padding: '0.75rem 1.25rem',
        background: 'rgba(17, 16, 14, 0.98)',
        borderTop: '1px solid var(--border-muted)',
        display: 'flex',
        gap: '0.5rem',
        overflowX: 'auto',
        whiteSpace: 'nowrap'
      }}>
        {quickPrompts.map((prompt, idx) => (
          <button
            key={idx}
            onClick={() => handleSend(prompt)}
            className="btn-gold-outline"
            style={{ padding: '0.3rem 0.75rem', fontSize: '0.75rem', borderRadius: '9999px', flexShrink: 0 }}
          >
            {prompt}
          </button>
        ))}
      </div>

      {/* Input Form Bar */}
      <form
        onSubmit={(e) => { e.preventDefault(); handleSend(); }}
        style={{
          padding: '1rem 1.25rem',
          background: '#11100E',
          borderTop: '1px solid var(--border-gold)',
          display: 'flex',
          alignItems: 'center',
          gap: '0.75rem'
        }}
      >
        <input
          type="text"
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          placeholder="Ask ARIA anything about your career, skills, accessibility, or jobs..."
          aria-label="Ask ARIA career question"
          style={{
            flexGrow: 1,
            background: '#080808',
            border: '1px solid var(--border-gold)',
            borderRadius: 'var(--radius-full)',
            padding: '0.75rem 1.25rem',
            color: '#FFF',
            fontSize: '0.88rem',
            outline: 'none'
          }}
        />
        <button
          type="submit"
          className="btn-gold"
          style={{ borderRadius: '50%', width: '42px', height: '42px', padding: 0 }}
          aria-label="Send query to ARIA"
        >
          <Send size={18} />
        </button>
      </form>
    </div>
  );

  if (isModal) {
    return (
      <div style={{
        position: 'fixed',
        inset: 0,
        zIndex: 2000,
        background: 'rgba(0, 0, 0, 0.85)',
        backdropFilter: 'blur(8px)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '1rem'
      }}>
        <div className="gold-card" style={{ maxWidth: '720px', width: '100%', borderRadius: 'var(--radius-lg)' }}>
          {renderContent()}
        </div>
      </div>
    );
  }

  return (
    <section style={{ padding: '4rem 0', position: 'relative' }}>
      <div className="container-wide">
        <div style={{ textAlign: 'center', maxWidth: '800px', margin: '0 auto 3rem' }}>
          <div className="badge-gold" style={{ marginBottom: '0.75rem' }}>
            <Sparkles size={14} /> Signature AI Mentor Feature
          </div>
          <h2 style={{ fontSize: '2.4rem', fontWeight: 800, marginBottom: '1rem' }}>
            Meet ARIA — <span className="text-gold-gradient">Your Personal Career Intelligence</span>
          </h2>
          <p className="text-muted" style={{ fontSize: '1.05rem', lineHeight: 1.6 }}>
            ARIA is an AI career mentor designed especially for PwD candidates to analyze skills, detect gap areas, recommend accommodations, and match you with inclusive employers.
          </p>
        </div>

        <div className="gold-card" style={{ maxWidth: '850px', margin: '0 auto', borderRadius: 'var(--radius-lg)' }}>
          {renderContent()}
        </div>
      </div>
    </section>
  );
}
