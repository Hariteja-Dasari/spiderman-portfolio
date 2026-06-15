import React, { useState } from 'react';
import { Layers, Shield, Zap, Flame, Cpu, Scissors, Eye } from 'lucide-react';

const SUITS = [
  {
    id: 'classic',
    name: 'Classic Suit',
    icon: Shield,
    color: '#E63946',
    description: 'Peter Parker\'s iconic comic red & blue suit.',
    suitClass: 'theme-classic',
    motto: 'With great power comes great responsibility!'
  },
  {
    id: 'symbiote',
    name: 'Symbiote Suit',
    icon: Flame,
    color: '#FFFFFF',
    description: 'The organic alien symbiote. Sleek and aggressive.',
    suitClass: 'theme-symbiote',
    motto: 'We are Venom. Feel the dark pulse.'
  },
  {
    id: 'miles',
    name: 'Miles Morales',
    icon: Zap,
    color: '#EF4444',
    description: 'Brooklyn\'s own black & red suit with graffiti styling.',
    suitClass: 'theme-miles',
    motto: 'Anyone can wear the mask. Boom!'
  },
  {
    id: 'iron',
    name: 'Iron Spider',
    icon: Cpu,
    color: '#D97706',
    description: 'Stark-tech armor with mechanical limbs and HUD.',
    suitClass: 'theme-iron',
    motto: 'HUD activated. Stark Tech online.'
  },
  {
    id: 'punk',
    name: 'Spider-Punk',
    icon: Scissors,
    color: '#EC4899',
    description: 'Hobie Brown\'s denim vest, spikes, and guitar riffs.',
    suitClass: 'theme-punk',
    motto: 'Anarchy in the Web! Smash the system!'
  },
  {
    id: '2099',
    name: 'Spider-Man 2099',
    icon: Layers,
    color: '#06B6D4',
    description: 'Miguel O\'Hara\'s futuristic cyberpunk suit.',
    suitClass: 'theme-2099',
    motto: 'Lyla, track the anomaly. Welcome to Neuva York.'
  },
  {
    id: 'noir',
    name: 'Spider-Man Noir',
    icon: Eye,
    color: '#9CA3AF',
    description: 'Peter Parker\'s 1933 vigilante monochrome attire.',
    suitClass: 'theme-noir',
    motto: 'Sometimes we need to face the darkness.'
  }
];

export default function SuitSelector({ currentSuit, onSuitChange }) {
  const [isOpen, setIsOpen] = useState(false);
  const [transitioning, setTransitioning] = useState(false);
  const [hoveredSuit, setHoveredSuit] = useState(null);

  const handleSuitSelect = (suit) => {
    if (suit.id === currentSuit.id || transitioning) return;

    setTransitioning(true);

    // Play swoosh sound
    try {
      const audioCtx = new (window.AudioContext || window.webkitAudioContext)();
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      osc.type = 'sawtooth';
      
      // Sweep frequency up or down based on theme
      osc.frequency.setValueAtTime(120, audioCtx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(1000, audioCtx.currentTime + 0.5);
      
      gain.gain.setValueAtTime(0.1, audioCtx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.01, audioCtx.currentTime + 0.5);
      
      osc.connect(gain);
      gain.connect(audioCtx.destination);
      
      osc.start();
      osc.stop(audioCtx.currentTime + 0.5);
    } catch (err) {}

    // Trigger full screen web sweep, change theme in the middle
    setTimeout(() => {
      // Clean up other suit specific classes and apply new
      SUITS.forEach(s => document.body.classList.remove(s.suitClass));
      
      // Apply clean effect classes
      document.body.classList.remove('scanlines', 'film-grain');
      if (suit.id === '2099' || suit.id === 'iron') {
        document.body.classList.add('scanlines');
      } else if (suit.id === 'noir') {
        document.body.classList.add('film-grain');
      }
      
      document.body.classList.add(suit.suitClass);
      onSuitChange(suit);
    }, 500);

    setTimeout(() => {
      setTransitioning(false);
      setIsOpen(false);
    }, 1000);
  };

  return (
    <>
      {/* Web Sweep Overlay Element */}
      <div className={`web-sweep-overlay ${transitioning ? 'animate' : ''}`}>
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
          {/* Animated SVG spider logo during transition */}
          <svg width="120" height="120" viewBox="0 0 100 100" fill="currentColor">
            <path d="M50 20 C40 20, 35 25, 35 35 C35 45, 40 55, 50 65 C60 55, 65 45, 65 35 C65 25, 60 20, 50 20 Z" />
            <path d="M50 45 C45 35, 20 30, 10 20 C20 32, 40 40, 48 45 Z" />
            <path d="M50 50 C42 45, 15 45, 5 45 C15 50, 38 52, 47 51 Z" />
            <path d="M50 55 C43 55, 12 65, 8 75 C15 70, 38 62, 48 56 Z" />
            {/* Right legs */}
            <path d="M50 45 C55 35, 80 30, 90 20 C80 32, 60 40, 52 45 Z" />
            <path d="M50 50 C58 45, 85 45, 95 45 C85 50, 62 52, 53 51 Z" />
            <path d="M50 55 C57 55, 88 65, 92 75 C85 70, 62 62, 52 56 Z" />
          </svg>
          <span style={{ fontSize: '2rem', marginTop: '1rem', letterSpacing: '2px' }}>
            SWAPPING SUITS...
          </span>
        </div>
      </div>

      {/* Wardrobe Widget Float Container */}
      <div
        className="thwip-target"
        style={{
          position: 'fixed',
          bottom: '30px',
          right: '30px',
          zIndex: 99999,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'flex-end',
        }}
      >
        {/* Info panel when hovering a suit */}
        {hoveredSuit && (
          <div
            style={{
              background: 'var(--card-bg)',
              border: 'var(--border-style)',
              boxShadow: 'var(--glow-shadow)',
              borderRadius: '8px',
              padding: '12px 16px',
              marginBottom: '15px',
              width: '280px',
              color: 'var(--text-color)',
              animation: 'fadeInUp 0.2s ease-out forwards',
              fontFamily: 'var(--body-font)',
            }}
          >
            <h4 style={{ color: hoveredSuit.color, fontSize: '1.2rem', fontFamily: 'var(--header-font)', letterSpacing: '1px' }}>
              {hoveredSuit.name}
            </h4>
            <p style={{ fontSize: '0.85rem', margin: '4px 0 8px 0', opacity: 0.9 }}>
              {hoveredSuit.description}
            </p>
            <div
              style={{
                fontStyle: 'italic',
                fontSize: '0.8rem',
                borderLeft: `3px solid ${hoveredSuit.color}`,
                paddingLeft: '8px',
                opacity: 0.8,
              }}
            >
              "{hoveredSuit.motto}"
            </div>
          </div>
        )}

        {/* Suit Options list */}
        {isOpen && (
          <div
            style={{
              display: 'flex',
              flexDirection: 'column',
              gap: '12px',
              marginBottom: '15px',
              animation: 'slideUp 0.3s cubic-bezier(0.175, 0.885, 0.32, 1.275) forwards',
            }}
          >
            {SUITS.map((suit) => {
              const Icon = suit.icon;
              const isSelected = suit.id === currentSuit.id;

              return (
                <button
                  key={suit.id}
                  onClick={() => handleSuitSelect(suit)}
                  onMouseEnter={() => setHoveredSuit(suit)}
                  onMouseLeave={() => setHoveredSuit(null)}
                  style={{
                    width: '50px',
                    height: '50px',
                    borderRadius: '50%',
                    backgroundColor: isSelected ? 'var(--primary)' : 'var(--card-bg)',
                    border: 'var(--border-style)',
                    boxShadow: isSelected ? '0 0 15px var(--primary)' : 'var(--glow-shadow)',
                    color: isSelected ? '#fff' : 'var(--text-color)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    cursor: 'pointer',
                    transform: isSelected ? 'scale(1.15)' : 'scale(1)',
                    transition: 'all 0.2s ease',
                  }}
                >
                  <Icon size={22} style={{ color: isSelected ? '#fff' : suit.color }} />
                </button>
              );
            })}
          </div>
        )}

        {/* Master Selector Button */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          style={{
            width: '65px',
            height: '65px',
            borderRadius: '50%',
            backgroundColor: 'var(--primary)',
            border: 'var(--border-style)',
            boxShadow: 'var(--glow-shadow)',
            color: '#fff',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            cursor: 'pointer',
            position: 'relative',
            outline: 'none',
          }}
        >
          {/* Animated Spider Icon inside the trigger button */}
          <svg
            width="32"
            height="32"
            viewBox="0 0 100 100"
            fill="currentColor"
            style={{
              transform: isOpen ? 'rotate(180deg)' : 'rotate(0deg)',
              transition: 'transform 0.4s ease',
            }}
          >
            <path d="M50 15 C42 15, 38 22, 38 32 C38 42, 42 50, 50 60 C58 50, 62 42, 62 32 C62 22, 58 15, 50 15 Z" />
            <path d="M50 40 C46 32, 25 25, 15 15" stroke="currentColor" strokeWidth="4" fill="none" strokeLinecap="round" />
            <path d="M50 45 C44 42, 20 42, 10 42" stroke="currentColor" strokeWidth="4" fill="none" strokeLinecap="round" />
            <path d="M50 50 C44 48, 18 58, 12 68" stroke="currentColor" strokeWidth="4" fill="none" strokeLinecap="round" />
            <path d="M50 40 C54 32, 75 25, 85 15" stroke="currentColor" strokeWidth="4" fill="none" strokeLinecap="round" />
            <path d="M50 45 C56 42, 80 42, 90 42" stroke="currentColor" strokeWidth="4" fill="none" strokeLinecap="round" />
            <path d="M50 50 C56 48, 82 58, 88 68" stroke="currentColor" strokeWidth="4" fill="none" strokeLinecap="round" />
          </svg>

          {/* Badge indicator */}
          <span
            style={{
              position: 'absolute',
              top: '-3px',
              left: '-3px',
              backgroundColor: 'var(--accent)',
              border: '2px solid #000',
              borderRadius: '50%',
              width: '20px',
              height: '20px',
              fontSize: '10px',
              fontWeight: 'bold',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              boxShadow: '1px 1px 0px #000',
              color: '#000',
            }}
          >
            7
          </span>
        </button>
      </div>

      <style>{`
        @keyframes fadeInUp {
          from { opacity: 0; transform: translateY(10px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes slideUp {
          from { opacity: 0; transform: translateY(20px) scale(0.8); }
          to { opacity: 1; transform: translateY(0) scale(1); }
        }
      `}</style>
    </>
  );
}
export { SUITS };
