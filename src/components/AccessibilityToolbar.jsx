import React, { useState, useEffect } from 'react';
import { Type, Eye, Volume2, MoveHorizontal, Sparkles, Check, Settings2, X } from 'lucide-react';

export function AccessibilityToolbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [fontSize, setFontSize] = useState('normal'); // normal, large, xlarge
  const [highContrast, setHighContrast] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);
  const [screenReaderSim, setScreenReaderSim] = useState(false);
  const [activeSpeech, setActiveSpeech] = useState(false);

  const handleFontSizeChange = (size) => {
    setFontSize(size);
    document.documentElement.classList.remove('font-large', 'font-xlarge');
    if (size === 'large') document.documentElement.classList.add('font-large');
    if (size === 'xlarge') document.documentElement.classList.add('font-xlarge');
  };

  const toggleContrast = () => {
    const next = !highContrast;
    setHighContrast(next);
    document.documentElement.classList.toggle('high-contrast', next);
  };

  const toggleMotion = () => {
    const next = !reducedMotion;
    setReducedMotion(next);
    document.documentElement.classList.toggle('reduced-motion', next);
  };

  const speakText = (text) => {
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.rate = 1.0;
      utterance.pitch = 1.0;
      utterance.onstart = () => setActiveSpeech(true);
      utterance.onend = () => setActiveSpeech(false);
      utterance.onerror = () => setActiveSpeech(false);
      window.speechSynthesis.speak(utterance);
    }
  };

  const toggleScreenReader = () => {
    const next = !screenReaderSim;
    setScreenReaderSim(next);
    if (next) {
      speakText("Voice Screen Reader Activated. Hover or tab over any element to hear its description.");
    } else {
      window.speechSynthesis?.cancel();
      setActiveSpeech(false);
    }
  };

  useEffect(() => {
    if (!screenReaderSim) return;

    let debounceTimer = null;
    let lastSpokenText = '';

    const handleHoverOrFocus = (e) => {
      const target = e.target.closest('button, a, h1, h2, h3, h4, input, [role], .gold-card, .badge-gold, .badge-green, .badge-purple, p');
      if (!target) return;

      const ariaLabel = target.getAttribute('aria-label');
      let textToSpeak = ariaLabel || target.innerText || target.textContent;

      if (!textToSpeak) return;

      textToSpeak = textToSpeak.trim().replace(/\s+/g, ' ');
      if (textToSpeak.length > 100) {
        textToSpeak = textToSpeak.substring(0, 100) + '...';
      }

      if (textToSpeak === lastSpokenText) return;

      let prefix = '';
      if (target.tagName === 'BUTTON') prefix = 'Button: ';
      else if (target.tagName === 'A') prefix = 'Link: ';
      else if (/^H[1-6]$/.test(target.tagName)) prefix = `Heading level ${target.tagName[1]}: `;
      else if (target.tagName === 'INPUT') prefix = 'Input field: ';

      clearTimeout(debounceTimer);
      debounceTimer = setTimeout(() => {
        lastSpokenText = textToSpeak;
        speakText(`${prefix}${textToSpeak}`);
      }, 200);
    };

    document.addEventListener('mouseover', handleHoverOrFocus);
    document.addEventListener('focusin', handleHoverOrFocus);

    return () => {
      clearTimeout(debounceTimer);
      document.removeEventListener('mouseover', handleHoverOrFocus);
      document.removeEventListener('focusin', handleHoverOrFocus);
      window.speechSynthesis?.cancel();
    };
  }, [screenReaderSim]);

  return (
    <div style={{ position: 'fixed', bottom: '24px', left: '24px', zIndex: 9999 }}>
      {!isOpen ? (
        <button
          onClick={() => setIsOpen(true)}
          className="btn-gold-outline"
          aria-label="Open WCAG Accessibility Toolbar"
          style={{
            borderRadius: '9999px',
            padding: '10px 18px',
            background: 'rgba(17, 16, 14, 0.95)',
            boxShadow: '0 8px 25px rgba(0,0,0,0.6)',
            borderColor: 'rgba(214, 163, 58, 0.4)'
          }}
        >
          <Settings2 size={18} className="text-gold" />
          <span style={{ fontSize: '0.85rem', fontWeight: 600 }}>Accessibility Suite</span>
          {screenReaderSim && (
            <span style={{ width: '8px', height: '8px', borderRadius: '50%', background: '#4ADE80' }} />
          )}
        </button>
      ) : (
        <div
          className="gold-card"
          style={{
            width: '320px',
            padding: '1.25rem',
            background: 'rgba(17, 16, 14, 0.98)',
            border: '1px solid var(--border-gold-strong)',
            boxShadow: '0 15px 40px rgba(0,0,0,0.8)'
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1rem' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <Sparkles size={18} className="text-gold" />
              <h4 style={{ fontSize: '0.95rem', fontWeight: 700 }}>WCAG 2.1 AA Suite</h4>
            </div>
            <button
              onClick={() => setIsOpen(false)}
              className="btn-ghost"
              style={{ padding: '4px' }}
              aria-label="Close Toolbar"
            >
              <X size={16} />
            </button>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.9rem', fontSize: '0.82rem' }}>
            {/* Text Scaling */}
            <div>
              <div style={{ color: 'var(--text-muted)', marginBottom: '0.4rem', display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                <Type size={14} /> Text Scaling Mode
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '0.4rem' }}>
                <button
                  onClick={() => handleFontSizeChange('normal')}
                  className={fontSize === 'normal' ? 'btn-gold' : 'btn-gold-outline'}
                  style={{ padding: '4px 8px', fontSize: '0.75rem' }}
                >
                  Standard
                </button>
                <button
                  onClick={() => handleFontSizeChange('large')}
                  className={fontSize === 'large' ? 'btn-gold' : 'btn-gold-outline'}
                  style={{ padding: '4px 8px', fontSize: '0.75rem' }}
                >
                  Large (120%)
                </button>
                <button
                  onClick={() => handleFontSizeChange('xlarge')}
                  className={fontSize === 'xlarge' ? 'btn-gold' : 'btn-gold-outline'}
                  style={{ padding: '4px 8px', fontSize: '0.75rem' }}
                >
                  XL (140%)
                </button>
              </div>
            </div>

            {/* High Contrast */}
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
              <span style={{ color: 'var(--text-muted)', display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                <Eye size={14} /> High Contrast
              </span>
              <button
                onClick={toggleContrast}
                className={highContrast ? 'btn-gold' : 'btn-gold-outline'}
                style={{ padding: '4px 12px', fontSize: '0.75rem' }}
              >
                {highContrast ? 'Active' : 'Off'}
              </button>
            </div>

            {/* Screen Reader Voice Simulator */}
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
              <span style={{ color: 'var(--text-muted)', display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                <Volume2 size={14} /> Voice Screen Reader
              </span>
              <button
                onClick={toggleScreenReader}
                className={screenReaderSim ? 'btn-gold' : 'btn-gold-outline'}
                style={{ padding: '4px 12px', fontSize: '0.75rem' }}
              >
                {screenReaderSim ? (activeSpeech ? 'Speaking...' : 'On') : 'Off'}
              </button>
            </div>

            {/* Reduced Motion */}
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
              <span style={{ color: 'var(--text-muted)', display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                <MoveHorizontal size={14} /> Reduced Motion
              </span>
              <button
                onClick={toggleMotion}
                className={reducedMotion ? 'btn-gold' : 'btn-gold-outline'}
                style={{ padding: '4px 12px', fontSize: '0.75rem' }}
              >
                {reducedMotion ? 'Enabled' : 'Off'}
              </button>
            </div>
          </div>

          <div style={{ marginTop: '1rem', paddingTop: '0.75rem', borderTop: '1px solid var(--border-muted)', textAlign: 'center', fontSize: '0.72rem', color: 'var(--text-muted)' }}>
            Keyboard Focus Mode Active (Press <kbd style={{ background: '#222', padding: '2px 5px', borderRadius: '4px' }}>Tab</kbd> to navigate)
          </div>
        </div>
      )}
    </div>
  );
}
