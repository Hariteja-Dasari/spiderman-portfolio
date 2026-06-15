import React, { useState } from 'react';
import { ExternalLink } from 'lucide-react';

const GithubIcon = ({ size = 16, ...props }) => (
  <svg
    height={size}
    width={size}
    viewBox="0 0 16 16"
    fill="currentColor"
    {...props}
  >
    <path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.013 8.013 0 0016 8c0-4.42-3.58-8-8-8z" />
  </svg>
);

const PROJECTS_DATA = [
  {
    id: 1,
    title: 'SKILL SWAP PROGRAM',
    headline: 'COMMUNITY WEBS CONNECTING DEVELOPERS FOR SKILL SWAP!',
    summary: 'A peer-to-peer collaboration hub letting developers register, seek mentors, and trade technical knowledge in real-time, spinning a network of learning webs.',
    role: 'Full-Stack Developer',
    stack: ['HTML', 'CSS', 'JavaScript', 'Algorithms'],
    github: 'https://github.com',
    live: 'https://google.com',
    issueNo: 'VOL. 42 NO. 12',
    date: 'OCTOBER 2024'
  },
  {
    id: 2,
    title: 'ONLINE SHOPPING DB',
    headline: 'THREAT OF TRANSACTION CONFLICTS NEUTRALIZED BY DBMS!',
    summary: 'A robust database model constructed to handle order management, secure checkout logs, customer directories, and stock schemas with strict normalization checks.',
    role: 'Database Designer',
    stack: ['DBMS', 'SQL Schema', 'Query Optimization'],
    github: 'https://github.com',
    live: 'https://google.com',
    issueNo: 'VOL. 42 NO. 15',
    date: 'JANUARY 2025'
  },
  {
    id: 3,
    title: 'PET CARE PLUS',
    headline: 'PYTHON MONITOR SQUASHES PET MANAGEMENT GLITCHES!',
    summary: 'A medical-care platform and diagnosis logging system created in Python, enabling veterinary scheduling, diagnostic tracking, and pet owner profiles.',
    role: 'Python Developer',
    stack: ['Python', 'Data Archiving', 'GUI Design'],
    github: 'https://github.com',
    live: 'https://google.com',
    issueNo: 'VOL. 43 NO. 03',
    date: 'MARCH 2025'
  },
  {
    id: 4,
    title: 'STUDENT DATABASE MS',
    headline: 'STUDENT RECORDS SECURED AND SEARCHED IN MILLISECONDS!',
    summary: 'A high-performance C++ console system designed to catalog, search, update, and sort student enrollment profiles using efficient object models and DSA binary files.',
    role: 'C++ Systems Creator',
    stack: ['C++', 'DSA structures', 'File Handling', 'OOP'],
    github: 'https://github.com',
    live: 'https://google.com',
    issueNo: 'VOL. 43 NO. 06',
    date: 'MAY 2025'
  }
];

export default function Projects() {
  const [hoveredCard, setHoveredCard] = useState(null);

  return (
    <section id="projects" className="section" style={{ position: 'relative' }}>
      <div className="container">
        <h2 className="section-title">DAILY BUGLE CASE FILES</h2>

        {/* Projects Grid */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(340px, 1fr))',
            gap: '35px',
            marginTop: '20px',
          }}
        >
          {PROJECTS_DATA.map((proj) => {
            const isHovered = hoveredCard === proj.id;

            return (
              <article
                key={proj.id}
                onMouseEnter={() => setHoveredCard(proj.id)}
                onMouseLeave={() => setHoveredCard(null)}
                className="thwip-target project-newspaper-card"
                style={{
                  backgroundColor: 'var(--card-bg)',
                  border: 'var(--border-style)',
                  boxShadow: 'var(--glow-shadow)',
                  borderRadius: 'var(--border-radius)',
                  padding: '25px',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between',
                  minHeight: '440px',
                  position: 'relative',
                  overflow: 'hidden',
                  cursor: 'pointer',
                  transform: isHovered ? 'rotate(' + (proj.id % 2 === 0 ? 1.5 : -1.5) + 'deg) scale(1.02)' : 'none',
                  transition: 'all 0.3s cubic-bezier(0.175, 0.885, 0.32, 1.15)',
                }}
              >
                {/* Daily Bugle Header Style */}
                <div>
                  <div
                    style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      borderBottom: '2px solid var(--text-color)',
                      paddingBottom: '6px',
                      marginBottom: '12px',
                      fontSize: '0.75rem',
                      fontWeight: 'bold',
                      fontFamily: 'var(--header-font)',
                      letterSpacing: '1px',
                    }}
                  >
                    <span>THE DAILY BUGLE</span>
                    <span>{proj.issueNo}</span>
                    <span>{proj.date}</span>
                  </div>

                  {/* Red Header Tag (Bugle Logo Style) */}
                  <div
                    style={{
                      backgroundColor: 'var(--primary)',
                      color: '#FFF',
                      padding: '4px 10px',
                      textAlign: 'center',
                      fontFamily: 'var(--header-font)',
                      fontSize: '1.4rem',
                      letterSpacing: '2px',
                      border: '2px solid #000',
                      boxShadow: '2px 2px 0px #000',
                      marginBottom: '15px',
                      transform: 'skewX(-6deg)',
                    }}
                  >
                    LATEST INVESTIGATION
                  </div>

                  {/* Project Title */}
                  <h3
                    style={{
                      fontFamily: 'var(--header-font)',
                      fontSize: '2.2rem',
                      color: 'var(--primary)',
                      lineHeight: '1.05',
                      marginBottom: '10px',
                      textShadow: '1px 1px 0 #000',
                    }}
                  >
                    {proj.title}
                  </h3>

                  {/* Headline */}
                  <h4
                    style={{
                      fontSize: '0.95rem',
                      fontWeight: 'bold',
                      borderBottom: '1px solid var(--text-color)',
                      borderTop: '1px solid var(--text-color)',
                      padding: '4px 0',
                      marginBottom: '15px',
                      lineHeight: '1.3',
                      textTransform: 'uppercase',
                      color: 'var(--text-color)',
                      opacity: 0.95,
                    }}
                  >
                    "{proj.headline}"
                  </h4>

                  {/* Summary */}
                  <p
                    style={{
                      fontSize: '0.95rem',
                      lineHeight: '1.5',
                      color: 'var(--text-color)',
                      opacity: 0.85,
                      marginBottom: '15px',
                    }}
                  >
                    {proj.summary}
                  </p>
                </div>

                {/* Case Details Box */}
                <div>
                  <div
                    style={{
                      backgroundColor: 'var(--web-color)',
                      border: '1.5px solid var(--text-color)',
                      padding: '12px',
                      borderRadius: '4px',
                      marginBottom: '20px',
                    }}
                  >
                    <div style={{ fontSize: '0.8rem', fontWeight: 'bold', textTransform: 'uppercase', marginBottom: '4px', color: 'var(--primary)' }}>
                      Vigilante Role: <span style={{ color: 'var(--text-color)' }}>{proj.role}</span>
                    </div>
                    {/* Tech Badges */}
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px', marginTop: '8px' }}>
                      {proj.stack.map((t, tIdx) => (
                        <span
                          key={tIdx}
                          style={{
                            fontSize: '0.75rem',
                            fontWeight: 'bold',
                            backgroundColor: 'var(--card-bg)',
                            border: '1px solid var(--text-color)',
                            padding: '2px 8px',
                            borderRadius: '4px',
                            boxShadow: '1px 1px 0px #000',
                          }}
                        >
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Links */}
                  <div style={{ display: 'flex', gap: '15px', justifyContent: 'flex-end' }}>
                    <a
                      href={proj.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="thwip-target proj-link"
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: '6px',
                        color: 'var(--text-color)',
                        textDecoration: 'none',
                        fontSize: '0.85rem',
                        fontWeight: 'bold',
                        borderBottom: '2px solid transparent',
                        paddingBottom: '2px',
                      }}
                    >
                      <GithubIcon size={16} /> CODE FILE
                    </a>
                    <a
                      href={proj.live}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="thwip-target proj-link"
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: '6px',
                        color: 'var(--primary)',
                        textDecoration: 'none',
                        fontSize: '0.85rem',
                        fontWeight: 'bold',
                        borderBottom: '2px solid transparent',
                        paddingBottom: '2px',
                      }}
                    >
                      <ExternalLink size={16} /> DEPLOY LINK
                    </a>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>

      <style>{`
        .project-newspaper-card {
          background-image: radial-gradient(rgba(0,0,0,0.02) 1.5px, transparent 1.5px);
          background-size: 10px 10px;
        }
        
        .proj-link:hover {
          border-color: currentColor !important;
        }
      `}</style>
    </section>
  );
}
