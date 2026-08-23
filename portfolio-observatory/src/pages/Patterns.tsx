import { useContext, useMemo } from 'react';
import { DataContext } from '../App';
import { Link } from 'react-router-dom';

export default function Patterns() {
  const data = useContext(DataContext);
  const { projects } = data;

  const patternProjects = useMemo(() => {
    const map: Record<string, typeof projects> = {};
    for (const project of projects) {
      for (const pattern of project.showcasePatterns) {
        if (!map[pattern]) map[pattern] = [];
        map[pattern].push(project);
      }
    }
    return Object.entries(map).sort((a, b) => b[1].length - a[1].length);
  }, [projects]);

  const patternDescriptions: Record<string, string> = {
    'hero-first': 'Large hero image or video as the primary visual element, followed by content',
    'editorial': 'Clean typography, structured layout, publication-like presentation',
    'scroll-narrative': 'Long-form scrolling with sequential content telling a story',
    'image-led': 'Project covers and images are the primary content drivers',
    'video-led': 'Video content as a key presentation element',
    'gallery': 'Grid of project thumbnails with hover metadata',
    'process-led': 'Emphasis on process documentation and methodology',
    'outcome-led': 'Focus on final results, impact, and deliverables',
    'minimal': 'Clean, sparse, focused presentation with minimal decoration',
    'documentation-heavy': 'Dense information, metadata-rich, CV-like presentation',
    'experimental-navigation': 'Unusual navigation patterns or entry screens',
    'personality-led': 'Strong personal voice, identity, and character in presentation',
    'art-direction-first': 'Strong visual direction, campaign-like, cinematic approach',
    'illustrated': 'Illustrated visual style with custom artwork',
    'research-forward': 'Research-heavy presentation with academic or analytical framing',
    'standard': 'Standard portfolio presentation without distinctive patterns',
  };

  return (
    <div className="fade-in">
      <div className="page-header">
        <h1 className="page-title">Showcase Pattern Library</h1>
        <p className="page-subtitle">Automatically classified presentation techniques across {projects.length} projects</p>
      </div>

      <div className="page-body">
        {patternProjects.map(([pattern, projs]) => (
          <div key={pattern} className="card" style={{ marginBottom: 24 }}>
            <div className="card-body">
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 }}>
                <h3 style={{ fontSize: 16, fontWeight: 700, textTransform: 'capitalize' }}>{pattern.replace(/-/g, ' ')}</h3>
                <span style={{ fontSize: 12, color: 'var(--text-muted)', background: 'var(--bg-tertiary)', padding: '2px 10px', borderRadius: 12 }}>{projs.length} projects</span>
              </div>
              <p style={{ fontSize: 13, color: 'var(--text-secondary)', marginBottom: 16 }}>{patternDescriptions[pattern] || 'Observable presentation pattern'}</p>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
                {projs.slice(0, 12).map(project => (
                  <Link
                    key={project.id}
                    to={`/project/${project.id}`}
                    style={{
                      padding: '6px 12px',
                      background: 'var(--bg-tertiary)',
                      border: '1px solid var(--border)',
                      borderRadius: 'var(--radius-sm)',
                      fontSize: 12,
                      color: 'var(--text-secondary)',
                      textDecoration: 'none',
                      transition: 'all 0.15s',
                      maxWidth: 280,
                      overflow: 'hidden',
                      textOverflow: 'ellipsis',
                      whiteSpace: 'nowrap',
                    }}
                    onMouseEnter={e => { (e.target as HTMLElement).style.borderColor = 'var(--accent)'; (e.target as HTMLElement).style.color = 'var(--text-primary)'; }}
                    onMouseLeave={e => { (e.target as HTMLElement).style.borderColor = 'var(--border)'; (e.target as HTMLElement).style.color = 'var(--text-secondary)'; }}
                  >
                    {project.title}
                  </Link>
                ))}
                {projs.length > 12 && (
                  <span style={{ fontSize: 12, color: 'var(--text-muted)', padding: '6px 12px' }}>+{projs.length - 12} more</span>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
