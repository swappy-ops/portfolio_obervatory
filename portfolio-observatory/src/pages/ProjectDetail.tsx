import { useContext } from 'react';
import { useParams, Link } from 'react-router-dom';
import { DataContext } from '../App';
import { ExternalLink, ArrowLeft } from 'lucide-react';

export default function ProjectDetail() {
  const { id } = useParams<{ id: string }>();
  const data = useContext(DataContext);
  const project = data.projects.find(p => p.id === id);

  const getTagColor = (tag: string) => {
    const cat = data.meta.tagTaxonomy;
    for (const tags of Object.values(cat)) {
      const found = (tags as any[]).find((t: any) => t.id === tag);
      if (found) return found.color;
    }
    return '#636E72';
  };

  const getTagLabel = (tag: string) => {
    const cat = data.meta.tagTaxonomy;
    for (const tags of Object.values(cat)) {
      const found = (tags as any[]).find((t: any) => t.id === tag);
      if (found) return found.label;
    }
    return tag;
  };

  if (!project) {
    return (
      <div className="page-body">
        <div className="empty-state">
          <h3>Project not found</h3>
          <Link to="/explore" className="btn btn-primary">Back to Explore</Link>
        </div>
      </div>
    );
  }

  const teardownLayers = Object.entries(project.teardown);
  const detectedLayers = teardownLayers.filter(([, l]) => l.confidence === 'detected');
  const probableLayers = teardownLayers.filter(([, l]) => l.confidence === 'probable');

  return (
    <div className="fade-in">
      <div className="page-header" style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
        <Link to="/explore" className="btn btn-ghost" style={{ padding: 6 }}>
          <ArrowLeft size={18} />
        </Link>
        <div>
          <h1 className="page-title" style={{ fontSize: 20 }}>{project.title}</h1>
          <p className="page-subtitle">{project.designer} · {project.sourcePortfolio}</p>
        </div>
      </div>

      <div className="page-body">
        {/* Description */}
        {project.description && (
          <div className="card" style={{ marginBottom: 24 }}>
            <div className="card-body">
              <p style={{ fontSize: 15, lineHeight: 1.7, color: 'var(--text-secondary)' }}>{project.description}</p>
            </div>
          </div>
        )}

        {/* Shows statement */}
        {project.shows && (
          <div className="card" style={{ marginBottom: 24, borderLeft: '3px solid var(--accent)' }}>
            <div className="card-body">
              <div style={{ fontSize: 11, fontWeight: 600, color: 'var(--accent)', textTransform: 'uppercase', letterSpacing: 0.5, marginBottom: 4 }}>What This Project Shows</div>
              <p style={{ fontSize: 14, fontStyle: 'italic', color: 'var(--text-secondary)' }}>{project.shows}</p>
            </div>
          </div>
        )}

        <div className="grid-2" style={{ marginBottom: 24 }}>
          {/* Tags */}
          <div className="card">
            <div className="card-body">
              <h3 style={{ fontSize: 13, fontWeight: 600, color: 'var(--text-secondary)', marginBottom: 10, textTransform: 'uppercase', letterSpacing: 0.5 }}>Discipline Tags ({project.tags.length})</h3>
              <div className="tag-group">
                {project.tags.map(tag => (
                  <span key={tag} className="tag" style={{ background: getTagColor(tag) }}>{getTagLabel(tag)}</span>
                ))}
              </div>
            </div>
          </div>

          {/* Disciplines */}
          <div className="card">
            <div className="card-body">
              <h3 style={{ fontSize: 13, fontWeight: 600, color: 'var(--text-secondary)', marginBottom: 10, textTransform: 'uppercase', letterSpacing: 0.5 }}>Disciplines</h3>
              <div className="tag-group">
                {project.disciplines.map((d, i) => (
                  <span key={i} className="tag" style={{ background: 'var(--bg-tertiary)', color: 'var(--text-secondary)' }}>{d}</span>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Metadata */}
        <div className="grid-2" style={{ marginBottom: 24 }}>
          <div className="card">
            <div className="card-body">
              <h3 style={{ fontSize: 13, fontWeight: 600, color: 'var(--text-secondary)', marginBottom: 10, textTransform: 'uppercase', letterSpacing: 0.5 }}>Metadata</h3>
              <div style={{ fontSize: 13 }}>
                {project.year && <div style={{ marginBottom: 6 }}><strong>Year:</strong> {project.year}</div>}
                {project.duration && <div style={{ marginBottom: 6 }}><strong>Duration:</strong> {project.duration}</div>}
                <div style={{ marginBottom: 6 }}><strong>Designer:</strong> {project.designer}</div>
                <div><strong>Portfolio:</strong> {project.sourcePortfolio}</div>
              </div>
            </div>
          </div>

          {/* Media Evidence */}
          <div className="card">
            <div className="card-body">
              <h3 style={{ fontSize: 13, fontWeight: 600, color: 'var(--text-secondary)', marginBottom: 10, textTransform: 'uppercase', letterSpacing: 0.5 }}>Media Evidence</h3>
              <div style={{ fontSize: 13 }}>
                {Object.entries(project.mediaEvidence).map(([key, value]) => (
                  <div key={key} style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 4 }}>
                    <span style={{ width: 8, height: 8, borderRadius: '50%', background: value ? 'var(--green)' : 'var(--border-light)', flexShrink: 0 }} />
                    <span style={{ color: value ? 'var(--text-primary)' : 'var(--text-muted)', textTransform: 'capitalize' }}>
                      {key.replace(/([A-Z])/g, ' $1').trim()}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Showcase Patterns */}
        <div className="card" style={{ marginBottom: 24 }}>
          <div className="card-body">
            <h3 style={{ fontSize: 13, fontWeight: 600, color: 'var(--text-secondary)', marginBottom: 10, textTransform: 'uppercase', letterSpacing: 0.5 }}>Showcase Patterns</h3>
            <div className="tag-group">
              {project.showcasePatterns.map(p => (
                <span key={p} className="tag" style={{ background: 'var(--accent-dim)', color: 'var(--accent)' }}>{p}</span>
              ))}
            </div>
            {project.patternSignals.length > 0 && (
              <div style={{ marginTop: 8, fontSize: 11, color: 'var(--text-muted)' }}>
                {project.patternSignals.map((s, i) => <div key={i}>· {s}</div>)}
              </div>
            )}
          </div>
        </div>

        {/* Teardown */}
        <div className="card" style={{ marginBottom: 24 }}>
          <div className="card-body">
            <h3 style={{ fontSize: 13, fontWeight: 600, color: 'var(--text-secondary)', marginBottom: 12, textTransform: 'uppercase', letterSpacing: 0.5 }}>Case Study Structure</h3>
            {detectedLayers.length > 0 && (
              <div style={{ marginBottom: 12 }}>
                <div style={{ fontSize: 11, fontWeight: 600, color: 'var(--green)', marginBottom: 6 }}>DETECTED</div>
                {detectedLayers.map(([layer]) => (
                  <div key={layer} className="teardown-layer">
                    <div className="teardown-indicator detected" />
                    <div className="teardown-name" style={{ textTransform: 'capitalize' }}>{layer}</div>
                    <span className="teardown-confidence detected">Detected</span>
                  </div>
                ))}
              </div>
            )}
            {probableLayers.length > 0 && (
              <div style={{ marginBottom: 12 }}>
                <div style={{ fontSize: 11, fontWeight: 600, color: 'var(--orange)', marginBottom: 6 }}>PROBABLE</div>
                {probableLayers.map(([layer]) => (
                  <div key={layer} className="teardown-layer">
                    <div className="teardown-indicator probable" />
                    <div className="teardown-name" style={{ textTransform: 'capitalize' }}>{layer}</div>
                    <span className="teardown-confidence probable">Probable</span>
                  </div>
                ))}
              </div>
            )}
            {teardownLayers.filter(([, l]) => l.confidence === 'unknown').length > 0 && (
              <div>
                <div style={{ fontSize: 11, fontWeight: 600, color: 'var(--text-muted)', marginBottom: 6 }}>NOT DETECTED</div>
                {teardownLayers.filter(([, l]) => l.confidence === 'unknown').map(([layer]) => (
                  <div key={layer} className="teardown-layer" style={{ opacity: 0.5 }}>
                    <div className="teardown-indicator unknown" />
                    <div className="teardown-name" style={{ textTransform: 'capitalize' }}>{layer}</div>
                    <span className="teardown-confidence unknown">Unknown</span>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Presentation Characteristics */}
        <div className="card" style={{ marginBottom: 24 }}>
          <div className="card-body">
            <h3 style={{ fontSize: 13, fontWeight: 600, color: 'var(--text-secondary)', marginBottom: 10, textTransform: 'uppercase', letterSpacing: 0.5 }}>Presentation Characteristics</h3>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 12 }}>
              {Object.entries(project.presentationCharacteristics).map(([key, value]) => (
                <div key={key} style={{ padding: 10, background: 'var(--bg-tertiary)', borderRadius: 'var(--radius-sm)' }}>
                  <div style={{ fontSize: 11, color: 'var(--text-muted)', marginBottom: 2 }}>{key.replace(/([A-Z])/g, ' $1').trim()}</div>
                  <div style={{ fontSize: 16, fontWeight: 700, color: typeof value === 'boolean' ? (value ? 'var(--green)' : 'var(--text-muted)') : 'var(--text-primary)' }}>
                    {typeof value === 'boolean' ? (value ? 'Yes' : 'No') : value}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Source Link */}
        <a href={project.portfolioUrl} target="_blank" rel="noopener noreferrer" className="btn btn-primary" style={{ display: 'inline-flex' }}>
          Visit {project.designer}'s Portfolio <ExternalLink size={14} />
        </a>
      </div>
    </div>
  );
}
