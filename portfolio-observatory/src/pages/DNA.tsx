import { useContext } from 'react';
import { DataContext } from '../App';
import { Link } from 'react-router-dom';

const DNA_DIMENSIONS = [
  { key: 'processDocumentation', label: 'Process Documentation', color: 'var(--accent)' },
  { key: 'researchEvidence', label: 'Research Evidence', color: 'var(--green)' },
  { key: 'visualCommunication', label: 'Visual Communication', color: 'var(--blue)' },
  { key: 'interactionDemonstration', label: 'Interaction Demonstration', color: 'var(--orange)' },
  { key: 'narrativeStructure', label: 'Narrative Structure', color: 'var(--pink)' },
  { key: 'outcomeClarity', label: 'Outcome Clarity', color: 'var(--cyan)' },
  { key: 'mediaUsage', label: 'Media Usage', color: 'var(--red)' },
  { key: 'projectDepth', label: 'Project Depth', color: 'var(--accent)' },
  { key: 'navigationStructure', label: 'Navigation Structure', color: 'var(--green)' },
];

export default function DNA() {
  const data = useContext(DataContext);
  const { portfolios } = data;

  return (
    <div className="fade-in">
      <div className="page-header">
        <h1 className="page-title">Portfolio DNA</h1>
        <p className="page-subtitle">Rule-based presentation profiles — observable signatures, not quality scores</p>
      </div>

      <div className="page-body">
        <div className="grid-2">
          {portfolios.map(portfolio => (
            <div key={portfolio.id} className="card" id={portfolio.id}>
              <div className="card-body">
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 16 }}>
                  <div>
                    <h3 style={{ fontSize: 16, fontWeight: 700, marginBottom: 4 }}>{portfolio.name}</h3>
                    <p style={{ fontSize: 12, color: 'var(--text-secondary)' }}>{portfolio.roleStatement}</p>
                  </div>
                  <Link to={`/project/${portfolio.projectIds[0]}`} className="btn btn-ghost" style={{ fontSize: 11 }}>
                    View projects →
                  </Link>
                </div>

                {/* DNA Bars */}
                {DNA_DIMENSIONS.map(dim => {
                  const value = (portfolio.dna as any)[dim.key] || 0;
                  return (
                    <div key={dim.key} className="dna-bar-container">
                      <div className="dna-bar-label">
                        <span>{dim.label}</span>
                        <span>{value}/10</span>
                      </div>
                      <div className="dna-bar-track">
                        <div className="dna-bar-fill" style={{ width: `${value * 10}%`, background: dim.color }} />
                      </div>
                    </div>
                  );
                })}

                {/* Evidence */}
                <div style={{ marginTop: 16, paddingTop: 12, borderTop: '1px solid var(--border)' }}>
                  <div style={{ fontSize: 11, fontWeight: 600, color: 'var(--text-muted)', marginBottom: 8 }}>OBSERVABLE EVIDENCE</div>
                  {Object.entries(portfolio.dnaEvidence).map(([dim, evidences]) => (
                    (evidences as string[]).length > 0 && (
                      <div key={dim} style={{ marginBottom: 6 }}>
                        <div style={{ fontSize: 10, color: 'var(--text-muted)', textTransform: 'capitalize', marginBottom: 2 }}>{dim.replace(/([A-Z])/g, ' $1').trim()}</div>
                        {(evidences as string[]).map((e, i) => (
                          <div key={i} style={{ fontSize: 11, color: 'var(--text-secondary)', paddingLeft: 8 }}>· {e}</div>
                        ))}
                      </div>
                    )
                  ))}
                </div>

                {/* Showcase Patterns */}
                <div style={{ marginTop: 12, paddingTop: 12, borderTop: '1px solid var(--border)' }}>
                  <div style={{ fontSize: 11, fontWeight: 600, color: 'var(--text-muted)', marginBottom: 6 }}>SHOWCASE PATTERNS</div>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: 4 }}>
                    {portfolio.showcasePatterns.map(p => (
                      <span key={p} className="tag" style={{ background: 'var(--accent-dim)', color: 'var(--accent)', fontSize: 10 }}>{p}</span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
