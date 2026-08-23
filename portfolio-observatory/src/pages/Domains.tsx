import { useContext } from 'react';
import { DataContext } from '../App';
import { Link } from 'react-router-dom';

function ExplorerPage({ title, subtitle, index, getLabel }: { title: string; subtitle: string; index: Record<string, string[]>; getLabel?: (key: string) => string }) {
  const data = useContext(DataContext);
  const { projects } = data;
  const entries = Object.entries(index).sort((a, b) => b[1].length - a[1].length);

  return (
    <div className="fade-in">
      <div className="page-header">
        <h1 className="page-title">{title}</h1>
        <p className="page-subtitle">{subtitle}</p>
      </div>
      <div className="page-body">
        <div className="grid-3">
          {entries.map(([key, ids]) => (
            <div key={key} className="card">
              <div className="card-body">
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
                  <h3 style={{ fontSize: 15, fontWeight: 600, textTransform: 'capitalize' }}>{getLabel ? getLabel(key) : key}</h3>
                  <span style={{ fontSize: 12, color: 'var(--text-muted)', background: 'var(--bg-tertiary)', padding: '2px 10px', borderRadius: 12 }}>{ids.length}</span>
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
                  {ids.slice(0, 6).map(pid => {
                    const project = projects.find(p => p.id === pid);
                    if (!project) return null;
                    return (
                      <Link key={pid} to={`/project/${pid}`} style={{ fontSize: 12, color: 'var(--text-secondary)', textDecoration: 'none', padding: '4px 0', borderBottom: '1px solid var(--border)' }}>
                        {project.title}
                      </Link>
                    );
                  })}
                  {ids.length > 6 && (
                    <div style={{ fontSize: 11, color: 'var(--text-muted)', paddingTop: 4 }}>+{ids.length - 6} more</div>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default function Domains() {
  const data = useContext(DataContext);
  const getTagLabel = (tag: string) => {
    const cat = data.meta.tagTaxonomy;
    for (const tags of Object.values(cat)) {
      const found = (tags as any[]).find((t: any) => t.id === tag);
      if (found) return found.label;
    }
    return tag;
  };
  return <ExplorerPage title="Domains" subtitle="Projects organized by domain and context" index={data.indices.domains} getLabel={getTagLabel} />;
}

export function Technologies() {
  const data = useContext(DataContext);
  const getTagLabel = (tag: string) => {
    const cat = data.meta.tagTaxonomy;
    for (const tags of Object.values(cat)) {
      const found = (tags as any[]).find((t: any) => t.id === tag);
      if (found) return found.label;
    }
    return tag;
  };
  return <ExplorerPage title="Technologies" subtitle="Projects organized by technology and medium" index={data.indices.technologies} getLabel={getTagLabel} />;
}

export function Mediums() {
  const data = useContext(DataContext);
  const getTagLabel = (tag: string) => {
    const cat = data.meta.tagTaxonomy;
    for (const tags of Object.values(cat)) {
      const found = (tags as any[]).find((t: any) => t.id === tag);
      if (found) return found.label;
    }
    return tag;
  };
  return <ExplorerPage title="Mediums" subtitle="Projects organized by output medium" index={data.indices.mediums} getLabel={getTagLabel} />;
}
