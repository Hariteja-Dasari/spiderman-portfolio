import React, { useEffect, useState, useRef } from 'react';

export default function CustomCursor({ theme, isMuted, webShooterPitch }) {
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [clicked, setClicked] = useState(false);
  const [thwips, setThwips] = useState([]); // Array of active thwip web lines
  
  const pitchRef = useRef(1.0);
  const muteRef = useRef(false);

  useEffect(() => {
    pitchRef.current = webShooterPitch;
  }, [webShooterPitch]);

  useEffect(() => {
    muteRef.current = isMuted;
  }, [isMuted]);
  const cursorRef = useRef(null);

  useEffect(() => {
    const moveCursor = (e) => {
      setPosition({ x: e.clientX, y: e.clientY });
    };

    const handleMouseDown = (e) => {
      setClicked(true);
      
      // Calculate target to shoot web to
      // We look for the closest clickable or hovered element, or just the clicked element's center
      const target = e.target;
      const rect = target.getBoundingClientRect();
      const targetX = rect.left + rect.width / 2;
      const targetY = rect.top + rect.height / 2;
      
      const id = Date.now() + Math.random();
      
      // Create a web shoot line from the cursor to the target center
      const newThwip = {
        id,
        startX: e.clientX,
        startY: e.clientY,
        endX: targetX,
        endY: targetY,
        text: Math.random() > 0.5 ? 'THWIP!' : 'SPLAT!',
        textX: e.clientX + (Math.random() * 40 - 20),
        textY: e.clientY - 25,
      };

      setThwips(prev => [...prev, newThwip]);

      // Trigger a light haptic sensation if supported
      if (navigator.vibrate) {
        navigator.vibrate(10);
      }

      // Play custom synthesised synth-web sound if allowed
      if (!muteRef.current) {
        try {
          const audioCtx = new (window.AudioContext || window.webkitAudioContext)();
          const osc = audioCtx.createOscillator();
          const gain = audioCtx.createGain();
          osc.type = 'triangle';
          osc.frequency.setValueAtTime(800 * pitchRef.current, audioCtx.currentTime);
          osc.frequency.exponentialRampToValueAtTime(100 * pitchRef.current, audioCtx.currentTime + 0.15);
          gain.gain.setValueAtTime(0.08, audioCtx.currentTime);
          gain.gain.exponentialRampToValueAtTime(0.01, audioCtx.currentTime + 0.15);
          osc.connect(gain);
          gain.connect(audioCtx.destination);
          osc.start();
          osc.stop(audioCtx.currentTime + 0.15);
        } catch (err) {
          // Audio context might be blocked by browser policy, ignore
        }
      }

      // Remove after animation completes
      setTimeout(() => {
        setThwips(prev => prev.filter(t => t.id !== id));
      }, 350);
    };

    const handleMouseUp = () => {
      setClicked(false);
    };

    window.addEventListener('mousemove', moveCursor);
    window.addEventListener('mousedown', handleMouseDown);
    window.addEventListener('mouseup', handleMouseUp);
    
    // Add custom cursor class to body
    document.body.classList.add('custom-cursor-active');

    return () => {
      window.removeEventListener('mousemove', moveCursor);
      window.removeEventListener('mousedown', handleMouseDown);
      window.removeEventListener('mouseup', handleMouseUp);
      document.body.classList.remove('custom-cursor-active');
    };
  }, []);

  return (
    <>
      {/* SVG Canvas for drawing web shooting threads */}
      <svg
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          width: '100vw',
          height: '100vh',
          pointerEvents: 'none',
          zIndex: 999999,
        }}
      >
        {thwips.map((thwip) => (
          <g key={thwip.id}>
            {/* Main Web Thread */}
            <line
              x1={thwip.startX}
              y1={thwip.startY}
              x2={thwip.endX}
              y2={thwip.endY}
              stroke="var(--cursor-color)"
              strokeWidth="2"
              strokeDasharray="4 2"
              style={{
                opacity: 0.8,
                animation: 'fadeOutWeb 0.3s ease-out forwards',
              }}
            />
            {/* Concentric Web Splat at target */}
            <circle
              cx={thwip.endX}
              cy={thwip.endY}
              r="8"
              fill="none"
              stroke="var(--cursor-color)"
              strokeWidth="1.5"
              style={{
                opacity: 0.9,
                transformOrigin: `${thwip.endX}px ${thwip.endY}px`,
                animation: 'splatScale 0.3s ease-out forwards',
              }}
            />
            <line x1={thwip.endX - 12} y1={thwip.endY} x2={thwip.endX + 12} y2={thwip.endY} stroke="var(--cursor-color)" strokeWidth="1" style={{ opacity: 0.7 }} />
            <line x1={thwip.endX} y1={thwip.endY - 12} x2={thwip.endX} y2={thwip.endY + 12} stroke="var(--cursor-color)" strokeWidth="1" style={{ opacity: 0.7 }} />
          </g>
        ))}
      </svg>

      {/* Floating text bubbles (e.g. THWIP!) */}
      {thwips.map((thwip) => (
        <div
          key={`text-${thwip.id}`}
          style={{
            position: 'fixed',
            left: thwip.textX,
            top: thwip.textY,
            transform: 'translate(-50%, -50%) rotate(' + (Math.random() * 20 - 10) + 'deg)',
            fontFamily: 'var(--header-font)',
            fontSize: '1.2rem',
            color: 'var(--primary)',
            textShadow: '2px 2px 0px var(--secondary)',
            pointerEvents: 'none',
            zIndex: 1000000,
            animation: 'thwipPop 0.35s cubic-bezier(0.175, 0.885, 0.32, 1.275) forwards',
            background: 'var(--card-bg)',
            border: '2px solid var(--text-color)',
            padding: '2px 8px',
            borderRadius: '4px',
            boxShadow: '2px 2px 0px #000',
          }}
        >
          {thwip.text}
        </div>
      ))}

      {/* Custom Cursor Ring & Center Web Symbol */}
      <div
        ref={cursorRef}
        style={{
          position: 'fixed',
          left: position.x,
          top: position.y,
          transform: `translate(-50%, -50%) scale(${clicked ? 0.8 : 1})`,
          width: '32px',
          height: '32px',
          border: '2px solid var(--cursor-color)',
          borderRadius: '50%',
          pointerEvents: 'none',
          zIndex: 1000000,
          boxShadow: '0 0 8px var(--cursor-color)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        {/* Center Spider Core */}
        <div
          style={{
            width: '6px',
            height: '6px',
            backgroundColor: 'var(--cursor-color)',
            borderRadius: '50%',
          }}
        />
        {/* Spider legs visualizer */}
        <div
          style={{
            position: 'absolute',
            width: '24px',
            height: '24px',
            border: '1px dashed var(--cursor-color)',
            borderRadius: '50%',
            animation: 'spin 10s linear infinite',
          }}
        />
      </div>

      <style>{`
        @keyframes fadeOutWeb {
          0% { opacity: 0.8; stroke-width: 2.5px; }
          100% { opacity: 0; stroke-width: 0.5px; }
        }
        @keyframes splatScale {
          0% { transform: scale(0.2); opacity: 0.9; }
          100% { transform: scale(2.2); opacity: 0; }
        }
        @keyframes thwipPop {
          0% { transform: translate(-50%, 0px) scale(0.5) rotate(0deg); opacity: 0; }
          30% { transform: translate(-50%, -20px) scale(1.1) rotate(-8deg); opacity: 1; }
          100% { transform: translate(-50%, -35px) scale(0.9) rotate(8deg); opacity: 0; }
        }
        @keyframes spin {
          100% { transform: rotate(360deg); }
        }
      `}</style>
    </>
  );
}
