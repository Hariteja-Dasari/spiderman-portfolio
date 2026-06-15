import React, { useState } from 'react';
import { Globe, Terminal, Database, Shield } from 'lucide-react';

const SKILLS_DATA = {
  frontend: {
    title: 'FRONTEND WEBBING',
    icon: Globe,
    color: '#3B86C8',
    skills: [
      { name: 'HTML', level: '95%', desc: 'Structuring semantic document webs, structural frames, and web components.' },
      { name: 'CSS / Styling', level: '90%', desc: 'Vanilla styling layouts, keyframe animations, responsive grids, and suit transforms.' }
    ]
  },
  backend: {
    title: 'CORE LANGUAGES',
    icon: Terminal,
    color: '#EF4444',
    skills: [
      { name: 'C Language', level: '88%', desc: 'Procedural logic, structured systems coding, pointer control, and memory mechanics.' },
      { name: 'C++', level: '90%', desc: 'Object-oriented structures, STL classes, polymorphic modules, and compiler optimizations.' },
      { name: 'Python', level: '92%', desc: 'Clean script writing, backend automation pipelines, data modeling, and scripting.' }
    ]
  },
  database: {
    title: 'DATA ARCHIVES (DBMS)',
    icon: Database,
    color: '#EAB308',
    skills: [
      { name: 'DBMS Core', level: '88%', desc: 'Relational database management, SQL schema query constructs, normalization, and keys.' }
    ]
  },
  tools: {
    title: 'ALGORITHMS & LOGIC',
    icon: Shield,
    color: '#10B981',
    skills: [
      { name: 'Data Structures (DSA)', level: '95%', desc: 'Designing and optimizing arrays, linked lists, stacks, queues, trees, and graphs.' },
      { name: 'Analysis of Algorithms (DAA)', level: '90%', desc: 'Evaluating complexity constraints, greedy methods, dynamic grids, and recursive divides.' }
    ]
  }
};

export default function WebSkills() {
  const [activeCategory, setActiveCategory] = useState('frontend');
  const [hoveredNode, setHoveredNode] = useState(null);

  // SVG dimensions for Web Map
  const centerX = 200;
  const centerY = 200;
  
  // Angle coordinate calculator
  const getCoordinates = (angleDegrees, radius) => {
    const angleRadians = (angleDegrees - 90) * (Math.PI / 180);
    return {
      x: centerX + radius * Math.cos(angleRadians),
      y: centerY + radius * Math.sin(angleRadians)
    };
  };

  // Quadrants coordinates setup
  const quadrants = [
    { id: 'frontend', angle: 45, label: 'Frontend', ...getCoordinates(45, 130) },
    { id: 'backend', angle: 135, label: 'Languages', ...getCoordinates(135, 130) },
    { id: 'database', angle: 225, label: 'DBMS', ...getCoordinates(225, 130) },
    { id: 'tools', angle: 315, label: 'Algorithms', ...getCoordinates(315, 130) },
  ];

  return (
    <section id="skills" className="section" style={{ position: 'relative' }}>
      <div className="container">
        <h2 className="section-title">WEB OF SKILLS</h2>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
            gap: '40px',
            alignItems: 'center',
            marginTop: '30px',
          }}
        >
          {/* Interactive Web Map */}
          <div
            style={{
              backgroundColor: 'var(--card-bg)',
              border: 'var(--border-style)',
              boxShadow: 'var(--glow-shadow)',
              borderRadius: 'var(--border-radius)',
              padding: '20px',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              position: 'relative',
              overflow: 'hidden',
            }}
          >
            {/* Background Web SVG */}
            <svg viewBox="0 0 400 400" width="100%" height="350px" style={{ overflow: 'visible' }}>
              {/* Concentric Web Rings (octagons) */}
              {[40, 80, 120, 160].map((radius, rIdx) => {
                const points = [0, 45, 90, 135, 180, 225, 270, 315].map(deg => {
                  const coord = getCoordinates(deg, radius);
                  return `${coord.x},${coord.y}`;
                }).join(' ');

                return (
                  <polygon
                    key={rIdx}
                    points={points}
                    fill="none"
                    stroke="var(--web-color)"
                    strokeWidth="1.5"
                    style={{
                      transition: 'stroke 0.3s ease',
                    }}
                  />
                );
              })}

              {/* Diagonal Support Threads */}
              {[0, 45, 90, 135, 180, 225, 270, 315].map((angle, aIdx) => {
                const end = getCoordinates(angle, 175);
                return (
                  <line
                    key={aIdx}
                    x1={centerX}
                    y1={centerY}
                    x2={end.x}
                    y2={end.y}
                    stroke="var(--web-color)"
                    strokeWidth="1.5"
                  />
                );
              })}

              {/* Central Core - Spider Logo */}
              <circle
                cx={centerX}
                cy={centerY}
                r="28"
                fill="var(--primary)"
                stroke="#000"
                strokeWidth="2.5"
                style={{ filter: 'drop-shadow(0px 3px 5px rgba(0,0,0,0.3))' }}
              />
              <path
                d={`M ${centerX - 10} ${centerY - 8} Q ${centerX} ${centerY - 22} ${centerX + 10} ${centerY - 8} Q ${centerX + 15} ${centerY} ${centerX + 8} ${centerY + 12} L ${centerX - 8} ${centerY + 12} Q ${centerX - 15} ${centerY} ${centerX - 10} ${centerY - 8}`}
                fill="#FFF"
              />
              <circle cx={centerX} cy={centerY + 2} r="5" fill="#FFF" />
              {/* Legs */}
              <path d={`M ${centerX - 6} ${centerY} Q ${centerX - 15} ${centerY - 8} ${centerX - 20} ${centerY - 18}`} fill="none" stroke="#FFF" strokeWidth="2" />
              <path d={`M ${centerX - 6} ${centerY + 3} Q ${centerX - 18} ${centerY} ${centerX - 24} ${centerY + 2}`} fill="none" stroke="#FFF" strokeWidth="2" />
              <path d={`M ${centerX - 6} ${centerY + 6} Q ${centerX - 16} ${centerY + 12} ${centerX - 18} ${centerY + 20}`} fill="none" stroke="#FFF" strokeWidth="2" />
              {/* Right legs */}
              <path d={`M ${centerX + 6} ${centerY} Q ${centerX + 15} ${centerY - 8} ${centerX + 20} ${centerY - 18}`} fill="none" stroke="#FFF" strokeWidth="2" />
              <path d={`M ${centerX + 6} ${centerY + 3} Q ${centerX + 18} ${centerY} ${centerX + 24} ${centerY + 2}`} fill="none" stroke="#FFF" strokeWidth="2" />
              <path d={`M ${centerX + 6} ${centerY + 6} Q ${centerX + 16} ${centerY + 12} ${centerX + 18} ${centerY + 20}`} fill="none" stroke="#FFF" strokeWidth="2" />

              {/* Interactive Category Nodes */}
              {quadrants.map((quad) => {
                const isActive = activeCategory === quad.id;
                const isHovered = hoveredNode === quad.id;
                const catInfo = SKILLS_DATA[quad.id];

                return (
                  <g
                    key={quad.id}
                    onClick={() => setActiveCategory(quad.id)}
                    onMouseEnter={() => setHoveredNode(quad.id)}
                    onMouseLeave={() => setHoveredNode(null)}
                    style={{ cursor: 'pointer' }}
                    className="thwip-target"
                  >
                    {/* Pulsing Backlight */}
                    <circle
                      cx={quad.x}
                      cy={quad.y}
                      r="22"
                      fill={catInfo.color}
                      opacity={isActive || isHovered ? 0.35 : 0.05}
                      style={{ transition: 'all 0.3s ease' }}
                    />

                    {/* Outer Node Border */}
                    <circle
                      cx={quad.x}
                      cy={quad.y}
                      r="16"
                      fill="var(--card-bg)"
                      stroke={isActive ? 'var(--primary)' : catInfo.color}
                      strokeWidth={isActive ? 3.5 : 2}
                      style={{ transition: 'all 0.3s ease' }}
                    />

                    {/* Glowing highlight connector line */}
                    {(isActive || isHovered) && (
                      <line
                        x1={centerX}
                        y1={centerY}
                        x2={quad.x}
                        y2={quad.y}
                        stroke="var(--primary)"
                        strokeWidth="3.5"
                        strokeDasharray="5 3"
                        style={{
                          animation: 'dashSweep 1.5s infinite linear',
                        }}
                      />
                    )}

                    {/* Small Core dot */}
                    <circle
                      cx={quad.x}
                      cy={quad.y}
                      r="6"
                      fill={isActive ? 'var(--primary)' : catInfo.color}
                    />

                    {/* Quadrant Text Label */}
                    <text
                      x={quad.x}
                      y={quad.y + 32}
                      textAnchor="middle"
                      fill="var(--text-color)"
                      style={{
                        fontFamily: 'var(--header-font)',
                        fontSize: '0.95rem',
                        letterSpacing: '1px',
                        textShadow: isActive ? '1px 1px 0px var(--primary)' : 'none',
                        transition: 'all 0.3s ease',
                      }}
                    >
                      {quad.label.toUpperCase()}
                    </text>
                  </g>
                );
              })}
            </svg>
            <div style={{ fontSize: '0.8rem', opacity: 0.7, fontStyle: 'italic', marginTop: '10px' }}>
              * Click categories on the web to pull details *
            </div>
          </div>

          {/* Details Listing Panel */}
          <div
            style={{
              backgroundColor: 'var(--card-bg)',
              border: 'var(--border-style)',
              boxShadow: 'var(--glow-shadow)',
              borderRadius: 'var(--border-radius)',
              padding: '30px',
              minHeight: '350px',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'center',
            }}
          >
            {/* Active Category Title */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '15px', marginBottom: '20px' }}>
              <div
                style={{
                  backgroundColor: 'var(--web-color)',
                  padding: '10px',
                  borderRadius: '50%',
                  border: '2px solid var(--primary)',
                  color: 'var(--primary)',
                }}
              >
                {React.createElement(SKILLS_DATA[activeCategory].icon, { size: 24 })}
              </div>
              <h3
                style={{
                  fontFamily: 'var(--header-font)',
                  fontSize: '2.2rem',
                  color: 'var(--primary)',
                  letterSpacing: '1px',
                  textShadow: '1px 1px 0 var(--secondary)',
                }}
              >
                {SKILLS_DATA[activeCategory].title}
              </h3>
            </div>

            {/* Skills Progress bars */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
              {SKILLS_DATA[activeCategory].skills.map((skill, sIdx) => (
                <div key={sIdx} className="skill-row">
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '6px', fontWeight: 'bold', fontSize: '0.95rem' }}>
                    <span>{skill.name}</span>
                    <span style={{ color: 'var(--primary)' }}>{skill.level}</span>
                  </div>
                  {/* Progress Bar Container */}
                  <div
                    style={{
                      height: '10px',
                      backgroundColor: 'var(--web-color)',
                      borderRadius: '5px',
                      border: '1.5px solid var(--text-color)',
                      position: 'relative',
                      overflow: 'hidden',
                    }}
                  >
                    {/* Filled Bar */}
                    <div
                      style={{
                        position: 'absolute',
                        top: 0,
                        left: 0,
                        height: '100%',
                        width: skill.level,
                        backgroundColor: 'var(--primary)',
                        borderRadius: '4px',
                        transition: 'width 1s cubic-bezier(0.175, 0.885, 0.32, 1)',
                      }}
                    />
                  </div>
                  {/* Skill Themed Description */}
                  <p style={{ fontSize: '0.85rem', marginTop: '6px', opacity: 0.85, lineHeight: '1.4' }}>
                    {skill.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <style>{`
        @keyframes dashSweep {
          to {
            stroke-dashoffset: -20;
          }
        }
        .skill-row {
          animation: fadeInUpSkill 0.3s ease-out forwards;
        }
        @keyframes fadeInUpSkill {
          from { opacity: 0; transform: translateY(5px); }
          to { opacity: 1; transform: translateY(0); }
        }
      `}</style>
    </section>
  );
}
