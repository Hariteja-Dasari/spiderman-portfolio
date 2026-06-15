import React from 'react';

const COMIC_PANELS = [
  {
    title: 'THE INITIAL PROTOCOL',
    caption: 'Viswabharathi EM High School, Gudivada',
    text: 'Completed 8th, 9th, and 10th grades at Viswabharathi English Medium High School in Gudivada, finishing 10th class in 2022 and setting the initial coordinates of logical thinking and science basics.',
    date: '2019 - 2022',
    badge: 'GENESIS'
  },
  {
    title: 'THE BASELINE FORMULATION',
    caption: 'Narayana Junior College, Kondapur',
    text: 'To swing between complex algorithms, one needs an unbreakable foundation. At Narayana Junior College, Kondapur (Basara Kadambari Branch), Hariteja formulated his mathematical constants and physics vectors. Forging deep logical reflexes and analytical sensors, he completed his Intermediate training in 2024, fully armed to decode the digital grid!',
    date: '2022 - 2024',
    badge: 'FOUNDATION'
  },
  {
    title: 'THE RADIOACTIVE COMPILER',
    caption: 'B.Tech at SRM University AP, Amaravati',
    text: 'A chance encounter with a radioactive stack overflow exception altered Hariteja\'s code forever while studying B.Tech in Computer Science at SRM University AP (Amaravati, Andhra Pradesh, India). Completed his B.Tech second year in May 2026, gaining the complexity-reduction strength of an algorithms engineer!',
    date: '2024 - PRESENT',
    badge: 'THE BITE'
  },

  {
    title: 'THE DEVELOPER TODAY',
    caption: 'Slinging between C++, HTML, and DBMS systems.',
    text: 'Equipped with custom web-shooters, he structures semantic HTML/CSS web layout grids, writes optimized database schemas, and designs high-performance DSA search algorithms, debugging systems across local servers.',
    date: 'PRESENT DAY',
    badge: 'ACTIVE DUTY'
  }
];

export default function Origin() {
  return (
    <section id="origin" className="section" style={{ position: 'relative' }}>
      <div className="container">
        <h2 className="section-title">MY ORIGIN STORY</h2>
        
        {/* Comic Panel Grid Layout */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
            gap: '30px',
            marginTop: '20px',
          }}
        >
          {COMIC_PANELS.map((panel, idx) => (
            <div
              key={idx}
              className="thwip-target comic-card"
              style={{
                backgroundColor: 'var(--card-bg)',
                border: 'var(--border-style)',
                boxShadow: 'var(--glow-shadow)',
                borderRadius: 'var(--border-radius)',
                padding: '24px',
                position: 'relative',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                minHeight: '340px',
                overflow: 'hidden',
              }}
            >
              {/* Halftone pop art overlay (Classic theme only) */}
              <div className="panel-halftone" />

              {/* Action Badge */}
              <div
                style={{
                  position: 'absolute',
                  top: '12px',
                  right: '12px',
                  backgroundColor: 'var(--primary)',
                  color: '#FFF',
                  fontFamily: 'var(--header-font)',
                  fontSize: '0.9rem',
                  padding: '4px 10px',
                  transform: `rotate(${Math.random() * 10 - 5}deg)`,
                  border: '2px solid #000',
                  boxShadow: '2px 2px 0px #000',
                  zIndex: 2,
                }}
              >
                {panel.badge}
              </div>

              <div>
                {/* Date/Era */}
                <span
                  style={{
                    fontSize: '0.8rem',
                    fontWeight: 'bold',
                    letterSpacing: '1px',
                    color: 'var(--accent)',
                    display: 'block',
                    marginBottom: '10px',
                  }}
                >
                  {panel.date}
                </span>

                {/* Comic Title */}
                <h3
                  style={{
                    fontFamily: 'var(--header-font)',
                    fontSize: '2rem',
                    color: 'var(--primary)',
                    marginBottom: '15px',
                    lineHeight: '1.1',
                    textShadow: '1px 1px 0px #000',
                  }}
                >
                  {panel.title}
                </h3>

                {/* Sub Caption */}
                <p
                  style={{
                    fontWeight: '600',
                    fontSize: '0.95rem',
                    fontStyle: 'italic',
                    marginBottom: '12px',
                    color: 'var(--text-color)',
                    opacity: 0.9,
                  }}
                >
                  "{panel.caption}"
                </p>

                {/* Body Paragraph */}
                <p
                  style={{
                    fontSize: '0.95rem',
                    color: 'var(--text-color)',
                    opacity: 0.8,
                    lineHeight: '1.5',
                  }}
                >
                  {panel.text}
                </p>
              </div>

              {/* Comic strip narration boxes at bottom */}
              <div
                style={{
                  marginTop: '20px',
                  backgroundColor: 'var(--secondary)',
                  color: '#FFF',
                  padding: '6px 12px',
                  fontSize: '0.8rem',
                  fontWeight: 'bold',
                  fontFamily: 'var(--header-font)',
                  letterSpacing: '1px',
                  textAlign: 'right',
                  alignSelf: 'flex-start',
                  border: '2px solid #000',
                  boxShadow: '1px 1px 0px #000',
                  transform: 'skewX(-10deg)',
                }}
              >
                TO BE CONTINUED...
              </div>
            </div>
          ))}
        </div>
      </div>

      <style>{`
        .comic-card {
          transition: transform 0.3s cubic-bezier(0.175, 0.885, 0.32, 1.275), box-shadow 0.3s ease;
        }
        
        .comic-card:hover {
          transform: translateY(-8px) scale(1.02) rotate(${Math.random() * 2 - 1}deg);
        }

        /* Halftone overlay representation inside cards */
        .theme-classic .panel-halftone {
          content: '';
          position: absolute;
          top: 0; left: 0; right: 0; bottom: 0;
          background-image: radial-gradient(rgba(0,0,0,0.04) 1px, transparent 1px);
          background-size: 8px 8px;
          pointer-events: none;
          z-index: 0;
        }
      `}</style>
    </section>
  );
}
