import React, { useState, useEffect } from 'react';
import { Menu, X, Volume2, VolumeX, Shield } from 'lucide-react';

export default function Navbar({ isMuted, onMuteToggle, onScrollTrigger, webShooterPitch, onPitchChange }) {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [showSlider, setShowSlider] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id, e) => {
    setIsOpen(false);
    if (onScrollTrigger) {
      onScrollTrigger(id, e);
    } else {
      const element = document.getElementById(id);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
      }
    }
  };

  return (
    <nav
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        width: '100%',
        zIndex: 9999,
        backgroundColor: scrolled ? 'var(--card-bg)' : 'transparent',
        borderBottom: scrolled ? 'var(--border-style)' : 'none',
        boxShadow: scrolled ? 'var(--glow-shadow)' : 'none',
        padding: scrolled ? '12px 0' : '20px 0',
        transition: 'all 0.3s ease',
      }}
    >
      <div
        className="container"
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
        }}
      >
        {/* Brand Logo - Spiderman Mask / Shield */}
        <div
          className="thwip-target"
          onClick={(e) => scrollToSection('hero', e)}
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '10px',
            fontFamily: 'var(--header-font)',
            fontSize: '1.8rem',
            color: 'var(--primary)',
            textShadow: '2px 2px 0 var(--secondary)',
            cursor: 'pointer',
            userSelect: 'none',
          }}
        >
          <Shield size={28} style={{ color: 'var(--primary)', filter: 'drop-shadow(1px 1px 0px var(--secondary))' }} />
          <span>SPIDER-DEV</span>
        </div>

        {/* Desktop Navigation */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '30px',
          }}
        >
          <ul
            style={{
              display: 'flex',
              listStyle: 'none',
              gap: '25px',
              fontFamily: 'var(--header-font)',
              fontSize: '1.2rem',
              letterSpacing: '1px',
            }}
            className="desktop-menu"
          >
            {['origin', 'skills', 'projects', 'research', 'contact'].map((item) => (
              <li key={item}>
                <a
                  onClick={(e) => scrollToSection(item, e)}
                  className="nav-link thwip-target"
                  style={{
                    color: 'var(--text-color)',
                    textDecoration: 'none',
                    cursor: 'pointer',
                    position: 'relative',
                    padding: '5px 0',
                  }}
                >
                  {item.toUpperCase()}
                  {/* Hover Web line animation */}
                  <span className="nav-web-line" />
                </a>
              </li>
            ))}
          </ul>

          {/* Sound Control Widget (Mute Button + Hover Pitch Slider) */}
          <div
            onMouseEnter={() => setShowSlider(true)}
            onMouseLeave={() => setShowSlider(false)}
            style={{
              position: 'relative',
              display: 'flex',
              alignItems: 'center',
              gap: '8px',
            }}
          >
            <button
              onClick={onMuteToggle}
              className="thwip-target"
              style={{
                background: 'none',
                border: 'none',
                cursor: 'pointer',
                color: 'var(--text-color)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                padding: '6px',
                borderRadius: '50%',
                backgroundColor: 'var(--web-color)',
              }}
              title={isMuted ? 'Unmute Web Shooters' : 'Mute Web Shooters'}
            >
              {isMuted ? <VolumeX size={20} /> : <Volume2 size={20} />}
            </button>

            {/* Holographic Pitch range slider */}
            {showSlider && (
              <div
                style={{
                  position: 'absolute',
                  right: '100%',
                  top: '50%',
                  transform: 'translateY(-50%)',
                  marginRight: '12px',
                  backgroundColor: 'var(--card-bg)',
                  border: 'var(--border-style)',
                  borderRadius: '6px',
                  padding: '6px 12px',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '10px',
                  boxShadow: 'var(--glow-shadow)',
                  animation: 'fadeInLeft 0.2s cubic-bezier(0.25, 1, 0.5, 1) forwards',
                  zIndex: 100000,
                  whiteSpace: 'nowrap',
                }}
              >
                <span style={{ fontSize: '0.75rem', fontFamily: 'var(--header-font)', color: 'var(--primary)', letterSpacing: '1px' }}>
                  PITCH:
                </span>
                <input
                  type="range"
                  min="0.5"
                  max="2.0"
                  step="0.1"
                  value={webShooterPitch}
                  onChange={(e) => onPitchChange(parseFloat(e.target.value))}
                  style={{
                    width: '75px',
                    cursor: 'pointer',
                    accentColor: 'var(--primary)',
                  }}
                />
                <span style={{ fontSize: '0.75rem', fontWeight: 'bold', minWidth: '30px', textAlign: 'center', color: 'var(--text-color)' }}>
                  {webShooterPitch.toFixed(1)}x
                </span>
              </div>
            )}
          </div>

          {/* Mobile Menu Toggle */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="thwip-target mobile-menu-btn"
            style={{
              background: 'none',
              border: 'none',
              cursor: 'pointer',
              color: 'var(--text-color)',
              display: 'none',
            }}
          >
            {isOpen ? <X size={26} /> : <Menu size={26} />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {isOpen && (
        <div
          style={{
            position: 'absolute',
            top: '100%',
            left: 0,
            width: '100%',
            backgroundColor: 'var(--card-bg)',
            borderBottom: 'var(--border-style)',
            padding: '20px 0',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: '20px',
            boxShadow: '0 4px 10px rgba(0,0,0,0.15)',
            animation: 'slideDownNav 0.25s ease-out forwards',
          }}
        >
          {['origin', 'skills', 'projects', 'research', 'contact'].map((item) => (
            <a
              key={item}
              onClick={(e) => scrollToSection(item, e)}
              style={{
                fontFamily: 'var(--header-font)',
                fontSize: '1.5rem',
                color: 'var(--text-color)',
                textDecoration: 'none',
                cursor: 'pointer',
                letterSpacing: '1px',
              }}
              className="thwip-target"
            >
              {item.toUpperCase()}
            </a>
          ))}
        </div>
      )}

      <style>{`
        .nav-link:hover {
          color: var(--primary) !important;
        }
        .nav-web-line {
          position: absolute;
          bottom: 0;
          left: 0;
          width: 0;
          height: 2px;
          background-color: var(--primary);
          transition: width 0.3s ease;
        }
        .nav-link:hover .nav-web-line {
          width: 100%;
        }
        
        @keyframes slideDownNav {
          from { transform: translateY(-10px); opacity: 0; }
          to { transform: translateY(0); opacity: 1; }
        }

        @keyframes fadeInLeft {
          from { opacity: 0; transform: translateY(-50%) translateX(12px); }
          to { opacity: 1; transform: translateY(-50%) translateX(0); }
        }

        @media (max-width: 768px) {
          .desktop-menu {
            display: none !important;
          }
          .mobile-menu-btn {
            display: block !important;
          }
        }
      `}</style>
    </nav>
  );
}
