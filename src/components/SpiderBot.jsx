import React, { useState, useEffect } from 'react';

const DIALOGS = {
  classic: [
    "A glitch in the web? I'll thwip it in no time!",
    "Remember: With great code comes great responsibility!",
    "Bugs? Yum! Send them over, I haven't eaten since yesterday.",
    "Hariteja left me in charge of the servers. No pressure, right?"
  ],
  symbiote: [
    "WE ARE CODER! We will swallow these bugs whole!",
    "Sleek. Dark. Ravenous. Ready to compile.",
    "This server belongs to us now. Feel the dark sync.",
    "No bugs can hide from our dark web."
  ],
  miles: [
    "Hey... (venom strike sparks!)",
    "Patrolling Brooklyn's server blocks. Everything is clean!",
    "Zap! Electrifying your React hooks!",
    "Anyone can write the code. It just takes a leap of faith."
  ],
  iron: [
    "Stark Tech HUD: Systems operating at 99.8% capacity.",
    "Deploying mechanical spider-limbs for rapid typing.",
    "Analyzing stack traces... No vulnerabilities found.",
    "Nanotech protocols initialized. Suit is compile-ready."
  ],
  punk: [
    "Smash the compiler! Rebel against corporate frameworks!",
    "Turn up the guitar! Let's cause some server anarchy!",
    "Safety pins, spikes, and modular css. That's punk!",
    "No rules. No guidelines. Just raw, pure compilation."
  ],
  '2099': [
    "Scanning temporal streams for merge conflicts.",
    "Lyla says this web project is 100% canon.",
    "Shock! The server latency is breaching threshold parameters.",
    "Reconstruction complete. Welcome to Nueva York."
  ],
  noir: [
    "This codebase is dark. Just like the streets of New York, 1933.",
    "Sometimes, to squash a bug, you gotta get your hands dirty.",
    "I like to drink my coffee black, and compile in monochrome.",
    "In the shadows, the compiler runs silent... and deadly."
  ]
};

export default function SpiderBot({ currentSuit, isMuted, webShooterPitch }) {
  const [activeDialog, setActiveDialog] = useState(null);
  const [wiggle, setWiggle] = useState(false);
  const [isScanning, setIsScanning] = useState(false);

  const botTheme = currentSuit.id || 'classic';

  // --- AUDIO SYNTHESIZERS ---
  const playChirp = () => {
    if (isMuted) return;
    try {
      const audioCtx = new (window.AudioContext || window.webkitAudioContext)();
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(600 * webShooterPitch, audioCtx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(1400 * webShooterPitch, audioCtx.currentTime + 0.1);
      gain.gain.setValueAtTime(0.04, audioCtx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + 0.12);
      osc.connect(gain);
      gain.connect(audioCtx.destination);
      osc.start();
      osc.stop(audioCtx.currentTime + 0.12);
    } catch (err) {}
  };

  const playBeep = () => {
    if (isMuted) return;
    try {
      const audioCtx = new (window.AudioContext || window.webkitAudioContext)();
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(950 * webShooterPitch, audioCtx.currentTime);
      gain.gain.setValueAtTime(0.03, audioCtx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + 0.08);
      osc.connect(gain);
      gain.connect(audioCtx.destination);
      osc.start();
      osc.stop(audioCtx.currentTime + 0.08);
    } catch (err) {}
  };

  const playScanStartSound = () => {
    if (isMuted) return;
    try {
      const audioCtx = new (window.AudioContext || window.webkitAudioContext)();
      const now = audioCtx.currentTime;
      [600, 800, 1000, 1200].forEach((freq, idx) => {
        const osc = audioCtx.createOscillator();
        const gain = audioCtx.createGain();
        osc.type = 'square';
        osc.frequency.setValueAtTime(freq * webShooterPitch, now + idx * 0.06);
        gain.gain.setValueAtTime(0.015, now + idx * 0.06);
        gain.gain.exponentialRampToValueAtTime(0.001, now + idx * 0.06 + 0.06);
        osc.connect(gain);
        gain.connect(audioCtx.destination);
        osc.start(now + idx * 0.06);
        osc.stop(now + idx * 0.06 + 0.06);
      });
    } catch (err) {}
  };

  const playScanCompleteSound = () => {
    if (isMuted) return;
    try {
      const audioCtx = new (window.AudioContext || window.webkitAudioContext)();
      const now = audioCtx.currentTime;
      const notes = [523.25, 659.25, 783.99, 1046.50]; // C5, E5, G5, C6
      notes.forEach((freq, idx) => {
        const osc = audioCtx.createOscillator();
        const gain = audioCtx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(freq * webShooterPitch, now + idx * 0.1);
        gain.gain.setValueAtTime(0.04, now + idx * 0.1);
        gain.gain.exponentialRampToValueAtTime(0.001, now + idx * 0.1 + 0.22);
        osc.connect(gain);
        gain.connect(audioCtx.destination);
        osc.start(now + idx * 0.1);
        osc.stop(now + idx * 0.1 + 0.22);
      });
    } catch (err) {}
  };

  // --- CRAWL DIAGNOSTICS LOGIC ---
  const startScan = () => {
    if (isScanning) return;
    setIsScanning(true);
    setActiveDialog("Initializing suit diagnostics...");
    playScanStartSound();

    const t1 = setTimeout(() => {
      setActiveDialog("Crawling database... pgvector & HNSW indexes verified!");
      playBeep();
    }, 2000);

    const t2 = setTimeout(() => {
      setActiveDialog("Scanning stylesheet... film-grain and web-pull physics are optimal.");
      playBeep();
    }, 4000);

    const t3 = setTimeout(() => {
      setActiveDialog("Squashing warnings... 0 memory leaks, 15 compiler bugs squashed!");
      playBeep();
    }, 6000);

    const t4 = setTimeout(() => {
      setIsScanning(false);
      setActiveDialog("Diagnostics complete! Codebase is secure, Hariteja.");
      playScanCompleteSound();
    }, 8500);
  };

  const handleClick = () => {
    if (isScanning) return;
    setWiggle(true);
    
    // Choose random dialogue based on active theme
    const options = DIALOGS[botTheme] || DIALOGS.classic;
    const randomTxt = options[Math.floor(Math.random() * options.length)];
    setActiveDialog(randomTxt);

    playChirp();

    // Reset animations
    setTimeout(() => setWiggle(false), 500);
  };

  // Automatically show greeting on load
  useEffect(() => {
    const timer = setTimeout(() => {
      setActiveDialog("Spider-Bot online! Click me for suit diagnostics.");
    }, 2500);
    return () => clearTimeout(timer);
  }, []);

  // Dismiss dialog after 5 seconds (only if not scanning!)
  useEffect(() => {
    if (activeDialog && !isScanning) {
      const timer = setTimeout(() => {
        setActiveDialog(null);
      }, 5000);
      return () => clearTimeout(timer);
    }
  }, [activeDialog, isScanning]);

  // Color mapping for bot LEDs
  const ledColors = {
    classic: '#3B86C8',
    symbiote: '#FFFFFF',
    miles: '#EF4444',
    iron: '#06B6D4',
    punk: '#EC4899',
    '2099': '#F43F5E',
    noir: '#9CA3AF'
  };

  const activeLedColor = ledColors[botTheme] || '#3B86C8';

  return (
    <>
      {/* Full-screen sweep laser line */}
      {isScanning && (
        <div 
          className="scanning-laser-line" 
          style={{ 
            '--laser-color': activeLedColor,
            position: 'fixed',
            left: 0,
            width: '100vw',
            height: '4px',
            background: `linear-gradient(90deg, transparent, ${activeLedColor}, transparent)`,
            boxShadow: `0 0 15px ${activeLedColor}, 0 0 30px ${activeLedColor}`,
            zIndex: 999998,
            pointerEvents: 'none',
            animation: 'laserSweep 2.2s ease-in-out infinite alternate'
          }} 
        />
      )}

      {/* Spider-Bot Widget Container */}
      <div
        className={`thwip-target ${isScanning ? 'scanning-bot-active' : ''}`}
        style={{
          position: 'fixed',
          bottom: '30px',
          left: '30px',
          zIndex: 99999,
          display: 'flex',
          alignItems: 'center',
          gap: '15px',
        }}
      >
        {/* Bot Vector Chassis */}
        <div
          onClick={handleClick}
          className={isScanning ? 'scanning-chassis-active' : ''}
          style={{
            width: '55px',
            height: '55px',
            borderRadius: '50%',
            backgroundColor: 'var(--card-bg)',
            border: 'var(--border-style)',
            boxShadow: 'var(--glow-shadow)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            cursor: isScanning ? 'default' : 'pointer',
            transform: wiggle ? 'rotate(15deg) scale(1.1)' : 'none',
            transition: 'transform 0.2s cubic-bezier(0.175, 0.885, 0.32, 1.275)',
            position: 'relative',
          }}
        >
          {/* LED Indicator Eye */}
          <div
            style={{
              width: '14px',
              height: '14px',
              borderRadius: '50%',
              backgroundColor: activeLedColor,
              boxShadow: `0 0 10px ${activeLedColor}`,
              animation: 'blink 1.5s infinite alternate',
            }}
          />

          {/* Small spider legs decoration */}
          <div className="bot-legs" />
        </div>

        {/* Speech Bubble */}
        {activeDialog && (
          <div
            style={{
              position: 'absolute',
              bottom: '70px',
              left: '10px',
              width: '270px',
              backgroundColor: '#FFF',
              border: '3px solid #000',
              boxShadow: '4px 4px 0px #000',
              borderRadius: '12px',
              padding: '14px 18px',
              color: '#000',
              fontFamily: botTheme === 'noir' ? 'Special Elite' : 'Outfit',
              fontWeight: 'bold',
              fontSize: '0.85rem',
              lineHeight: '1.4',
              animation: 'bubblePop 0.25s cubic-bezier(0.175, 0.885, 0.32, 1.2) forwards',
            }}
          >
            <p>{activeDialog}</p>

            {/* Run diagnostics button inside speech bubble */}
            {!isScanning && (
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  startScan();
                }}
                style={{
                  marginTop: '10px',
                  padding: '6px 12px',
                  backgroundColor: activeLedColor,
                  color: ['symbiote', 'noir'].includes(botTheme) ? '#000' : '#FFF',
                  border: '2.5px solid #000',
                  borderRadius: '6px',
                  fontFamily: 'var(--header-font)',
                  fontSize: '0.9rem',
                  cursor: 'pointer',
                  boxShadow: '2px 2px 0px #000',
                  width: '100%',
                  textAlign: 'center',
                  letterSpacing: '1px',
                  transition: 'all 0.15s ease',
                }}
                className="thwip-target"
              >
                RUN DIAGNOSTICS
              </button>
            )}

            {/* Arrow pointing down */}
            <div
              style={{
                position: 'absolute',
                bottom: '-12px',
                left: '20px',
                width: 0,
                height: 0,
                borderLeft: '10px solid transparent',
                borderRight: '10px solid transparent',
                borderTop: '12px solid #000',
              }}
            />
            <div
              style={{
                position: 'absolute',
                bottom: '-9px',
                left: '21px',
                width: 0,
                height: 0,
                borderLeft: '9px solid transparent',
                borderRight: '9px solid transparent',
                borderTop: '10px solid #FFF',
              }}
            />
          </div>
        )}

        <style>{`
          @keyframes blink {
            0% { opacity: 0.3; }
            100% { opacity: 1; }
          }
          @keyframes bubblePop {
            from { opacity: 0; transform: translateY(10px) scale(0.8); }
            to { opacity: 1; transform: translateY(0) scale(1); }
          }
          
          .bot-legs::before, .bot-legs::after {
            content: '';
            position: absolute;
            width: 8px;
            height: 3px;
            background-color: var(--text-color);
            border: 1px solid #000;
          }
          
          /* Left leg */
          .bot-legs::before {
            left: -6px;
            top: 25px;
            transform: rotate(-15deg);
            box-shadow: 0 8px 0 var(--text-color), 0 -8px 0 var(--text-color);
          }
          
          /* Right leg */
          .bot-legs::after {
            right: -6px;
            top: 25px;
            transform: rotate(15deg);
            box-shadow: 0 8px 0 var(--text-color), 0 -8px 0 var(--text-color);
          }

          /* --- PERIMETER CRAWL ANIMATIONS --- */
          .scanning-bot-active {
            animation: botCrawlAround 8.5s linear forwards;
          }

          .scanning-chassis-active {
            animation: botRotateAround 8.5s linear forwards;
          }

          @keyframes botCrawlAround {
            0% {
              left: 30px;
              bottom: 30px;
            }
            /* Crawl right along bottom edge */
            22% {
              left: calc(100vw - 120px);
              bottom: 30px;
            }
            /* Crawl up right edge */
            47% {
              left: calc(100vw - 120px);
              bottom: calc(100vh - 120px);
            }
            /* Crawl left along top edge */
            72% {
              left: 30px;
              bottom: calc(100vh - 120px);
            }
            /* Crawl down left edge back to start */
            95% {
              left: 30px;
              bottom: 30px;
            }
            100% {
              left: 30px;
              bottom: 30px;
            }
          }

          @keyframes botRotateAround {
            0% { transform: rotate(0deg); }
            20% { transform: rotate(90deg); } /* turn up */
            22% { transform: rotate(90deg); }
            45% { transform: rotate(180deg); } /* turn left */
            47% { transform: rotate(180deg); }
            70% { transform: rotate(270deg); } /* turn down */
            72% { transform: rotate(270deg); }
            93% { transform: rotate(360deg); } /* face right/original */
            95% { transform: rotate(360deg); }
            100% { transform: rotate(360deg); }
          }

          @keyframes laserSweep {
            0% { top: 0%; }
            100% { top: 100%; }
          }
        `}</style>
      </div>
    </>
  );
}
