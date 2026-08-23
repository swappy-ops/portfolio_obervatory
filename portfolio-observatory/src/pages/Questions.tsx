import { useContext, useState } from 'react';
import { DataContext } from '../App';
import { Link } from 'react-router-dom';
import { ChevronDown, ChevronUp } from 'lucide-react';

export default function Questions() {
  const data = useContext(DataContext);
  const { projects, questions } = data;
  const [expandedQuestion, setExpandedQuestion] = useState<string | null>(null);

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

  return (
    <div className="fade-in">
      <div className="page-header">
        <h1 className="page-title">Research Questions</h1>
        <p className="page-subtitle">Curated questions surfacing relevant projects from the corpus</p>
      </div>

      <div className="page-body">
        {questions.map(q => {
  const matchingProjects = projects.filter(p =>
    q.matchingTags.some(t => p.tags.includes(t)) ||
    q.matchingPatterns.some(pat => p.showcasePatterns.includes(pat))
  );
          const isExpanded = expandedQuestion === q.id;

          return (
            <div key={q.id} className="card" style={{ marginBottom: 12 }}>
              <div
                className="card-body"
                style={{ cursor: 'pointer' }}
                onClick={() => setExpandedQuestion(isExpanded ? null : q.id)}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <div>
                    <h3 style={{ fontSize: 15, fontWeight: 600, marginBottom: 4 }}>{q.question}</h3>
                    <p style={{ fontSize: 12, color: 'var(--text-secondary)' }}>{q.description}</p>
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                    <span style={{ fontSize: 12, color: 'var(--accent)', fontWeight: 600 }}>{matchingProjects.length} projects</span>
                    {isExpanded ? <ChevronUp size={18} /> : <ChevronDown size={18} />}
                  </div>
                </div>

                {isExpanded && (
                  <div style={{ marginTop: 16, paddingTop: 16, borderTop: '1px solid var(--border)' }}>
                    <div style={{ marginBottom: 12 }}>
                      <div style={{ fontSize: 11, fontWeight: 600, color: 'var(--text-muted)', marginBottom: 6 }}>Matching Tags</div>
                      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 4 }}>
                        {q.matchingTags.map(t => (
                          <span key={t} className="tag" style={{ background: getTagColor(t) }}>{getTagLabel(t)}</span>
                        ))}
                      </div>
                    </div>
                    <div style={{ marginBottom: 12 }}>
                      <div style={{ fontSize: 11, fontWeight: 600, color: 'var(--text-muted)', marginBottom: 6 }}>Matching Patterns</div>
                      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 4 }}>
                        {q.matchingPatterns.map(p => (
                          <span key={p} className="tag" style={{ background: 'var(--accent-dim)', color: 'var(--accent)' }}>{p}</span>
                        ))}
                      </div>
                    </div>
                    <div>
                      <div style={{ fontSize: 11, fontWeight: 600, color: 'var(--text-muted)', marginBottom: 8 }}>Relevant Projects</div>
                      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(250px, 1fr))', gap: 8 }}>
                        {matchingProjects.slice(0, 12).map(project => (
                          <Link key={project.id} to={`/project/${project.id}`} style={{
                            padding: '8px 12px',
                            background: 'var(--bg-tertiary)',
                            border: '1px solid var(--border)',
                            borderRadius: 'var(--radius-sm)',
                            fontSize: 12,
                            color: 'var(--text-secondary)',
                            textDecoration: 'none',
                            transition: 'all 0.15s',
                          }}
                            onMouseEnter={e => { (e.target as HTMLElement).style.borderColor = 'var(--accent)'; (e.target as HTMLElement).style.color = 'var(--text-primary)'; }}
                            onMouseLeave={e => { (e.target as HTMLElement).style.borderColor = 'var(--border)'; (e.target as HTMLElement).style.color = 'var(--text-secondary)'; }}
                          >
                            <div style={{ fontWeight: 500, marginBottom: 2 }}>{project.title}</div>
                            <div style={{ fontSize: 10, color: 'var(--text-muted)' }}>{project.designer}</div>
                          </Link>
                        ))}
                      </div>
                      {matchingProjects.length > 12 && (
                        <div style={{ fontSize: 11, color: 'var(--text-muted)', marginTop: 8 }}>+{matchingProjects.length - 12} more projects</div>
                      )}
                    </div>
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
