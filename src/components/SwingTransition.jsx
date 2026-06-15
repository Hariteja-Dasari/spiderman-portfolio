import React, { useEffect, useState } from 'react';

export default function SwingTransition({ trigger, clickCoords, currentSuit, isMuted, webShooterPitch }) {
  const [active, setActive] = useState(false);
  const [phase, setPhase] = useState('idle'); // idle -> drop -> shoot -> pull -> exit
  const [windowSize, setWindowSize] = useState({ width: window.innerWidth, height: window.innerHeight });
  const [scrollY, setScrollY] = useState(0);
  const [initialScrollY, setInitialScrollY] = useState(0);

  // Handle Window Resize
  useEffect(() => {
    const handleResize = () => {
      setWindowSize({ width: window.innerWidth, height: window.innerHeight });
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  // Handle Transition Phases & Sound Synth
  useEffect(() => {
    if (trigger) {
      setActive(true);
      setPhase('drop');
      setInitialScrollY(window.scrollY);
      setScrollY(window.scrollY);

      // Scroll listener during animation to maintain physical cohesion
      const handleScroll = () => {
        setScrollY(window.scrollY);
      };
      window.addEventListener('scroll', handleScroll);

      // Play drop sound (deep synthetic whoosh)
      if (!isMuted) {
        try {
          const audioCtx = new (window.AudioContext || window.webkitAudioContext)();
          const osc = audioCtx.createOscillator();
          const gain = audioCtx.createGain();
          osc.type = 'triangle';
          osc.frequency.setValueAtTime(450 * webShooterPitch, audioCtx.currentTime);
          osc.frequency.exponentialRampToValueAtTime(120 * webShooterPitch, audioCtx.currentTime + 0.3);
          gain.gain.setValueAtTime(0.15, audioCtx.currentTime);
          gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + 0.35);
          osc.connect(gain);
          gain.connect(audioCtx.destination);
          osc.start();
          osc.stop(audioCtx.currentTime + 0.35);
        } catch (err) {}
      }

      // Phase 2: Shoot web down (at 200ms)
      const shootTimer = setTimeout(() => {
        setPhase('shoot');
        // Play high-fidelity "THWIP" sound with white-noise bandpass filter
        if (!isMuted) {
          try {
            const audioCtx = new (window.AudioContext || window.webkitAudioContext)();
            
            // Noise buffer for the burst
            const bufferSize = audioCtx.sampleRate * 0.15;
            const buffer = audioCtx.createBuffer(1, bufferSize, audioCtx.sampleRate);
            const data = buffer.getChannelData(0);
            for (let i = 0; i < bufferSize; i++) {
              data[i] = Math.random() * 2 - 1;
            }
            const noise = audioCtx.createBufferSource();
            noise.buffer = buffer;

            // Bandpass filter to sculpt the sound
            const filter = audioCtx.createBiquadFilter();
            filter.type = 'bandpass';
            filter.frequency.setValueAtTime(1600 * webShooterPitch, audioCtx.currentTime);
            filter.frequency.exponentialRampToValueAtTime(800 * webShooterPitch, audioCtx.currentTime + 0.12);
            filter.Q.value = 4.0;

            const gain = audioCtx.createGain();
            gain.gain.setValueAtTime(0.12, audioCtx.currentTime);
            gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + 0.15);

            noise.connect(filter);
            filter.connect(gain);
            gain.connect(audioCtx.destination);
            noise.start();
            noise.stop(audioCtx.currentTime + 0.15);

            // Sine pop for attachment punch
            const osc = audioCtx.createOscillator();
            const oscGain = audioCtx.createGain();
            osc.type = 'sine';
            osc.frequency.setValueAtTime(900 * webShooterPitch, audioCtx.currentTime);
            osc.frequency.exponentialRampToValueAtTime(320 * webShooterPitch, audioCtx.currentTime + 0.1);
            oscGain.gain.setValueAtTime(0.08, audioCtx.currentTime);
            oscGain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + 0.1);
            osc.connect(oscGain);
            oscGain.connect(audioCtx.destination);
            osc.start();
            osc.stop(audioCtx.currentTime + 0.1);
          } catch (err) {}
        }
      }, 200);

      // Phase 3: Pull screen up (at 450ms)
      const pullTimer = setTimeout(() => {
        setPhase('pull');
        // Play heavy mechanical sliding/tensional sound
        if (!isMuted) {
          try {
            const audioCtx = new (window.AudioContext || window.webkitAudioContext)();
            const osc = audioCtx.createOscillator();
            const gain = audioCtx.createGain();
            osc.type = 'sawtooth';
            osc.frequency.setValueAtTime(85 * webShooterPitch, audioCtx.currentTime);
            osc.frequency.linearRampToValueAtTime(280 * webShooterPitch, audioCtx.currentTime + 0.5);
            gain.gain.setValueAtTime(0.1, audioCtx.currentTime);
            gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + 0.55);
            osc.connect(gain);
            gain.connect(audioCtx.destination);
            osc.start();
            osc.stop(audioCtx.currentTime + 0.55);
          } catch (err) {}
        }
      }, 420);

      // Phase 4: Exit and clean up (at 1000ms)
      const exitTimer = setTimeout(() => {
        setActive(false);
        setPhase('idle');
        window.removeEventListener('scroll', handleScroll);
      }, 1000);

      return () => {
        clearTimeout(shootTimer);
        clearTimeout(pullTimer);
        clearTimeout(exitTimer);
        window.removeEventListener('scroll', handleScroll);
      };
    }
  }, [trigger, isMuted, webShooterPitch]);

  if (!active) return null;

  // Spiderman base position in viewport
  const spideyX = windowSize.width / 2;
  const spideyY = phase === 'pull' ? 65 : 120; // tucks upward slightly during pull

  // Viewport clicked target coordinates (adjusting for scrolling element)
  const targetX = clickCoords?.x ?? windowSize.width / 2;
  const clickYOffset = scrollY - initialScrollY;
  const targetY = (clickCoords?.y ?? windowSize.height / 2) - clickYOffset;

  // Vector math for Spiderman shooting wrist orientation
  const shoulderX = 14; 
  const shoulderY = 0; 
  const dx = targetX - (spideyX + shoulderX);
  const dy = targetY - (spideyY + shoulderY);
  const angleRad = Math.atan2(dy, dx);
  const angleDeg = angleRad * (180 / Math.PI);

  // Rotation of head towards target (constrained)
  const targetHeadAngle = Math.max(-40, Math.min(40, angleDeg - 90));

  // Dynamic arm length based on tension state
  const isPullPhase = phase === 'pull';
  const armLen = isPullPhase ? 18 : 45; // Contracts when pulling

  // Wrist coordinates (where the web shooter exits)
  const wristX = shoulderX + armLen * Math.cos(angleRad);
  const wristY = shoulderY + armLen * Math.sin(angleRad);

  // Quadratic Bezier control point for the right arm elbow to make it look organic
  const elbowX = shoulderX + (armLen * 0.55) * Math.cos(angleRad - (isPullPhase ? 0.8 : 0.15));
  const elbowY = shoulderY + (armLen * 0.55) * Math.sin(angleRad - (isPullPhase ? 0.8 : 0.15));

  const suitId = currentSuit?.id ?? 'classic';

  return (
    <div
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        width: '100vw',
        height: '100vh',
        pointerEvents: 'none',
        zIndex: 999999,
        overflow: 'hidden',
      }}
    >
      <svg width="100%" height="100%" style={{ position: 'absolute', top: 0, left: 0 }}>
        <defs>
          {/* Custom Shading Gradients */}
          <linearGradient id="spidey-red-grad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#FF2E4C" />
            <stop offset="60%" stopColor="#D91E36" />
            <stop offset="100%" stopColor="#7E0013" />
          </linearGradient>
          <linearGradient id="spidey-blue-grad" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#3E8CFF" />
            <stop offset="50%" stopColor="#1E52C2" />
            <stop offset="100%" stopColor="#0B2366" />
          </linearGradient>
          
          {/* Symbiote Gradients */}
          <linearGradient id="symbiote-black" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#252932" />
            <stop offset="40%" stopColor="#111317" />
            <stop offset="100%" stopColor="#040405" />
          </linearGradient>

          {/* Miles Morales Gradients */}
          <linearGradient id="miles-black" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#1C1D21" />
            <stop offset="60%" stopColor="#0E0E10" />
            <stop offset="100%" stopColor="#030304" />
          </linearGradient>
          <linearGradient id="miles-red" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#FF2A35" />
            <stop offset="100%" stopColor="#8A0009" />
          </linearGradient>

          {/* Infinity War Iron Spider Gradients */}
          <linearGradient id="iron-crimson" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#FF1E30" />
            <stop offset="50%" stopColor="#B20F1C" />
            <stop offset="100%" stopColor="#5E0007" />
          </linearGradient>
          <linearGradient id="iron-navy" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#2A4373" />
            <stop offset="70%" stopColor="#12203D" />
            <stop offset="100%" stopColor="#060C1B" />
          </linearGradient>
          <linearGradient id="iron-gold" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#FFE054" />
            <stop offset="50%" stopColor="#D4A017" />
            <stop offset="100%" stopColor="#805C00" />
          </linearGradient>

          {/* Spider-Punk Gradients */}
          <linearGradient id="punk-denim" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#5575B5" />
            <stop offset="60%" stopColor="#2E4575" />
            <stop offset="100%" stopColor="#1A2744" />
          </linearGradient>

          {/* Spider-Man 2099 Gradients */}
          <linearGradient id="cyber-blue" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#0D1E4A" />
            <stop offset="50%" stopColor="#060924" />
            <stop offset="100%" stopColor="#02030A" />
          </linearGradient>

          {/* Spider-Man Noir Gradients */}
          <linearGradient id="noir-charcoal" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#4B4E54" />
            <stop offset="65%" stopColor="#252629" />
            <stop offset="100%" stopColor="#0F1012" />
          </linearGradient>

          {/* Web mesh pattern for suits texture */}
          <pattern id="web-grid" width="10" height="10" patternUnits="userSpaceOnUse">
            <path d="M 10 0 L 0 0 0 10" fill="none" stroke="rgba(0,0,0,0.15)" strokeWidth="0.5" />
          </pattern>

          {/* Cyber HUD Glow filter */}
          <filter id="cyan-glow" x="-20%" y="-20%" width="140%" height="140%">
            <feGaussianBlur stdDeviation="3" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        {/* 1. Hanging Web Rope (from top center down to Spiderman's left arm) */}
        <line
          x1="50%"
          y1="0"
          x2={spideyX - 14}
          y2={spideyY - 30}
          stroke="#FFFFFF"
          strokeWidth="2.5"
          strokeDasharray="4 2"
          opacity={phase !== 'idle' ? 0.75 : 0}
          style={{
            filter: 'drop-shadow(0 0 2px rgba(255,255,255,0.8))',
            transition: 'all 0.15s ease-out'
          }}
        />

        {/* 2. Web Splat Impact Effect on Click Target */}
        {(phase === 'shoot' || phase === 'pull') && (
          <g transform={`translate(${targetX}, ${targetY})`}>
            {/* Sticky webbing web lines radiating outward */}
            <path
              d="M0,0 L-22,-18 M0,0 L24,16 M0,0 L-18,22 M0,0 L16,-24 M0,0 L0,-30 M0,0 L0,30 M0,0 L-30,0 M0,0 L30,0"
              stroke="#FFFFFF"
              strokeWidth="2"
              opacity="0.85"
              className="web-splat-threads"
            />
            {/* Concentric expanding elastic rings */}
            <circle cx="0" cy="0" r="8" fill="none" stroke="#FFFFFF" strokeWidth="2.5" className="web-splat-ring r1" />
            <circle cx="0" cy="0" r="18" fill="none" stroke="#FFFFFF" strokeWidth="1.8" className="web-splat-ring r2" />
            <circle cx="0" cy="0" r="28" fill="none" stroke="#FFFFFF" strokeWidth="1" className="web-splat-ring r3" />
            {/* Spraying sticky particles */}
            <g className="web-splat-particles">
              <circle cx="-16" cy="-14" r="2.5" fill="#FFF" />
              <circle cx="15" cy="18" r="3" fill="#FFF" />
              <circle cx="-20" cy="10" r="2" fill="#FFF" />
              <circle cx="18" cy="-12" r="2.5" fill="#FFF" />
              <circle cx="5" cy="-24" r="2" fill="#FFF" />
            </g>
          </g>
        )}

        {/* 3. The Web line shot directly to click coordinate */}
        {(phase === 'shoot' || phase === 'pull') && (
          <line
            x1={spideyX + wristX}
            y1={spideyY + wristY}
            x2={phase === 'pull' ? spideyX + wristX : targetX}
            y2={phase === 'pull' ? spideyY + wristY : targetY}
            stroke="#FFFFFF"
            strokeWidth="4"
            strokeLinecap="round"
            strokeDasharray={phase === 'pull' ? 'none' : '8 3'}
            style={{
              filter: 'drop-shadow(0 0 6px rgba(255, 255, 255, 0.95))',
              transition: phase === 'pull' ? 'all 0.5s cubic-bezier(0.25, 1, 0.5, 1)' : 'none',
            }}
          />
        )}

        {/* 4. Realistic Spiderman Rig */}
        <g className={`spidey-puller-${phase}`} style={{ transformOrigin: '50% 120px' }}>
          {/* Inner rotation rig focused towards the clicked coordinate */}
          <g transform={`translate(${spideyX}, ${spideyY})`}>
            
            {/* ============================================================== */}
            {/* WALDO LIMBS (Infinity War Iron Spider Exclusive) */}
            {/* ============================================================== */}
            {suitId === 'iron' && (
              <g>
                {/* Waldo Upper Left */}
                <path
                  d="M-5,-10 C-40,-50 -120,-80 -220,-40"
                  fill="none"
                  stroke="url(#iron-gold-grad)"
                  strokeWidth="5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  style={{
                    filter: 'drop-shadow(0 0 5px rgba(212, 160, 23, 0.6))',
                    transition: 'all 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275)',
                    transformOrigin: '0px 0px',
                    transform: phase === 'pull' ? 'scale(1) rotate(-5deg)' : 'scale(0.3) rotate(-35deg)',
                    opacity: phase === 'pull' ? 1 : 0
                  }}
                />
                <circle cx="-220" cy="-40" r="3.5" fill="#FFE054" style={{ transition: 'opacity 0.4s', opacity: phase === 'pull' ? 1 : 0 }} />

                {/* Waldo Upper Right */}
                <path
                  d="M5,-10 C40,-50 120,-80 220,-40"
                  fill="none"
                  stroke="url(#iron-gold-grad)"
                  strokeWidth="5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  style={{
                    filter: 'drop-shadow(0 0 5px rgba(212, 160, 23, 0.6))',
                    transition: 'all 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275)',
                    transformOrigin: '0px 0px',
                    transform: phase === 'pull' ? 'scale(1) rotate(5deg)' : 'scale(0.3) rotate(35deg)',
                    opacity: phase === 'pull' ? 1 : 0
                  }}
                />
                <circle cx="220" cy="-40" r="3.5" fill="#FFE054" style={{ transition: 'opacity 0.4s', opacity: phase === 'pull' ? 1 : 0 }} />

                {/* Waldo Lower Left */}
                <path
                  d="M-5,10 C-45,30 -110,60 -180,120"
                  fill="none"
                  stroke="url(#iron-gold-grad)"
                  strokeWidth="5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  style={{
                    filter: 'drop-shadow(0 0 5px rgba(212, 160, 23, 0.6))',
                    transition: 'all 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275)',
                    transformOrigin: '0px 0px',
                    transform: phase === 'pull' ? 'scale(1)' : 'scale(0.3) rotate(-20deg)',
                    opacity: phase === 'pull' ? 1 : 0
                  }}
                />
                <circle cx="-180" cy="120" r="3.5" fill="#FFE054" style={{ transition: 'opacity 0.4s', opacity: phase === 'pull' ? 1 : 0 }} />

                {/* Waldo Lower Right */}
                <path
                  d="M5,10 C45,30 110,60 180,120"
                  fill="none"
                  stroke="url(#iron-gold-grad)"
                  strokeWidth="5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  style={{
                    filter: 'drop-shadow(0 0 5px rgba(212, 160, 23, 0.6))',
                    transition: 'all 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275)',
                    transformOrigin: '0px 0px',
                    transform: phase === 'pull' ? 'scale(1)' : 'scale(0.3) rotate(20deg)',
                    opacity: phase === 'pull' ? 1 : 0
                  }}
                />
                <circle cx="180" cy="120" r="3.5" fill="#FFE054" style={{ transition: 'opacity 0.4s', opacity: phase === 'pull' ? 1 : 0 }} />
              </g>
            )}

            {/* ============================================================== */}
            {/* SPIDERMAN BODY RIG (Gradually customizable per suit) */}
            {/* ============================================================== */}

            {/* 1. Left Arm (Hanging on rope - going straight up) */}
            <g>
              <path
                d="M-15 -6 Q-26 -35 0 -60"
                fill="none"
                stroke={
                  suitId === 'symbiote' ? 'url(#symbiote-black)' :
                  suitId === 'miles' ? 'url(#miles-black)' :
                  suitId === 'iron' ? 'url(#iron-crimson)' :
                  suitId === '2099' ? 'url(#cyber-blue)' :
                  suitId === 'noir' ? 'url(#noir-charcoal)' : 'url(#spidey-red-grad)'
                }
                strokeWidth="7"
                strokeLinecap="round"
              />
              {/* Shoulder joints and suit color breaks */}
              {suitId !== 'symbiote' && suitId !== 'noir' && (
                <path d="M-15 -6 Q-22 -24 -14 -32" fill="none" stroke={suitId === 'miles' ? '#EF4444' : suitId === 'iron' ? 'url(#iron-navy)' : 'url(#spidey-blue-grad)'} strokeWidth="6" strokeLinecap="round" />
              )}
            </g>

            {/* 2. Crouched/Tucked Legs */}
            <g>
              {/* Left Leg */}
              <path
                d="M-8 12 Q-22 28 -14 36 Q-4 18 -2 12"
                fill={
                  suitId === 'symbiote' ? 'url(#symbiote-black)' :
                  suitId === 'miles' ? 'url(#miles-black)' :
                  suitId === 'iron' ? 'url(#iron-navy)' :
                  suitId === '2099' ? 'url(#cyber-blue)' :
                  suitId === 'noir' ? 'url(#noir-charcoal)' : 'url(#spidey-blue-grad)'
                }
                stroke="#000"
                strokeWidth="1.5"
              />
              {/* Boots for Classic/Miles/Iron/Punk */}
              {['classic', 'miles', 'iron', 'punk'].includes(suitId) && (
                <path
                  d="M-19 23 Q-22 28 -14 36 Q-10 26 -12 21"
                  fill={suitId === 'miles' ? 'url(#miles-red)' : suitId === 'iron' ? 'url(#iron-crimson)' : 'url(#spidey-red-grad)'}
                  stroke="#000"
                  strokeWidth="1.2"
                />
              )}

              {/* Right Leg */}
              <path
                d="M8 12 Q22 28 14 36 Q4 18 2 12"
                fill={
                  suitId === 'symbiote' ? 'url(#symbiote-black)' :
                  suitId === 'miles' ? 'url(#miles-black)' :
                  suitId === 'iron' ? 'url(#iron-navy)' :
                  suitId === '2099' ? 'url(#cyber-blue)' :
                  suitId === 'noir' ? 'url(#noir-charcoal)' : 'url(#spidey-blue-grad)'
                }
                stroke="#000"
                strokeWidth="1.5"
              />
              {['classic', 'miles', 'iron', 'punk'].includes(suitId) && (
                <path
                  d="M19 23 Q22 28 14 36 Q10 26 12 21"
                  fill={suitId === 'miles' ? 'url(#miles-red)' : suitId === 'iron' ? 'url(#iron-crimson)' : 'url(#spidey-red-grad)'}
                  stroke="#000"
                  strokeWidth="1.2"
                />
              )}

              {/* Punk Converse sneakers */}
              {suitId === 'punk' && (
                <g>
                  <ellipse cx="-13" cy="35" rx="5" ry="3" fill="#FFF" stroke="#000" />
                  <ellipse cx="13" cy="35" rx="5" ry="3" fill="#FFF" stroke="#000" />
                </g>
              )}
            </g>

            {/* 3. Detailed Muscular Torso */}
            <g>
              {/* Backing muscle silhouette */}
              <path
                d="M -16 -12 C -20 8, -9 18, 0 18 C 9 18, 20 8, 16 -12 Z"
                fill={
                  suitId === 'symbiote' ? 'url(#symbiote-black)' :
                  suitId === 'miles' ? 'url(#miles-black)' :
                  suitId === 'iron' ? 'url(#iron-crimson)' :
                  suitId === '2099' ? 'url(#cyber-blue)' :
                  suitId === 'noir' ? 'url(#noir-charcoal)' : 'url(#spidey-red-grad)'
                }
                stroke="#000"
                strokeWidth="2.5"
              />

              {/* Blue Suit side highlights */}
              {suitId === 'classic' && (
                <path d="M-16 -10 Q-11 -4 -12 8 L-8 15 Q0 18 8 15 L12 8 Q11 -4 16 -10 Z" fill="url(#spidey-blue-grad)" stroke="#000" strokeWidth="1.5" />
              )}
              {suitId === 'punk' && (
                // Punk Denim Vest Overlay
                <g>
                  <path d="M-17 -11 C-18 2, -12 12, 0 12 C12 12, 18 2, 17 -11 Z" fill="url(#punk-denim)" stroke="#000" strokeWidth="2" />
                  <path d="M-15 -11 L-5 -3 L-5 -11 M15 -11 L5 -3 L5 -11" fill="none" stroke="#000" strokeWidth="2" /> {/* Vest collars */}
                  <circle cx="-10" cy="-2" r="1.5" fill="#FFE054" />
                  <circle cx="10" cy="-2" r="1.5" fill="#FFE054" />
                </g>
              )}
              {suitId === 'iron' && (
                // Iron navy gold accented plates
                <g>
                  <path d="M-15 -8 Q-9 0 -10 10 L-6 16 Q0 18 6 16 L10 10 Q9 0 15 -8 Z" fill="url(#iron-navy)" stroke="url(#iron-gold-grad)" strokeWidth="1.2" />
                </g>
              )}
              {suitId === 'noir' && (
                // Double breasted trench vest buttons
                <g>
                  <line x1="-10" y1="-10" x2="10" y2="10" stroke="#000" strokeWidth="1.5" opacity="0.4" />
                  <circle cx="-5" cy="-4" r="2" fill="#111" />
                  <circle cx="5" cy="-4" r="2" fill="#111" />
                  <circle cx="-5" cy="4" r="2" fill="#111" />
                  <circle cx="5" cy="4" r="2" fill="#111" />
                </g>
              )}

              {/* Chest muscular contours (shading overlay) */}
              {suitId !== 'symbiote' && (
                <path d="M-10 -4 C-5 -1, 5 -1, 10 -4 M-12 3 C-6 6, 6 6, 12 3 M-6 10 C-3 12, 3 12, 6 10" fill="none" stroke="rgba(0,0,0,0.3)" strokeWidth="1.5" />
              )}

              {/* Web details pattern overlay */}
              {['classic', 'punk'].includes(suitId) && (
                <g opacity="0.4">
                  <path d="M-16 -12 Q0 -6 16 -12 M-18 -2 Q0 3 18 -2 M-14 8 Q0 12 14 8" fill="none" stroke="#000" strokeWidth="1" />
                  <path d="M0 -15 L0 18 M-8 -14 L-4 17 M8 -14 L4 17" fill="none" stroke="#000" strokeWidth="1" />
                </g>
              )}

              {/* ============================================================== */}
              {/* EMBLEMS (Customized per suit) */}
              {/* ============================================================== */}
              {suitId === 'classic' && (
                <g transform="translate(0, -4) scale(0.65)" fill="#000">
                  <ellipse cx="0" cy="0" rx="3.5" ry="5.5" />
                  {/* Legs */}
                  <path d="M-2 -3 C-8 -8, -12 -5, -12 2 M2 -3 C8 -8, 12 -5, 12 2 M-3 1 C-8 6, -10 12, -7 18 M3 1 C8 6, 10 12, 7 18" stroke="#000" strokeWidth="2.2" fill="none" strokeLinecap="round" />
                </g>
              )}
              {suitId === 'symbiote' && (
                // Massive white organic symbiote spider emblem
                <g transform="translate(0, -2) scale(0.95)" fill="#FFF">
                  <path d="M0 -10 C-4 -6, -12 -12, -18 -8 C-12 -6, -6 -2, 0 8 C6 -2, 12 -6, 18 -8 C12 -12, 4 -6, 0 -10 Z" />
                  {/* Long creeping organic legs */}
                  <path d="M-3 -6 Q-22 -18 -15 -2 Q-32 -6 -24 10 M3 -6 Q22 -18 15 -2 Q32 -6 24 10" stroke="#FFF" strokeWidth="2.5" fill="none" strokeLinecap="round" />
                  <path d="M-2 2 Q-20 12 -12 22 M2 2 Q20 12 12 22" stroke="#FFF" strokeWidth="2" fill="none" strokeLinecap="round" />
                </g>
              )}
              {suitId === 'miles' && (
                // Graffiti spray paint red spider
                <g transform="translate(0, -3) scale(0.8)" fill="url(#miles-red)">
                  <path d="M0 -6 C-3 -3, -10 -9, -15 -5 C-10 -3, -5 -1, 0 6 C5 -1, 10 -3, 15 -5 C10 -9, 3 -3, 0 -6 Z" />
                  <path d="M-3 -4 Q-16 -12 -14 0 Q-24 5 -16 16 M3 -4 Q16 -12 14 0 Q24 5 16 16" stroke="url(#miles-red)" strokeWidth="2.2" fill="none" strokeLinecap="round" />
                </g>
              )}
              {suitId === 'iron' && (
                // Bold Stark Tech golden spider spreading over shoulders
                <g transform="translate(0, -3) scale(0.85)" fill="url(#iron-gold-grad)">
                  <ellipse cx="0" cy="-2" rx="3" ry="5.5" />
                  <path d="M-2 -3 Q-18 -14 -12 -2 Q-25 -5 -18 14 M2 -3 Q18 -14 12 -2 Q25 -5 18 14" stroke="url(#iron-gold-grad)" strokeWidth="2.2" fill="none" strokeLinecap="round" />
                  <path d="M-2 1 Q-16 10 -10 20 M2 1 Q16 10 10 20" stroke="url(#iron-gold-grad)" strokeWidth="1.8" fill="none" strokeLinecap="round" />
                </g>
              )}
              {suitId === 'punk' && (
                // Anarchy round circle spray logo
                <g transform="translate(0, -1) scale(0.55)" stroke="#FFF" strokeWidth="2.5" fill="none">
                  <circle cx="0" cy="0" r="8" />
                  <path d="M-6 6 L6 -6 M-6 -6 L6 6" strokeLinecap="round" />
                </g>
              )}
              {suitId === '2099' && (
                // Futuristic neon red skull spider logo
                <g transform="translate(0, -3) scale(0.8)" fill="#EF4444">
                  <path d="M0 -8 L-5 -3 L-2 4 L0 2 L2 4 L5 -3 Z" />
                  <path d="M-3 -6 L-15 -10 L-8 0 L-18 6 L-8 12 M3 -6 L15 -10 L8 0 L18 6 L8 12" stroke="#EF4444" strokeWidth="2" fill="none" strokeLinecap="round" />
                </g>
              )}
            </g>

            {/* 4. Active Web Shooting/Pulling Arm (dynamically rotated) */}
            <g>
              {/* Arm segments */}
              <path
                d={`M ${shoulderX} ${shoulderY} Q ${elbowX} ${elbowY} ${wristX} ${wristY}`}
                fill="none"
                stroke={
                  suitId === 'symbiote' ? 'url(#symbiote-black)' :
                  suitId === 'miles' ? 'url(#miles-black)' :
                  suitId === 'iron' ? 'url(#iron-crimson)' :
                  suitId === '2099' ? 'url(#cyber-blue)' :
                  suitId === 'noir' ? 'url(#noir-charcoal)' : 'url(#spidey-red-grad)'
                }
                strokeWidth="7"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              
              {/* Blue overlay trim for Classic/Iron */}
              {suitId === 'classic' && (
                <path
                  d={`M ${shoulderX} ${shoulderY} Q ${elbowX} ${elbowY} ${wristX} ${wristY}`}
                  fill="none"
                  stroke="url(#spidey-blue-grad)"
                  strokeWidth="5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeDasharray="20 25"
                />
              )}
              {suitId === 'iron' && (
                <path
                  d={`M ${shoulderX} ${shoulderY} Q ${elbowX} ${elbowY} ${wristX} ${wristY}`}
                  fill="none"
                  stroke="url(#iron-navy)"
                  strokeWidth="5.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeDasharray="18 20"
                />
              )}

              {/* Hand fist or shooter wrist */}
              <circle cx={wristX} cy={wristY} r="4.5" fill={suitId === 'miles' ? 'url(#miles-red)' : suitId === 'iron' ? 'url(#iron-gold)' : 'url(#spidey-red-grad)'} />
              
              {/* Glowing Web Shooter Nozzle */}
              {phase === 'shoot' && (
                <circle cx={wristX} cy={wristY} r="7.5" fill="none" stroke="#FFF" strokeWidth="2.2" className="wrist-ping" />
              )}
            </g>

            {/* 5. Mask / Head (rotated towards coordinate) */}
            <g transform={`translate(0, -26) rotate(${targetHeadAngle})`}>
              {/* Face Shape */}
              <path
                d="M-13 -13 C-13 -26, 13 -26, 13 -13 C13 0, 7 12, 0 16 C-7 12, -13 0, -13 -13 Z"
                fill={
                  suitId === 'symbiote' ? 'url(#symbiote-black)' :
                  suitId === 'miles' ? 'url(#miles-black)' :
                  suitId === 'iron' ? 'url(#iron-crimson)' :
                  suitId === '2099' ? 'url(#cyber-blue)' :
                  suitId === 'noir' ? 'url(#noir-charcoal)' : 'url(#spidey-red-grad)'
                }
                stroke="#000"
                strokeWidth="2.5"
              />

              {/* Mask Seams / Webbing lines */}
              {['classic', 'punk'].includes(suitId) && (
                <g opacity="0.35">
                  <path d="M-12 -12 Q0 -6 12 -12 M-13 -4 Q0 1 13 -4 M-10 6 Q0 9 10 6" fill="none" stroke="#000" strokeWidth="1" />
                  <path d="M0 -22 Q0 -6 0 15 M-7 -20 Q-2 -6 -4 14 M7 -20 Q2 -6 4 14" fill="none" stroke="#000" strokeWidth="1" />
                </g>
              )}
              {suitId === 'iron' && (
                // Tech webbing lines on mask (gold)
                <path d="M-12 -12 Q0 -6 12 -12 M-13 -4 Q0 1 13 -4 M0 -22 L0 15" fill="none" stroke="url(#iron-gold-grad)" strokeWidth="0.8" opacity="0.4" />
              )}

              {/* Mohawk Spikes for Spider-Punk */}
              {suitId === 'punk' && (
                <g transform="translate(0, -22)">
                  <path d="M-2 0 L0 -15 L2 0 Z" fill="#D1D5DB" stroke="#000" strokeWidth="1" />
                  <path d="M-2 8 L0 -7 L2 8 Z" fill="#D1D5DB" stroke="#000" strokeWidth="1" />
                  <path d="M-2 -8 L0 -23 L2 -8 Z" fill="#D1D5DB" stroke="#000" strokeWidth="1" />
                </g>
              )}

              {/* ============================================================== */}
              {/* EYES / GOGGLES (Tailored per suit) */}
              {/* ============================================================== */}
              {suitId === 'classic' && (
                <g>
                  {/* Left Eye */}
                  <path d="M-11 -13 C-14 -4, -4 -3, -1 -6 Z" fill="#FFF" stroke="#000" strokeWidth="2.5" />
                  {/* Right Eye */}
                  <path d="M11 -13 C14 -4, 4 -3, 1 -6 Z" fill="#FFF" stroke="#000" strokeWidth="2.5" />
                </g>
              )}
              {suitId === 'symbiote' && (
                // Massive aggressive white organic eyes
                <g>
                  <path d="M-12 -15 C-10 -7, -4 -3, -1 -9 C-3 -15, -8 -20, -12 -15 Z" fill="#FFF" />
                  <path d="M12 -15 C10 -7, 4 -3, 1 -9 C3 -15, 8 -20, 12 -15 Z" fill="#FFF" />
                </g>
              )}
              {suitId === 'miles' && (
                // Red rimmed white eyes
                <g>
                  <path d="M-11 -13 C-14 -4, -4 -3, -1 -6 Z" fill="#FFF" stroke="url(#miles-red)" strokeWidth="2.2" />
                  <path d="M11 -13 C14 -4, 4 -3, 1 -6 Z" fill="#FFF" stroke="url(#miles-red)" strokeWidth="2.2" />
                </g>
              )}
              {suitId === 'iron' && (
                // Cyber HUD cyan visor eyes with gold trim
                <g filter="url(#cyan-glow)">
                  <path d="M-10 -12 C-13 -6, -4 -4, -2 -7 Z" fill="#22D3EE" stroke="url(#iron-gold-grad)" strokeWidth="1.8" />
                  <path d="M10 -12 C13 -6, 4 -4, 2 -7 Z" fill="#22D3EE" stroke="url(#iron-gold-grad)" strokeWidth="1.8" />
                </g>
              )}
              {suitId === 'punk' && (
                <g>
                  <path d="M-10 -14 C-13 -4, -3 -3, -1 -6 Z" fill="#FFF" stroke="#000" strokeWidth="3" />
                  <path d="M10 -14 C13 -4, 3 -3, 1 -6 Z" fill="#FFF" stroke="#000" strokeWidth="3" />
                </g>
              )}
              {suitId === '2099' && (
                // Futuristic red mask crest/visor
                <path d="M-11 -14 L-4 -9 L0 -12 L4 -9 L11 -14 L5 -4 L0 -7 L-5 -4 Z" fill="#F43F5E" stroke="#000" strokeWidth="1" />
              )}
              {suitId === 'noir' && (
                // Circular retro leather goggles with lens reflection
                <g>
                  {/* Leather strap */}
                  <line x1="-13" y1="-9" x2="13" y2="-9" stroke="#111" strokeWidth="3" />
                  {/* Left lens */}
                  <circle cx="-6" cy="-8" r="5.5" fill="#2D3748" stroke="#111" strokeWidth="2.2" />
                  <circle cx="-6" cy="-8" r="4" fill="#E2E8F0" />
                  <circle cx="-5" cy="-9" r="1.5" fill="#FFF" />
                  {/* Right lens */}
                  <circle cx="6" cy="-8" r="5.5" fill="#2D3748" stroke="#111" strokeWidth="2.2" />
                  <circle cx="6" cy="-8" r="4" fill="#E2E8F0" />
                  <circle cx="7" cy="-9" r="1.5" fill="#FFF" />
                </g>
              )}
            </g>
          </g>
        </g>
      </svg>

      <style>{`
        /* 1. Drop Phase (Spiderman drops from top center) */
        .spidey-puller-drop {
          animation: spideyDrop 0.22s cubic-bezier(0.25, 1, 0.5, 1) forwards;
        }
        @keyframes spideyDrop {
          from { transform: translate(0, -180px); }
          to { transform: translate(0, 0); }
        }

        /* 2. Shoot Phase (Stays at rest position) */
        .spidey-puller-shoot {
          transform: translate(0, 0);
        }

        /* 3. Pull Phase (Elastic jump upward) */
        .spidey-puller-pull {
          animation: spideyPullUp 0.65s cubic-bezier(0.76, 0, 0.24, 1) forwards;
        }
        @keyframes spideyPullUp {
          0% {
            transform: translate(0, 0) scaleY(0.9);
          }
          15% {
            transform: translate(0, 18px) scaleY(0.8); /* Squat down load tension */
          }
          100% {
            transform: translate(0, -320px) scaleY(1.15); /* Sling upward off viewport */
          }
        }

        /* Web shooter spark effect */
        .wrist-ping {
          animation: pingPulse 0.18s ease-out forwards;
        }
        @keyframes pingPulse {
          0% { transform: scale(0.2); opacity: 1; }
          100% { transform: scale(2.2); opacity: 0; }
        }

        /* Web Splat Threads fade in */
        @keyframes splatThreadsScale {
          0% { transform: scale(0.1); opacity: 0; }
          30% { transform: scale(1.15); opacity: 1; }
          100% { transform: scale(1); opacity: 0.7; }
        }
        .web-splat-threads {
          animation: splatThreadsScale 0.24s ease-out forwards;
          transform-origin: center;
        }

        /* Expanding ripple rings */
        @keyframes splatRingPulse {
          0% { transform: scale(0.1); opacity: 1; }
          100% { transform: scale(1.6); opacity: 0; }
        }
        .web-splat-ring.r1 {
          animation: splatRingPulse 0.35s ease-out forwards;
          transform-origin: center;
        }
        .web-splat-ring.r2 {
          animation: splatRingPulse 0.35s ease-out 0.08s forwards;
          transform-origin: center;
        }
        .web-splat-ring.r3 {
          animation: splatRingPulse 0.35s ease-out 0.16s forwards;
          transform-origin: center;
        }

        /* Sticky particles dispersing */
        @keyframes splatParticlesFly {
          0% { transform: translate(0, 0) scale(1); opacity: 1; }
          100% { transform: translate(var(--pdx, 0px), var(--pdy, 0px)) scale(0); opacity: 0; }
        }
        .web-splat-particles {
          transform-origin: center;
        }
        .web-splat-particles circle:nth-child(1) { --pdx: -15px; --pdy: -15px; animation: splatParticlesFly 0.4s ease-out forwards; }
        .web-splat-particles circle:nth-child(2) { --pdx: 15px; --pdy: 15px; animation: splatParticlesFly 0.4s ease-out forwards; }
        .web-splat-particles circle:nth-child(3) { --pdx: -20px; --pdy: 5px; animation: splatParticlesFly 0.4s ease-out forwards; }
        .web-splat-particles circle:nth-child(4) { --pdx: 15px; --pdy: -10px; animation: splatParticlesFly 0.4s ease-out forwards; }
        .web-splat-particles circle:nth-child(5) { --pdx: 3px; --pdy: -20px; animation: splatParticlesFly 0.4s ease-out forwards; }
      `}</style>
    </div>
  );
}
