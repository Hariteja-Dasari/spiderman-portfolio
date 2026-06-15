import React, { useState, useEffect } from 'react';
import CustomCursor from './components/CustomCursor';
import SuitSelector, { SUITS } from './components/SuitSelector';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Origin from './components/Origin';
import WebSkills from './components/WebSkills';
import Projects from './components/Projects';
import Research from './components/Research';
import Contact from './components/Contact';
import SpiderBot from './components/SpiderBot';
import SwingTransition from './components/SwingTransition';

export default function App() {
  const [currentSuit, setCurrentSuit] = useState(SUITS[0]); // Classic Suit as default
  const [isMuted, setIsMuted] = useState(false);
  const [swingTrigger, setSwingTrigger] = useState(0);
  const [isPulling, setIsPulling] = useState(false);
  const [clickCoords, setClickCoords] = useState({ x: window.innerWidth / 2, y: window.innerHeight / 2 });
  const [webShooterPitch, setWebShooterPitch] = useState(1.0);

  // Set the default theme class on mount
  useEffect(() => {
    document.body.classList.add(SUITS[0].suitClass);
    return () => {
      document.body.classList.remove(SUITS[0].suitClass);
    };
  }, []);

  const handleMuteToggle = () => {
    setIsMuted(prev => {
      const newVal = !prev;
      return newVal;
    });
  };

  const triggerScroll = (id, e) => {
    let x = window.innerWidth / 2;
    let y = window.innerHeight / 2;

    if (e && e.clientX !== undefined && e.clientY !== undefined) {
      x = e.clientX;
      y = e.clientY;
    } else if (e && e.currentTarget) {
      const rect = e.currentTarget.getBoundingClientRect();
      x = rect.left + rect.width / 2;
      y = rect.top + rect.height / 2;
    }

    setClickCoords({ x, y });
    setSwingTrigger(prev => prev + 1);
    setIsPulling(true);
    
    // Smooth scroll halfway through the swing (400ms)
    setTimeout(() => {
      const el = document.getElementById(id);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth' });
      }
    }, 400);

    // Reset pulling animation class after 1s
    setTimeout(() => {
      setIsPulling(false);
    }, 1000);
  };

  return (
    <>
      {/* Dynamic Spiderman Swing Transition */}
      <SwingTransition 
        trigger={swingTrigger} 
        clickCoords={clickCoords} 
        currentSuit={currentSuit} 
        isMuted={isMuted} 
        webShooterPitch={webShooterPitch}
      />

      {/* Custom Web-Shooter Cursor */}
      <CustomCursor 
        theme={currentSuit.id} 
        isMuted={isMuted} 
        webShooterPitch={webShooterPitch}
      />

      {/* Navigation Header */}
      <Navbar 
        isMuted={isMuted} 
        onMuteToggle={handleMuteToggle} 
        onScrollTrigger={triggerScroll} 
        webShooterPitch={webShooterPitch}
        onPitchChange={setWebShooterPitch}
      />

      {/* Floating Interactive Spider-Bot Assistant */}
      <SpiderBot 
        currentSuit={currentSuit} 
        isMuted={isMuted} 
        webShooterPitch={webShooterPitch}
      />

      {/* Interactive Wardrobe selector */}
      <SuitSelector currentSuit={currentSuit} onSuitChange={setCurrentSuit} />

      {/* Content wrapper animated during the web pull */}
      <div 
        className={`web-pull-wrapper ${isPulling ? 'web-pull-active' : ''}`}
        style={{
          '--pull-x': `${clickCoords.x}px`,
          '--pull-y': `${clickCoords.y + window.scrollY}px`
        }}
      >
        {/* Hero Section */}
        <Hero currentSuit={currentSuit} onScrollTrigger={triggerScroll} />

        {/* Origin Story Panel Grid */}
        <Origin />

        {/* Web of Skills Diagram */}
        <WebSkills />

        {/* Projects Showcase (Daily Bugle) */}
        <Projects />

        {/* Technical Research Dossier */}
        <Research />

        {/* Contact Projector (Spider-Signal) */}
        <Contact isMuted={isMuted} />

        {/* Footer */}
        <footer
          style={{
            borderTop: 'var(--border-style)',
            backgroundColor: 'var(--secondary)',
            color: '#FFF',
            padding: '40px 0',
            textAlign: 'center',
            fontSize: '0.9rem',
            fontFamily: 'var(--header-font)',
            letterSpacing: '1px',
          }}
        >
          <div className="container">
            <p style={{ marginBottom: '10px' }}>
              &copy; {new Date().getFullYear()} DASARI HARITEJA. SPUN WITH REACT &amp; VANILLA CSS.
            </p>
            <p style={{ opacity: 0.6, fontSize: '0.8rem' }}>
              All characters, themes, and spider-icons are inspired by the web-slinger.
            </p>
          </div>
        </footer>
      </div>
    </>
  );
}
