import React from 'react';
import { Cpu, Search, Database, Network } from 'lucide-react';

export default function Research() {
  return (
    <section id="research" className="section" style={{ position: 'relative' }}>
      {/* City searchlight ambient effect behind */}
      <div
        style={{
          position: 'absolute',
          top: '20%',
          left: '50%',
          width: '300px',
          height: '300px',
          backgroundColor: 'var(--accent)',
          borderRadius: '50%',
          filter: 'blur(100px)',
          opacity: 0.08,
          pointerEvents: 'none',
          transform: 'translateX(-50%)',
        }}
      />

      <div className="container">
        <h2 className="section-title">TECHNICAL RESEARCH DOSSIER</h2>

        <div
          style={{
            backgroundColor: 'var(--card-bg)',
            border: 'var(--border-style)',
            boxShadow: 'var(--glow-shadow)',
            borderRadius: 'var(--border-radius)',
            padding: '30px',
            marginTop: '20px',
            position: 'relative',
          }}
        >
          {/* Top header styling for dossier look */}
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              borderBottom: '3px solid var(--primary)',
              paddingBottom: '15px',
              marginBottom: '25px',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
              <Cpu className="spider-sense-warn" style={{ color: 'var(--primary)' }} size={28} />
              <h3 style={{ fontFamily: 'var(--header-font)', fontSize: '2rem', color: 'var(--primary)', letterSpacing: '1px' }}>
                PROJECT: DEEP IMAGE RETRIEVAL IN DBMS
              </h3>
            </div>
            <div
              style={{
                backgroundColor: 'var(--web-color)',
                border: '1.5px solid var(--text-color)',
                padding: '4px 10px',
                borderRadius: '4px',
                fontSize: '0.8rem',
                fontWeight: 'bold',
                fontFamily: 'var(--header-font)',
                letterSpacing: '1px',
              }}
            >
              STATUS: PUBLISHED DOSSIER
            </div>
          </div>

          <p style={{ fontSize: '1.05rem', lineHeight: '1.6', marginBottom: '30px', opacity: 0.9 }}>
            An analysis of Content-Based Image Retrieval (CBIR) architectures inside relational Database Management Systems. This research maps how Convolutional Neural Networks (CNNs) compress raw visual files into high-dimensional vector representations, and how DBMS index structures enable rapid similarity searches.
          </p>

          {/* Research Grid Columns */}
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
              gap: '25px',
            }}
          >
            {/* Column 1: CNN Feature Extraction */}
            <div
              style={{
                backgroundColor: 'var(--web-color)',
                border: '1.5px solid var(--text-color)',
                borderRadius: '8px',
                padding: '20px',
                display: 'flex',
                flexDirection: 'column',
                gap: '12px',
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px', color: 'var(--primary)' }}>
                <Network size={20} />
                <h4 style={{ fontFamily: 'var(--header-font)', fontSize: '1.25rem', letterSpacing: '0.5px' }}>
                  1. CNN EMBEDDING MODEL
                </h4>
              </div>
              <p style={{ fontSize: '0.85rem', lineHeight: '1.5', opacity: 0.9 }}>
                By stripping the final classification layer of pre-trained deep architectures (e.g., ResNet-50, VGG-16), raw images are mapped into high-dimensional dense float vectors. These embeddings serve as mathematical "fingerprints" representing abstract shapes, textures, and semantic classes.
              </p>
            </div>

            {/* Column 2: Vector Database Ingestion */}
            <div
              style={{
                backgroundColor: 'var(--web-color)',
                border: '1.5px solid var(--text-color)',
                borderRadius: '8px',
                padding: '20px',
                display: 'flex',
                flexDirection: 'column',
                gap: '12px',
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px', color: 'var(--primary)' }}>
                <Database size={20} />
                <h4 style={{ fontFamily: 'var(--header-font)', fontSize: '1.25rem', letterSpacing: '0.5px' }}>
                  2. SQL STORAGE &amp; PGVECTOR
                </h4>
              </div>
              <p style={{ fontSize: '0.85rem', lineHeight: '1.5', opacity: 0.9 }}>
                Rather than relying on isolated external servers, vector extensions (like PostgreSQL's <code style={{ fontWeight: 'bold' }}>pgvector</code>) allow developer databases to store these high-dimensional embeddings directly alongside standard relational records in transactional structures.
              </p>
            </div>

            {/* Column 3: HNSW Search & Scale */}
            <div
              style={{
                backgroundColor: 'var(--web-color)',
                border: '1.5px solid var(--text-color)',
                borderRadius: '8px',
                padding: '20px',
                display: 'flex',
                flexDirection: 'column',
                gap: '12px',
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px', color: 'var(--primary)' }}>
                <Search size={20} />
                <h4 style={{ fontFamily: 'var(--header-font)', fontSize: '1.25rem', letterSpacing: '0.5px' }}>
                  3. GRAPH INDEXING (HNSW)
                </h4>
              </div>
              <p style={{ fontSize: '0.85rem', lineHeight: '1.5', opacity: 0.9 }}>
                To solve search speed bottlenecking, we analyze Hierarchical Navigable Small World (HNSW) indices. HNSW constructs multi-layered node graphs allowing the database query planner to find Approximate Nearest Neighbors (ANN) in sub-linear search time.
              </p>
            </div>
          </div>

          {/* Theoretical Core Diagram Quote */}
          <div
            style={{
              marginTop: '30px',
              padding: '15px',
              borderLeft: '4px solid var(--primary)',
              backgroundColor: 'var(--web-color)',
              fontStyle: 'italic',
              fontSize: '0.9rem',
              lineHeight: '1.5',
            }}
          >
            <strong>Research Takeaway:</strong> Modern relational databases have successfully bridged the semantic gap. By housing neural-net feature extractors and vector graph indices (like pgvector HNSW) directly inside ACID-compliant storage engines, we achieve unified, transaction-safe, sub-10ms content similarity search without separate vector storage clusters.
          </div>
        </div>
      </div>
    </section>
  );
}
