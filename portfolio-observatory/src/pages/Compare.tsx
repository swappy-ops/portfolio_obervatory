import { useContext, useState } from 'react';
import { DataContext } from '../App';

export default function Compare() {
  const data = useContext(DataContext);
  const { projects, portfolios } = data;
  const [selectedA, setSelectedA] = useState('');
  const [selectedB, setSelectedB] = useState('');
  const [compareMode, setCompareMode] = useState<'projects' | 'portfolios'>('projects');

  const projectA = projects.find(p => p.id === selectedA);
  const projectB = projects.find(p => p.id === selectedB);
  const portfolioA = portfolios.find(p => p.id === selectedA);
  const portfolioB = portfolios.find(p => p.id === selectedB);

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
        <h1 className="page-title">Compare</h1>
        <p className="page-subtitle">Side-by-side analysis of projects or portfolios</p>
      </div>

      <div className="page-body">
        {/* Mode toggle */}
        <div style={{ display: 'flex', gap: 8, marginBottom: 24 }}>
          <button className={`btn ${compareMode === 'projects' ? 'btn-primary' : 'btn-secondary'}`} onClick={() => { setCompareMode('projects'); setSelectedA(''); setSelectedB(''); }}>
            Compare Projects
          </button>
          <button className={`btn ${compareMode === 'portfolios' ? 'btn-primary' : 'btn-secondary'}`} onClick={() => { setCompareMode('portfolios'); setSelectedA(''); setSelectedB(''); }}>
            Compare Portfolios
          </button>
        </div>

        {/* Selectors */}
        <div className="grid-2" style={{ marginBottom: 24 }}>
          <div>
            <label style={{ fontSize: 12, color: 'var(--text-secondary)', marginBottom: 6, display: 'block' }}>
              {compareMode === 'projects' ? 'Project A' : 'Portfolio A'}
            </label>
            <select
              value={selectedA}
              onChange={e => setSelectedA(e.target.value)}
              style={{ width: '100%', padding: '8px 12px', background: 'var(--bg-tertiary)', border: '1px solid var(--border)', borderRadius: 'var(--radius-sm)', color: 'var(--text-primary)', fontSize: 13 }}
            >
              <option value="">Select...</option>
              {compareMode === 'projects'
                ? projects.map(p => <option key={p.id} value={p.id}>{p.title} ({p.designer})</option>)
                : portfolios.map(p => <option key={p.id} value={p.id}>{p.name}</option>)
              }
            </select>
          </div>
          <div>
            <label style={{ fontSize: 12, color: 'var(--text-secondary)', marginBottom: 6, display: 'block' }}>
              {compareMode === 'projects' ? 'Project B' : 'Portfolio B'}
            </label>
            <select
              value={selectedB}
              onChange={e => setSelectedB(e.target.value)}
              style={{ width: '100%', padding: '8px 12px', background: 'var(--bg-tertiary)', border: '1px solid var(--border)', borderRadius: 'var(--radius-sm)', color: 'var(--text-primary)', fontSize: 13 }}
            >
              <option value="">Select...</option>
              {compareMode === 'projects'
                ? projects.map(p => <option key={p.id} value={p.id}>{p.title} ({p.designer})</option>)
                : portfolios.map(p => <option key={p.id} value={p.id}>{p.name}</option>)
              }
            </select>
          </div>
        </div>

        {/* Comparison */}
        {compareMode === 'projects' && projectA && projectB ? (
          <div className="compare-grid">
            <CompareProject project={projectA} getTagColor={getTagColor} getTagLabel={getTagLabel} />
            <CompareProject project={projectB} getTagColor={getTagColor} getTagLabel={getTagLabel} />
          </div>
        ) : compareMode === 'portfolios' && portfolioA && portfolioB ? (
          <div className="compare-grid">
            <ComparePortfolio portfolio={portfolioA} getTagColor={getTagColor} getTagLabel={getTagLabel} />
            <ComparePortfolio portfolio={portfolioB} getTagColor={getTagColor} getTagLabel={getTagLabel} />
          </div>
        ) : (
          <div className="empty-state">
            <h3>Select two items to compare</h3>
            <p>Choose projects or portfolios from the dropdowns above</p>
          </div>
        )}
      </div>
    </div>
  );
}

function CompareProject({ project, getTagColor, getTagLabel }: { project: any; getTagColor: (t: string) => string; getTagLabel: (t: string) => string }) {
  return (
    <div className="compare-section">
      <h4>{project.title}</h4>
      <div style={{ fontSize: 12, color: 'var(--text-secondary)', marginBottom: 12 }}>{project.designer}</div>

      <div style={{ marginBottom: 12 }}>
        <div style={{ fontSize: 11, color: 'var(--text-muted)', marginBottom: 4 }}>Tags ({project.tags.length})</div>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 3 }}>
          {project.tags.map((t: string) => <span key={t} className="tag" style={{ background: getTagColor(t), fontSize: 9 }}>{getTagLabel(t)}</span>)}
        </div>
      </div>

      <div style={{ marginBottom: 12 }}>
        <div style={{ fontSize: 11, color: 'var(--text-muted)', marginBottom: 4 }}>Showcase Patterns</div>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 3 }}>
          {project.showcasePatterns.map((p: string) => <span key={p} className="tag" style={{ background: 'var(--accent-dim)', color: 'var(--accent)', fontSize: 9 }}>{p}</span>)}
        </div>
      </div>

      <div style={{ marginBottom: 12 }}>
        <div style={{ fontSize: 11, color: 'var(--text-muted)', marginBottom: 4 }}>Media Evidence</div>
        {Object.entries(project.mediaEvidence).map(([key, value]) => (
          <div key={key} style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 11, marginBottom: 2 }}>
            <span style={{ width: 6, height: 6, borderRadius: '50%', background: value ? 'var(--green)' : 'var(--border-light)' }} />
            <span style={{ color: value ? 'var(--text-primary)' : 'var(--text-muted)', textTransform: 'capitalize' }}>{key.replace(/([A-Z])/g, ' $1').trim()}</span>
          </div>
        ))}
      </div>

      <div>
        <div style={{ fontSize: 11, color: 'var(--text-muted)', marginBottom: 4 }}>Case Study Structure</div>
        {Object.entries(project.teardown).map(([layer, info]: [string, any]) => (
          <div key={layer} style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 11, marginBottom: 2 }}>
            <span style={{ width: 6, height: 6, borderRadius: '50%', background: info.confidence === 'detected' ? 'var(--green)' : info.confidence === 'probable' ? 'var(--orange)' : 'var(--border-light)' }} />
            <span style={{ textTransform: 'capitalize' }}>{layer}</span>
            <span style={{ color: 'var(--text-muted)', fontSize: 10 }}>({info.confidence})</span>
          </div>
        ))}
      </div>
    </div>
  );
}

function ComparePortfolio({ portfolio, getTagColor, getTagLabel }: { portfolio: any; getTagColor: (t: string) => string; getTagLabel: (t: string) => string }) {
  return (
    <div className="compare-section">
      <h4>{portfolio.name}</h4>
      <div style={{ fontSize: 12, color: 'var(--text-secondary)', marginBottom: 12 }}>{portfolio.roleStatement}</div>

      <div style={{ marginBottom: 12 }}>
        <div style={{ fontSize: 11, color: 'var(--text-muted)', marginBottom: 4 }}>Discipline Tags ({portfolio.portfolioTags.length})</div>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 3 }}>
          {portfolio.portfolioTags.slice(0, 12).map((t: string) => <span key={t} className="tag" style={{ background: getTagColor(t), fontSize: 9 }}>{getTagLabel(t)}</span>)}
        </div>
      </div>

      <div style={{ marginBottom: 12 }}>
        <div style={{ fontSize: 11, color: 'var(--text-muted)', marginBottom: 4 }}>Showcase Patterns</div>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 3 }}>
          {portfolio.showcasePatterns.map((p: string) => <span key={p} className="tag" style={{ background: 'var(--accent-dim)', color: 'var(--accent)', fontSize: 9 }}>{p}</span>)}
        </div>
      </div>

      <div style={{ marginBottom: 12 }}>
        <div style={{ fontSize: 11, color: 'var(--text-muted)', marginBottom: 4 }}>DNA Profile</div>
        {Object.entries(portfolio.dna).map(([dim, value]: [string, any]) => (
          <div key={dim} style={{ marginBottom: 4 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 10, marginBottom: 2 }}>
              <span style={{ color: 'var(--text-secondary)', textTransform: 'capitalize' }}>{dim.replace(/([A-Z])/g, ' $1').trim()}</span>
              <span style={{ fontWeight: 600 }}>{value}/10</span>
            </div>
            <div style={{ height: 4, background: 'var(--bg-tertiary)', borderRadius: 2 }}>
              <div style={{ height: '100%', width: `${value * 10}%`, background: 'var(--accent)', borderRadius: 2 }} />
            </div>
          </div>
        ))}
      </div>

      <div>
        <div style={{ fontSize: 11, color: 'var(--text-muted)', marginBottom: 4 }}>Projects: {portfolio.projectCount}</div>
      </div>
    </div>
  );
}
