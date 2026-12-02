import React, { useState } from 'react';
import { Send, MapPin, Mail, Award } from 'lucide-react';

export default function Contact({ isMuted }) {
  const [formState, setFormState] = useState({ name: '', email: '', message: '' });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [projected, setProjected] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formState.name || !formState.email || !formState.message) return;

    setIsSubmitting(true);
    
    // Play laser / projector charge sound
    if (!isMuted) {
      try {
        const audioCtx = new (window.AudioContext || window.webkitAudioContext)();
        const osc = audioCtx.createOscillator();
        const gain = audioCtx.createGain();
        osc.type = 'sawtooth';
        
        // Charge sweep up
        osc.frequency.setValueAtTime(150, audioCtx.currentTime);
        osc.frequency.exponentialRampToValueAtTime(1200, audioCtx.currentTime + 1.2);
        
        gain.gain.setValueAtTime(0.08, audioCtx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + 1.2);
        
        osc.connect(gain);
        gain.connect(audioCtx.destination);
        osc.start();
        osc.stop(audioCtx.currentTime + 1.2);
      } catch (err) {}
    }

    // POST data to Web3Forms
    fetch('https://api.web3forms.com/submit', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Accept': 'application/json'
      },
      body: JSON.stringify({
        access_key: 'da9c04b2-934f-4b75-9df1-198687e54077',
        subject: `Spider-Signal from ${formState.name}`,
        name: formState.name,
        email: formState.email,
        message: formState.message
      })
    })
    .then(async (response) => {
      const data = await response.json();
      setIsSubmitting(false);
      if (response.ok && data.success) {
        setProjected(true);

        // Play project signal explosion sound
        if (!isMuted) {
          try {
            const audioCtx = new (window.AudioContext || window.webkitAudioContext)();
            const osc = audioCtx.createOscillator();
            const gain = audioCtx.createGain();
            osc.type = 'triangle';
            osc.frequency.setValueAtTime(100, audioCtx.currentTime);
            osc.frequency.exponentialRampToValueAtTime(40, audioCtx.currentTime + 0.5);
            gain.gain.setValueAtTime(0.15, audioCtx.currentTime);
            gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + 0.5);
            osc.connect(gain);
            gain.connect(audioCtx.destination);
            osc.start();
            osc.stop(audioCtx.currentTime + 0.5);
          } catch (err) {}
        }
      } else {
        alert(data.message || "Failed to project signal. Please try again or email directly.");
      }
    })
    .catch(() => {
      setIsSubmitting(false);
      alert("Failed to project signal due to network error. Please try again or email directly.");
    });
  };

  const handleReset = () => {
    setFormState({ name: '', email: '', message: '' });
    setProjected(false);
  };

  return (
    <section id="contact" className="section" style={{ position: 'relative', overflow: 'hidden' }}>
      {/* Sky Canvas for Spider Signal */}
      {projected && (
        <div
          style={{
            position: 'absolute',
            top: 0,
            left: 0,
            width: '100%',
            height: '100%',
            backgroundColor: 'rgba(0,0,0,0.85)',
            zIndex: 10,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            color: '#FFF',
            animation: 'fadeInSky 0.5s ease forwards',
          }}
        >
          {/* Glowing Spider Signal Beam */}
          <div className="spider-signal-beam">
            <svg width="220" height="220" viewBox="0 0 100 100" fill="var(--primary)" style={{ filter: 'drop-shadow(0 0 25px var(--primary))' }}>
              <path d="M50 15 C40 15, 35 22, 35 32 C35 42, 40 50, 50 60 C60 50, 65 42, 65 32 C65 22, 60 15, 50 15 Z" />
              <path d="M50 40 C46 32, 25 25, 15 15" stroke="var(--primary)" strokeWidth="4" fill="none" strokeLinecap="round" />
              <path d="M50 45 C44 42, 20 42, 10 42" stroke="var(--primary)" strokeWidth="4" fill="none" strokeLinecap="round" />
              <path d="M50 50 C44 48, 18 58, 12 68" stroke="var(--primary)" strokeWidth="4" fill="none" strokeLinecap="round" />
              <path d="M50 40 C54 32, 75 25, 85 15" stroke="var(--primary)" strokeWidth="4" fill="none" strokeLinecap="round" />
              <path d="M50 45 C56 42, 80 42, 90 42" stroke="var(--primary)" strokeWidth="4" fill="none" strokeLinecap="round" />
              <path d="M50 50 C56 48, 82 58, 88 68" stroke="var(--primary)" strokeWidth="4" fill="none" strokeLinecap="round" />
            </svg>
          </div>

          <h3
            style={{
              fontFamily: 'var(--header-font)',
              fontSize: '3.5rem',
              color: 'var(--primary)',
              textShadow: '3px 3px 0 #000',
              marginTop: '30px',
              textAlign: 'center',
            }}
          >
            SPIDER-SIGNAL PROJECTED!
          </h3>
          <p style={{ maxWidth: '450px', textAlign: 'center', margin: '15px 0 30px 0', opacity: 0.9 }}>
            Your signal has been cast into the sky! Hariteja has received your message and will swing by your inbox shortly.
          </p>

          <button
            onClick={handleReset}
            className="thwip-target"
            style={{
              padding: '12px 24px',
              fontSize: '1rem',
              fontFamily: 'var(--header-font)',
              backgroundColor: 'var(--card-bg)',
              color: 'var(--text-color)',
              border: 'var(--border-style)',
              boxShadow: 'var(--glow-shadow)',
              borderRadius: 'var(--border-radius)',
              cursor: 'pointer',
            }}
          >
            CAST ANOTHER SIGNAL
          </button>
        </div>
      )}

      <div className="container">
        <h2 className="section-title">CALL FOR HELP</h2>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
            gap: '40px',
            marginTop: '20px',
          }}
        >
          {/* Card Info Column */}
          <div
            style={{
              backgroundColor: 'var(--card-bg)',
              border: 'var(--border-style)',
              boxShadow: 'var(--glow-shadow)',
              borderRadius: 'var(--border-radius)',
              padding: '30px',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
            }}
          >
            <div>
              <h3 style={{ fontFamily: 'var(--header-font)', fontSize: '2.2rem', color: 'var(--primary)', marginBottom: '15px' }}>
                SPIDER-SIGNAL DIRECTORY
              </h3>
              <p style={{ opacity: 0.85, marginBottom: '30px', fontSize: '0.95rem' }}>
                Have an emergency bug to fix, a frontend web to spin, or a system core to optimize? Reach out immediately using the projector or direct channels.
              </p>

              {/* Direct Info List */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
                  <div style={{ backgroundColor: 'var(--web-color)', padding: '10px', borderRadius: '50%', color: 'var(--primary)' }}>
                    <Mail size={20} />
                  </div>
                  <div>
                    <div style={{ fontSize: '0.8rem', opacity: 0.7, fontWeight: 'bold' }}>ENVELOPE SYSTEM</div>
                    <a href="mailto:dasarihariteja07@gmail.com" style={{ color: 'var(--text-color)', textDecoration: 'none', fontWeight: 'bold' }}>
                      dasarihariteja07@gmail.com
                    </a>
                  </div>
                </div>

                <div style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
                  <div style={{ backgroundColor: 'var(--web-color)', padding: '10px', borderRadius: '50%', color: 'var(--primary)' }}>
                    <MapPin size={20} />
                  </div>
                  <div>
                    <div style={{ fontSize: '0.8rem', opacity: 0.7, fontWeight: 'bold' }}>PATROL DISTRICT</div>
                    <span style={{ fontWeight: 'bold' }}>SRM University AP, Amaravati, Andhra Pradesh, India</span>
                  </div>
                </div>

                <div style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
                  <div style={{ backgroundColor: 'var(--web-color)', padding: '10px', borderRadius: '50%', color: 'var(--primary)' }}>
                    <Award size={20} />
                  </div>
                  <div>
                    <div style={{ fontSize: '0.8rem', opacity: 0.7, fontWeight: 'bold' }}>AVAILABILITY</div>
                    <span style={{ fontWeight: 'bold' }}>Squashing code bugs 24/7</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Bottom Comic Tag */}
            <div
              style={{
                marginTop: '30px',
                borderLeft: '4px solid var(--primary)',
                paddingLeft: '12px',
                fontSize: '0.85rem',
                fontStyle: 'italic',
                opacity: 0.8,
              }}
            >
              "Remember: If you project the signal, I will find you." - Spider-Dev
            </div>
          </div>

          {/* Form Column */}
          <div
            style={{
              backgroundColor: 'var(--card-bg)',
              border: 'var(--border-style)',
              boxShadow: 'var(--glow-shadow)',
              borderRadius: 'var(--border-radius)',
              padding: '30px',
              position: 'relative',
            }}
          >
            {isSubmitting && (
              <div
                style={{
                  position: 'absolute',
                  top: 0,
                  left: 0,
                  width: '100%',
                  height: '100%',
                  backgroundColor: 'rgba(255,255,255,0.7)',
                  borderRadius: 'var(--border-radius)',
                  zIndex: 2,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: '1.5rem',
                  fontFamily: 'var(--header-font)',
                  color: 'var(--primary)',
                }}
              >
                CHARGING SIGNAL PROJECTOR...
              </div>
            )}

            <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                <label style={{ fontWeight: 'bold', fontSize: '0.9rem' }}>YOUR CODENAME</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Tony Stark"
                  value={formState.name}
                  onChange={(e) => setFormState({ ...formState, name: e.target.value })}
                  style={{
                    padding: '12px',
                    borderRadius: '4px',
                    border: '2px solid var(--text-color)',
                    backgroundColor: 'var(--card-bg)',
                    color: 'var(--text-color)',
                    outline: 'none',
                    fontSize: '0.95rem',
                  }}
                />
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                <label style={{ fontWeight: 'bold', fontSize: '0.9rem' }}>RETURN ENVELOPE (EMAIL)</label>
                <input
                  type="email"
                  required
                  placeholder="e.g. ironman@stark.com"
                  value={formState.email}
                  onChange={(e) => setFormState({ ...formState, email: e.target.value })}
                  style={{
                    padding: '12px',
                    borderRadius: '4px',
                    border: '2px solid var(--text-color)',
                    backgroundColor: 'var(--card-bg)',
                    color: 'var(--text-color)',
                    outline: 'none',
                    fontSize: '0.95rem',
                  }}
                />
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                <label style={{ fontWeight: 'bold', fontSize: '0.9rem' }}>ENCRYPTED MESSAGE</label>
                <textarea
                  required
                  rows="4"
                  placeholder="State your code issue or collaboration proposal..."
                  value={formState.message}
                  onChange={(e) => setFormState({ ...formState, message: e.target.value })}
                  style={{
                    padding: '12px',
                    borderRadius: '4px',
                    border: '2px solid var(--text-color)',
                    backgroundColor: 'var(--card-bg)',
                    color: 'var(--text-color)',
                    outline: 'none',
                    fontSize: '0.95rem',
                    resize: 'none',
                  }}
                />
              </div>

              <button
                type="submit"
                className="thwip-target submit-btn"
                style={{
                  padding: '14px',
                  backgroundColor: 'var(--primary)',
                  color: '#FFF',
                  fontFamily: 'var(--header-font)',
                  fontSize: '1.2rem',
                  letterSpacing: '1px',
                  border: 'var(--border-style)',
                  boxShadow: 'var(--glow-shadow)',
                  borderRadius: 'var(--border-radius)',
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: '10px',
                  marginTop: '10px',
                }}
              >
                <Send size={18} /> CAST SPIDER-SIGNAL
              </button>
            </form>
          </div>
        </div>
      </div>

      <style>{`
        .submit-btn {
          transition: all 0.2s ease;
        }
        .submit-btn:hover {
          transform: translateY(-2px);
        }
        .submit-btn:active {
          transform: translateY(0);
        }
        
        @keyframes fadeInSky {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        
        .spider-signal-beam {
          animation: signalFloat 4s ease-in-out infinite alternate;
        }
        
        @keyframes signalFloat {
          0% { transform: translateY(-5px) scale(0.98) rotate(-1deg); filter: brightness(0.9); }
          100% { transform: translateY(5px) scale(1.02) rotate(1deg); filter: brightness(1.1); }
        }
      `}</style>
    </section>
  );
}
