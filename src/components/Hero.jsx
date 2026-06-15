import React, { useState } from 'react';
import { Shield, ChevronDown } from 'lucide-react';

export default function Hero({ currentSuit, onScrollTrigger }) {
  const [spiderSenseActive, setSpiderSenseActive] = useState(false);
  const [isHoveringMask, setIsHoveringMask] = useState(false);
  const [hoverCoords, setHoverCoords] = useState({ x: 0, y: 0 });

  const handleMaskMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    setHoverCoords({
      x: e.clientX - centerX,
      y: e.clientY - centerY
    });
  };

  const renderInteractiveWaldoes = () => {
    const mx = isHoveringMask ? hoverCoords.x : 0;
    const my = isHoveringMask ? hoverCoords.y : -20;

    const ulBase = { x: -25, y: -45 };
    const ulTgt = { 
      x: isHoveringMask ? Math.max(-180, Math.min(-65, mx - 80)) : -150, 
      y: isHoveringMask ? Math.max(-180, Math.min(-50, my - 80)) : -140 
    };
    const ulCtrl = {
      x: (ulBase.x + ulTgt.x) / 2 - 45,
      y: (ulBase.y + ulTgt.y) / 2 - 30
    };

    const urBase = { x: 25, y: -45 };
    const urTgt = { 
      x: isHoveringMask ? Math.min(180, Math.max(65, mx + 80)) : 150, 
      y: isHoveringMask ? Math.max(-180, Math.min(-50, my - 80)) : -140 
    };
    const urCtrl = {
      x: (urBase.x + urTgt.x) / 2 + 45,
      y: (urBase.y + urTgt.y) / 2 - 30
    };

    const llBase = { x: -20, y: 35 };
    const llTgt = { 
      x: isHoveringMask ? Math.max(-180, Math.min(-55, mx - 70)) : -140, 
      y: isHoveringMask ? Math.min(180, Math.max(40, my + 80)) : 120 
    };
    const llCtrl = {
      x: (llBase.x + llTgt.x) / 2 - 40,
      y: (llBase.y + llTgt.y) / 2 + 35
    };

    const lrBase = { x: 20, y: 35 };
    const lrTgt = { 
      x: isHoveringMask ? Math.min(180, Math.max(55, mx + 70)) : 140, 
      y: isHoveringMask ? Math.min(180, Math.max(40, my + 80)) : 120 
    };
    const lrCtrl = {
      x: (lrBase.x + lrTgt.x) / 2 + 40,
      y: (lrBase.y + lrTgt.y) / 2 + 35
    };

    const drawLimb = (base, ctrl, tgt) => {
      return (
        <g key={`${base.x}-${base.y}`}>
          {/* Gold casing */}
          <path
            d={`M ${base.x} ${base.y} Q ${ctrl.x} ${ctrl.y} ${tgt.x} ${tgt.y}`}
            fill="none"
            stroke="url(#hero-iron-gold)"
            strokeWidth="7"
            strokeLinecap="round"
            strokeLinejoin="round"
            style={{ filter: 'drop-shadow(0 0 5px rgba(212,160,23,0.5))' }}
          />
          {/* Steel inner core */}
          <path
            d={`M ${base.x} ${base.y} Q ${ctrl.x} ${ctrl.y} ${tgt.x} ${tgt.y}`}
            fill="none"
            stroke="#12203D"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          {/* Joints */}
          <circle cx={base.x} cy={base.y} r="5" fill="#12203D" stroke="#FFE054" strokeWidth="1.5" />
          <circle cx={ctrl.x} cy={ctrl.y} r="5.5" fill="#FFE054" stroke="#12203D" strokeWidth="1.5" />
          {/* Tip claw */}
          <circle cx={tgt.x} cy={tgt.y} r="4.5" fill="#FFF" stroke="#12203D" strokeWidth="2" />
        </g>
      );
    };

    return (
      <g>
        <defs>
          <linearGradient id="hero-iron-gold" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#FFE054" />
            <stop offset="50%" stopColor="#D4A017" />
            <stop offset="100%" stopColor="#805C00" />
          </linearGradient>
        </defs>
        {drawLimb(ulBase, ulCtrl, ulTgt)}
        {drawLimb(urBase, urCtrl, urTgt)}
        {drawLimb(llBase, llCtrl, llTgt)}
        {drawLimb(lrBase, lrCtrl, lrTgt)}
      </g>
    );
  };

  const triggerSpiderSense = () => {
    setSpiderSenseActive(true);
    // Vibrate device
    if (navigator.vibrate) {
      navigator.vibrate([100, 50, 100]);
    }
    
    // Play warning sound
    try {
      const audioCtx = new (window.AudioContext || window.webkitAudioContext)();
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(280, audioCtx.currentTime);
      osc.frequency.linearRampToValueAtTime(320, audioCtx.currentTime + 0.1);
      osc.frequency.linearRampToValueAtTime(280, audioCtx.currentTime + 0.2);
      osc.frequency.linearRampToValueAtTime(320, audioCtx.currentTime + 0.3);
      
      gain.gain.setValueAtTime(0.12, audioCtx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.01, audioCtx.currentTime + 0.45);
      
      osc.connect(gain);
      gain.connect(audioCtx.destination);
      osc.start();
      osc.stop(audioCtx.currentTime + 0.45);
    } catch (err) {}

    setTimeout(() => {
      setSpiderSenseActive(false);
    }, 1500);
  };

  // Render SVG Mask based on active theme
  const renderSuitMask = () => {
    switch (currentSuit.id) {
      case 'symbiote':
        return (
          <svg width="220" height="280" viewBox="0 0 100 130" style={{ filter: 'drop-shadow(0 0 15px rgba(255,255,255,0.15))' }}>
            {/* Symbiote Mask - Black Face with sleek white eyes */}
            <path d="M50 5 C25 5, 12 35, 12 70 C12 105, 30 125, 50 125 C70 125, 88 105, 88 70 C88 35, 75 5, 50 5 Z" fill="#0A0D14" stroke="#FFF" strokeWidth="2" />
            {/* White liquid eyes */}
            <path d="M25 55 C23 75, 30 85, 45 88 C40 85, 38 75, 33 62 C30 55, 27 50, 25 55 Z" fill="#FFF" />
            <path d="M75 55 C77 75, 70 85, 55 88 C60 85, 62 75, 67 62 C70 55, 73 50, 75 55 Z" fill="#FFF" />
          </svg>
        );
      case 'miles':
        return (
          <svg width="220" height="280" viewBox="0 0 100 130" style={{ filter: 'drop-shadow(0 0 15px rgba(239, 68, 68, 0.4))' }}>
            {/* Miles Mask - Black with Red Webbing and White/Red Eyes */}
            <path d="M50 5 C25 5, 12 35, 12 70 C12 105, 30 125, 50 125 C70 125, 88 105, 88 70 C88 35, 75 5, 50 5 Z" fill="#14141A" stroke="#EF4444" strokeWidth="2.5" />
            {/* Red web lines */}
            <path d="M50 5 L50 125 M12 70 L88 70 M20 40 L80 100 M20 100 L80 40" stroke="#EF4444" strokeWidth="1" opacity="0.6" />
            {/* White eyes with red border */}
            <path d="M26 55 C24 73, 33 80, 46 82 C41 78, 38 70, 34 58 C32 50, 29 48, 26 55 Z" fill="#FFF" stroke="#EF4444" strokeWidth="2" />
            <path d="M74 55 C76 73, 67 80, 54 82 C59 78, 62 70, 66 58 C68 50, 71 48, 74 55 Z" fill="#FFF" stroke="#EF4444" strokeWidth="2" />
            {/* Graffiti Splat behind */}
            <circle cx="20" cy="110" r="4" fill="#EF4444" opacity="0.8" />
            <circle cx="85" cy="20" r="3" fill="#EAB308" opacity="0.8" />
          </svg>
        );
      case 'iron':
        return (
          <svg width="220" height="280" viewBox="0 0 100 130" style={{ filter: 'drop-shadow(0 0 20px rgba(217, 119, 6, 0.3))' }}>
            {/* Iron Spider Mask - Crimson Red with Gold trim and Cyber eyes */}
            <path d="M50 5 C25 5, 12 35, 12 70 C12 105, 30 125, 50 125 C70 125, 88 105, 88 70 C88 35, 75 5, 50 5 Z" fill="#991B1B" stroke="#D97706" strokeWidth="3" />
            {/* Gold web armor design */}
            <path d="M50 5 Q50 65, 50 125 M12 70 Q50 70, 88 70 M25 35 Q50 65, 75 35 M25 105 Q50 65, 75 105" fill="none" stroke="#D97706" strokeWidth="1.5" />
            {/* Glowing HUD blue eyes with gold frame */}
            <path d="M28 55 C27 70, 34 78, 45 80 C41 76, 38 68, 35 56 Z" fill="#22D3EE" stroke="#D97706" strokeWidth="2" />
            <path d="M72 55 C73 70, 66 78, 55 80 C59 76, 62 68, 65 56 Z" fill="#22D3EE" stroke="#D97706" strokeWidth="2" />
          </svg>
        );
      case 'punk':
        return (
          <svg width="220" height="280" viewBox="0 0 100 135" style={{ filter: 'drop-shadow(-5px 5px 0px var(--accent))' }}>
            {/* Spider-Punk Mask - Red with silver mohawk spikes and pins */}
            <path d="M50 15 C25 15, 12 45, 12 80 C12 115, 30 135, 50 135 C70 135, 88 115, 88 80 C88 45, 75 15, 50 15 Z" fill="#DC2626" stroke="#000" strokeWidth="3" />
            {/* Webbing */}
            <path d="M50 15 L50 135 M12 80 L88 80 M22 45 L78 115 M22 115 L78 45" stroke="#000" strokeWidth="1.5" />
            {/* Mohawk spikes */}
            <path d="M50 15 L50 0 L46 7 Z" fill="#9CA3AF" stroke="#000" strokeWidth="1" />
            <path d="M50 35 L50 20 L46 27 Z" fill="#9CA3AF" stroke="#000" strokeWidth="1" />
            <path d="M50 55 L50 40 L46 47 Z" fill="#9CA3AF" stroke="#000" strokeWidth="1" />
            {/* Big Comic Eyes */}
            <path d="M25 60 L45 82 L33 55 Z" fill="#FFF" stroke="#000" strokeWidth="3.5" />
            <path d="M75 60 L55 82 L67 55 Z" fill="#FFF" stroke="#000" strokeWidth="3.5" />
          </svg>
        );
      case '2099':
        return (
          <svg width="220" height="280" viewBox="0 0 100 130" style={{ filter: 'drop-shadow(0 0 20px rgba(6, 182, 212, 0.5))' }}>
            {/* 2099 Mask - Navy Cyber face with aggressive neon red visor crest */}
            <path d="M50 5 C25 5, 12 35, 12 70 C12 105, 30 125, 50 125 C70 125, 88 105, 88 70 C88 35, 75 5, 50 5 Z" fill="#0E1235" stroke="#06B6D4" strokeWidth="2.5" />
            {/* Visor design - Aggressive red spider shape */}
            <path d="M50 35 L40 55 L20 45 L35 70 L48 72 L50 55 L52 72 L65 70 L80 45 L60 55 Z" fill="#F43F5E" stroke="#06B6D4" strokeWidth="1" />
            {/* Cheek detail */}
            <path d="M22 80 L30 90 M78 80 L70 90" stroke="#06B6D4" strokeWidth="1.5" />
          </svg>
        );
      case 'noir':
        return (
          <svg width="220" height="280" viewBox="0 0 100 130" style={{ filter: 'drop-shadow(5px 5px 0px rgba(0,0,0,0.4))' }}>
            {/* Noir Mask - Fabric wrinkles, dark gray cowl with round goggles */}
            <path d="M50 5 C25 5, 12 35, 12 70 C12 105, 30 125, 50 125 C70 125, 88 105, 88 70 C88 35, 75 5, 50 5 Z" fill="#1F2937" stroke="#4B5563" strokeWidth="2.5" />
            {/* Goggle Straps */}
            <path d="M12 60 L30 63 M88 60 L70 63" stroke="#111" strokeWidth="4" />
            {/* Goggles (circular rims with metallic shine) */}
            <circle cx="33" cy="62" r="14" fill="#374151" stroke="#111" strokeWidth="3.5" />
            <circle cx="33" cy="62" r="10" fill="#E5E7EB" />
            <circle cx="67" cy="62" r="14" fill="#374151" stroke="#111" strokeWidth="3.5" />
            <circle cx="67" cy="62" r="10" fill="#E5E7EB" />
            {/* Mask seam */}
            <path d="M50 5 Q50 65, 50 125" fill="none" stroke="#111" strokeWidth="1" strokeDasharray="3 3" />
          </svg>
        );
      default:
        // Classic Suit Mask
        return (
          <svg width="220" height="280" viewBox="0 0 100 130" style={{ filter: 'drop-shadow(5px 5px 0px var(--secondary))' }}>
            {/* Classic Mask - Red face with black web patterns and white eyes */}
            <path d="M50 5 C25 5, 12 35, 12 70 C12 105, 30 125, 50 125 C70 125, 88 105, 88 70 C88 35, 75 5, 50 5 Z" fill="#E63946" stroke="#000" strokeWidth="3.5" />
            {/* Web patterns */}
            <path d="M50 5 Q50 65, 50 125 M12 70 Q50 70, 88 70 M18 45 Q50 55, 82 45 M18 95 Q50 85, 82 95" fill="none" stroke="#000" strokeWidth="1.5" />
            <path d="M25 25 Q50 45, 75 25 M32 115 Q50 105, 68 115" fill="none" stroke="#000" strokeWidth="1.5" />
            {/* Big black framed white eyes */}
            <path d="M24 55 C22 75, 32 82, 46 84 C41 78, 37 68, 33 55 C31 46, 28 44, 24 55 Z" fill="#FFF" stroke="#000" strokeWidth="4" />
            <path d="M76 55 C78 75, 68 82, 54 84 C59 78, 63 68, 67 55 C69 46, 72 44, 76 55 Z" fill="#FFF" stroke="#000" strokeWidth="4" />
          </svg>
        );
    }
  };

  return (
    <header
      id="hero"
      className="section"
      style={{
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        paddingTop: '100px',
        overflow: 'hidden',
        position: 'relative',
      }}
    >
      {/* Background Web pattern layout */}
      <div
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          width: '100%',
          height: '100%',
          opacity: 0.15,
          pointerEvents: 'none',
          backgroundImage: 'radial-gradient(var(--primary) 1px, transparent 0)',
          backgroundSize: '24px 24px',
        }}
      />
      
      {/* Decorative Cityscape Silhouette */}
      <div
        className="city-skyline"
        style={{
          position: 'absolute',
          bottom: 0,
          left: 0,
          width: '100%',
          height: '180px',
          backgroundImage: 'linear-gradient(to top, var(--secondary) 20%, transparent)',
          opacity: 0.35,
          zIndex: 1,
          pointerEvents: 'none',
          maskImage: 'linear-gradient(to top, black 80%, transparent 100%)',
        }}
      />

      <div
        className="container"
        style={{
          position: 'relative',
          zIndex: 5,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          textAlign: 'center',
          gap: '30px',
        }}
      >
        {/* Spider-Sense Indicators */}
        <div
          style={{
            position: 'relative',
            width: '240px',
            height: '280px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            cursor: 'pointer',
          }}
          onMouseEnter={() => {
            triggerSpiderSense();
            setIsHoveringMask(true);
          }}
          onMouseLeave={() => {
            setIsHoveringMask(false);
          }}
          onMouseMove={handleMaskMouseMove}
          onClick={triggerSpiderSense}
        >
          {/* 3D Waldoes (MCU Iron Spider) rendered behind the mask */}
          {currentSuit.id === 'iron' && (
            <svg
              width="480"
              height="480"
              viewBox="-240 -240 480 480"
              style={{
                position: 'absolute',
                top: '50%',
                left: '50%',
                transform: 'translate(-50%, -50%)',
                zIndex: 0,
                pointerEvents: 'none',
                opacity: isHoveringMask ? 1 : 0.4,
                transition: 'opacity 0.35s ease',
              }}
            >
              {renderInteractiveWaldoes()}
            </svg>
          )}
          {/* Glowing Backlight */}
          <div
            style={{
              position: 'absolute',
              width: '180px',
              height: '180px',
              backgroundColor: 'var(--primary)',
              borderRadius: '50%',
              filter: 'blur(40px)',
              opacity: spiderSenseActive ? 0.6 : 0.25,
              transform: spiderSenseActive ? 'scale(1.3)' : 'scale(1)',
              transition: 'all 0.5s ease',
            }}
          />

          {/* Spider-Sense Warning Waves */}
          {spiderSenseActive && (
            <div className="spider-sense-waves">
              <span className="wave w1" />
              <span className="wave w2" />
              <span className="wave w3" />
            </div>
          )}

          {/* Suit Mask SVG */}
          <div style={{ transform: spiderSenseActive ? 'scale(1.05) rotate(' + (Math.random()*4-2) + 'deg)' : 'scale(1)', transition: 'all 0.15s ease' }}>
            {renderSuitMask()}
          </div>
        </div>

        {/* Hero Text */}
        <div style={{ maxWidth: '800px' }}>
          {/* Animated/themed name heading */}
          <h1
            className={`glitch-text ${spiderSenseActive ? 'spider-sense-warn' : ''}`}
            data-text="DASARI HARITEJA"
            style={{
              fontSize: '5.5rem',
              color: 'var(--primary)',
              textShadow: '4px 4px 0px var(--secondary)',
              letterSpacing: '3px',
              lineHeight: '1',
              marginBottom: '10px',
              fontFamily: 'var(--header-font)',
              border: spiderSenseActive ? '3px dashed var(--accent)' : 'none',
              padding: '10px',
            }}
          >
            {currentSuit.id === 'miles' 
              ? 'HARITEJA (BROOKLYN)' 
              : currentSuit.id === '2099' 
                ? 'HARITEJA 2099' 
                : currentSuit.id === 'noir'
                  ? 'HARITEJA NOIR'
                  : currentSuit.id === 'punk'
                    ? 'HARITEJA PUNK'
                    : currentSuit.id === 'iron'
                      ? 'IRON HARITEJA'
                      : 'DASARI HARITEJA'}
          </h1>

          <h3
            style={{
              fontSize: '1.8rem',
              color: 'var(--text-color)',
              letterSpacing: '1px',
              marginBottom: '20px',
              opacity: 0.95,
              fontWeight: 600,
            }}
          >
            Web-Slinging Full-Stack Developer &amp; Vigilante UI Architect
          </h3>

          <p
            style={{
              fontSize: '1.1rem',
              color: 'var(--text-color)',
              maxWidth: '650px',
              margin: '0 auto 40px auto',
              opacity: 0.85,
            }}
          >
            By day, I build robust systems, scale servers, and architect responsive UI frameworks. By night, I patrol the codebase, squash bugs, and swing between tech stacks. 
          </p>
        </div>

        {/* Action Buttons */}
        <div style={{ display: 'flex', gap: '20px', flexWrap: 'wrap', justifyContent: 'center' }}>
          <button
            onClick={triggerSpiderSense}
            className="thwip-target hero-btn primary"
            style={{
              padding: '14px 28px',
              fontSize: '1.2rem',
              fontFamily: 'var(--header-font)',
              backgroundColor: 'var(--primary)',
              color: '#FFF',
              border: 'var(--border-style)',
              boxShadow: 'var(--glow-shadow)',
              cursor: 'pointer',
              borderRadius: 'var(--border-radius)',
              letterSpacing: '1px',
            }}
          >
            TRIGGER SPIDER-SENSE
          </button>
          
          <button
            onClick={(e) => {
              if (onScrollTrigger) {
                onScrollTrigger('origin', e);
              } else {
                const el = document.getElementById('origin');
                if (el) el.scrollIntoView({ behavior: 'smooth' });
              }
            }}
            className="thwip-target hero-btn secondary"
            style={{
              padding: '14px 28px',
              fontSize: '1.2rem',
              fontFamily: 'var(--header-font)',
              backgroundColor: 'var(--card-bg)',
              color: 'var(--text-color)',
              border: 'var(--border-style)',
              boxShadow: 'var(--glow-shadow)',
              cursor: 'pointer',
              borderRadius: 'var(--border-radius)',
              letterSpacing: '1px',
            }}
          >
            READ DOSSIER
          </button>
        </div>

        {/* Scroll Indicator */}
        <div
          onClick={(e) => {
            if (onScrollTrigger) {
              onScrollTrigger('origin', e);
            } else {
              const el = document.getElementById('origin');
              if (el) el.scrollIntoView({ behavior: 'smooth' });
            }
          }}
          className="thwip-target"
          style={{
            marginTop: '50px',
            cursor: 'pointer',
            animation: 'bounce 2s infinite',
            color: 'var(--primary)',
          }}
        >
          <ChevronDown size={32} />
        </div>
      </div>

      <style>{`
        /* Spider Sense wave lines */
        .spider-sense-waves {
          position: absolute;
          width: 100%;
          height: 100%;
          pointer-events: none;
        }
        
        .wave {
          position: absolute;
          border: 4px solid var(--accent);
          border-radius: 50%;
          width: 100%;
          height: 100%;
          top: 0; left: 0;
          opacity: 0;
        }
        
        .w1 { animation: wavePulse 1.2s infinite ease-out; }
        .w2 { animation: wavePulse 1.2s infinite ease-out 0.4s; }
        .w3 { animation: wavePulse 1.2s infinite ease-out 0.8s; }
        
        @keyframes wavePulse {
          0% { transform: scale(0.95); opacity: 0.8; border-color: var(--accent); }
          50% { border-color: var(--primary); }
          100% { transform: scale(1.6); opacity: 0; border-color: var(--primary); }
        }

        @keyframes bounce {
          0%, 20%, 50%, 80%, 100% { transform: translateY(0); }
          40% { transform: translateY(-10px); }
          60% { transform: translateY(-5px); }
        }

        .hero-btn {
          transition: all 0.2s ease;
        }
        .hero-btn:hover {
          transform: translateY(-4px);
        }
        .hero-btn:active {
          transform: translateY(0px);
        }
      `}</style>
    </header>
  );
}
