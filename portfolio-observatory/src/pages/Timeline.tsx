import { useContext, useMemo } from 'react';
import { DataContext } from '../App';
import { Link } from 'react-router-dom';

export default function Timeline() {
  const data = useContext(DataContext);
  const { projects } = data;

  const projectsByYear = useMemo(() => {
    const map: Record<number, typeof projects> = {};
    for (const p of projects) {
      if (p.year) {
        if (!map[p.year]) map[p.year] = [];
        map[p.year].push(p);
      }
    }
    return Object.entries(map).sort((a, b) => parseInt(a[0]) - parseInt(b[0]));
  }, [projects]);

  const projectsWithoutYear = projects.filter(p => !p.year);

  return (
    <div className="fade-in">
      <div className="page-header">
        <h1 className="page-title">Timeline</h1>
        <p className="page-subtitle">Chronological exploration of projects where dates are available</p>
      </div>

      <div className="page-body">
        {projectsWithoutYear.length > 0 && (
          <div className="card" style={{ marginBottom: 24, borderLeft: '3px solid var(--orange)' }}>
            <div className="card-body">
              <div style={{ fontSize: 13, fontWeight: 600, marginBottom: 4 }}>Undated Projects</div>
              <p style={{ fontSize: 12, color: 'var(--text-muted)' }}>{projectsWithoutYear.length} projects do not have extractable dates from titles</p>
            </div>
          </div>
        )}

        {projectsByYear.length === 0 ? (
          <div className="empty-state">
            <h3>No dated projects found</h3>
            <p>Dates are extracted from project titles containing 4-digit years</p>
          </div>
        ) : (
          <div style={{ position: 'relative', paddingLeft: 24 }}>
            {/* Timeline line */}
            <div style={{ position: 'absolute', left: 8, top: 0, bottom: 0, width: 2, background: 'var(--border)' }} />

            {projectsByYear.map(([year, projs]) => (
              <div key={year} style={{ marginBottom: 32, position: 'relative' }}>
                {/* Year marker */}
                <div style={{ position: 'absolute', left: -20, top: 4, width: 12, height: 12, borderRadius: '50%', background: 'var(--accent)', border: '2px solid var(--bg-primary)' }} />
                <h3 style={{ fontSize: 20, fontWeight: 700, marginBottom: 12, color: 'var(--accent)' }}>{year}</h3>
                <div className="grid-3">
                  {projs.map(project => (
                    <Link key={project.id} to={`/project/${project.id}`} className="card" style={{ textDecoration: 'none', color: 'inherit' }}>
                      <div className="card-body">
                        <div className="card-title" style={{ fontSize: 13 }}>{project.title}</div>
                        <div className="card-meta">{project.designer}</div>
                        <div style={{ fontSize: 10, color: 'var(--text-muted)' }}>{project.tags.length} tags</div>
                      </div>
                    </Link>
                  ))}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
