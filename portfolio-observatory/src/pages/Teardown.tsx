import { useContext, useState, useMemo } from 'react';
import { DataContext } from '../App';
import { Link } from 'react-router-dom';

const LAYER_ORDER = ['hook', 'context', 'problem', 'research', 'insight', 'concept', 'process', 'prototype', 'outcome', 'reflection'];

export default function Teardown() {
  const data = useContext(DataContext);
  const { projects } = data;
  const [selectedProject, setSelectedProject] = useState('');
  const [viewMode, setViewMode] = useState<'single' | 'matrix'>('single');

  const project = projects.find(p => p.id === selectedProject);

  const matrixData = useMemo(() => {
    return projects.map(p => ({
      id: p.id,
      title: p.title,
      designer: p.designer,
      layers: LAYER_ORDER.map(layer => (p.teardown as any)[layer]?.confidence || 'unknown'),
    }));
  }, [projects]);

  return (
    <div className="fade-in">
      <div className="page-header">
        <h1 className="page-title">Teardown</h1>
        <p className="page-subtitle">Rule-based case study structure detection across all {projects.length} projects</p>
      </div>

      <div className="page-body">
        {/* View mode toggle */}
        <div style={{ display: 'flex', gap: 8, marginBottom: 24 }}>
          <button className={`btn ${viewMode === 'single' ? 'btn-primary' : 'btn-secondary'}`} onClick={() => setViewMode('single')}>Single Project</button>
          <button className={`btn ${viewMode === 'matrix' ? 'btn-primary' : 'btn-secondary'}`} onClick={() => setViewMode('matrix')}>Matrix View</button>
        </div>

        {viewMode === 'single' ? (
          <>
            <select
              value={selectedProject}
              onChange={e => setSelectedProject(e.target.value)}
              style={{ width: '100%', maxWidth: 500, padding: '8px 12px', background: 'var(--bg-tertiary)', border: '1px solid var(--border)', borderRadius: 'var(--radius-sm)', color: 'var(--text-primary)', fontSize: 13, marginBottom: 24 }}
            >
              <option value="">Select a project...</option>
              {projects.map(p => <option key={p.id} value={p.id}>{p.title} — {p.designer}</option>)}
            </select>

            {project ? (
              <div className="card">
                <div className="card-body">
                  <h3 style={{ fontSize: 16, fontWeight: 700, marginBottom: 4 }}>{project.title}</h3>
                  <p style={{ fontSize: 12, color: 'var(--text-secondary)', marginBottom: 20 }}>{project.designer}</p>

                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: 8 }}>
                    {LAYER_ORDER.map(layer => {
                      const info = (project.teardown as any)[layer];
                      if (!info) return null;
                      return (
                        <div key={layer} className="teardown-layer">
                          <div className={`teardown-indicator ${info.confidence}`} />
                          <div>
                            <div className="teardown-name" style={{ textTransform: 'capitalize' }}>{layer}</div>
                            {info.signals?.length > 0 && (
                              <div style={{ fontSize: 10, color: 'var(--text-muted)', marginTop: 2 }}>
                                {info.signals.slice(0, 2).map((s: string, i: number) => <span key={i}>{s}{i < 1 && ', '}</span>)}
                              </div>
                            )}
                          </div>
                          <span className={`teardown-confidence ${info.confidence}`}>{info.confidence}</span>
                        </div>
                      );
                    })}
                  </div>

                  <div style={{ marginTop: 20, paddingTop: 16, borderTop: '1px solid var(--border)' }}>
                    <div style={{ fontSize: 12, color: 'var(--text-muted)', marginBottom: 8 }}>
                      Summary: {LAYER_ORDER.filter(l => (project.teardown as any)[l]?.confidence === 'detected').length} detected,{' '}
                      {LAYER_ORDER.filter(l => (project.teardown as any)[l]?.confidence === 'probable').length} probable,{' '}
                      {LAYER_ORDER.filter(l => (project.teardown as any)[l]?.confidence === 'unknown').length} unknown
                    </div>
                    <Link to={`/project/${project.id}`} className="btn btn-secondary">View Full Project Details →</Link>
                  </div>
                </div>
              </div>
            ) : (
              <div className="empty-state">
                <h3>Select a project to see its teardown</h3>
                <p>Each project is analyzed for 10 case study layers using rule-based detection</p>
              </div>
            )}
          </>
        ) : (
          <div className="card" style={{ overflow: 'auto' }}>
            <div style={{ minWidth: 800, padding: 16 }}>
              {/* Header row */}
              <div style={{ display: 'grid', gridTemplateColumns: '200px 100px repeat(10, 1fr)', gap: 4, marginBottom: 8, fontSize: 10, fontWeight: 600, color: 'var(--text-muted)', textTransform: 'uppercase' }}>
                <div>Project</div>
                <div>Designer</div>
                {LAYER_ORDER.map(l => <div key={l} style={{ textAlign: 'center' }}>{l}</div>)}
              </div>
              {/* Data rows */}
              {matrixData.slice(0, 30).map(row => (
                <div key={row.id} style={{ display: 'grid', gridTemplateColumns: '200px 100px repeat(10, 1fr)', gap: 4, padding: '4px 0', borderBottom: '1px solid var(--border)', fontSize: 11 }}>
                  <Link to={`/project/${row.id}`} style={{ color: 'var(--text-primary)', textDecoration: 'none', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{row.title}</Link>
                  <div style={{ color: 'var(--text-muted)', fontSize: 10 }}>{row.designer.split(' ').pop()}</div>
                  {row.layers.map((conf, i) => (
                    <div key={i} style={{ textAlign: 'center' }}>
                      <div style={{
                        width: 16, height: 16, borderRadius: '50%', margin: '0 auto',
                        background: conf === 'detected' ? 'var(--green)' : conf === 'probable' ? 'var(--orange)' : 'var(--border-light)',
                      }} />
                    </div>
                  ))}
                </div>
              ))}
              {matrixData.length > 30 && (
                <div style={{ textAlign: 'center', padding: 12, color: 'var(--text-muted)', fontSize: 12 }}>
                  Showing 30 of {matrixData.length} projects
                </div>
              )}
            </div>
          </div>
        )}

        {/* Legend */}
        <div style={{ marginTop: 24, padding: 16, background: 'var(--bg-card)', border: '1px solid var(--border)', borderRadius: 'var(--radius)' }}>
          <div style={{ fontSize: 12, fontWeight: 600, marginBottom: 8 }}>Detection Legend</div>
          <div style={{ display: 'flex', gap: 24, fontSize: 12 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
              <div style={{ width: 10, height: 10, borderRadius: '50%', background: 'var(--green)' }} />
              <span>Detected — Strong evidence (score ≥ 3)</span>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
              <div style={{ width: 10, height: 10, borderRadius: '50%', background: 'var(--orange)' }} />
              <span>Probable — Some evidence (score 1-2)</span>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
              <div style={{ width: 10, height: 10, borderRadius: '50%', background: 'var(--border-light)' }} />
              <span>Unknown — No evidence detected</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
