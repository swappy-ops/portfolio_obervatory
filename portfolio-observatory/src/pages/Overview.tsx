import { useContext, useMemo } from 'react';
import { DataContext } from '../App';
import { Link } from 'react-router-dom';
import { ArrowUpRight, Users, FolderOpen, Globe, Cpu } from 'lucide-react';

export default function Overview() {
  const data = useContext(DataContext);
  const { portfolios, projects, indices } = data;

  const stats = useMemo(() => {
    const allTags = new Set<string>();
    projects.forEach(p => p.tags.forEach(t => allTags.add(t)));
    const allPatterns = new Set<string>();
    projects.forEach(p => p.showcasePatterns.forEach(pt => allPatterns.add(pt)));
    const domains = Object.keys(indices.domains);
    const technologies = Object.keys(indices.technologies);
    const mediums = Object.keys(indices.mediums);
    const disciplines = Object.keys(indices.disciplines);

    return {
      portfolios: portfolios.length,
      projects: projects.length,
      domains: domains.length,
      technologies: technologies.length,
      mediums: mediums.length,
      disciplines: disciplines.length,
      patterns: allPatterns.size,
      uniqueTags: allTags.size,
    };
  }, [projects, portfolios, indices]);

  // Top domains by project count
  const topDomains = useMemo(() => {
    return Object.entries(indices.domains)
      .map(([domain, ids]) => ({ domain, count: ids.length }))
      .sort((a, b) => b.count - a.count)
      .slice(0, 8);
  }, [indices]);

  // Top technologies
  const topTechnologies = useMemo(() => {
    return Object.entries(indices.technologies)
      .map(([tech, ids]) => ({ tech, count: ids.length }))
      .sort((a, b) => b.count - a.count)
      .slice(0, 8);
  }, [indices]);

  // Teardown summary
  const teardownSummary = useMemo(() => {
    if (!projects.length) return {};
    const layers = Object.keys((projects[0] as any).teardown);
    const summary: Record<string, { detected: number; probable: number }> = {};
    for (const layer of layers) {
      summary[layer] = {
        detected: projects.filter(p => (p.teardown as any)[layer]?.confidence === 'detected').length,
        probable: projects.filter(p => (p.teardown as any)[layer]?.confidence === 'probable').length,
      };
    }
    return summary;
  }, [projects]);

  // Portfolio quick cards
  const portfolioCards = portfolios.map(p => ({
    ...p,
    projectCount: p.projectIds.length,
  }));

  return (
    <div className="fade-in">
      <div className="page-header">
        <h1 className="page-title">Portfolio Observatory</h1>
        <p className="page-subtitle">A living research interface studying how contemporary designers communicate their work</p>
      </div>

      <div className="page-body">
        {/* Stats Grid */}
        <div className="grid-4" style={{ marginBottom: 32 }}>
          <div className="stat-card">
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 8 }}>
              <Users size={18} style={{ color: 'var(--accent)' }} />
              <span className="stat-label">Portfolios</span>
            </div>
            <div className="stat-value">{stats.portfolios}</div>
          </div>
          <div className="stat-card">
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 8 }}>
              <FolderOpen size={18} style={{ color: 'var(--green)' }} />
              <span className="stat-label">Projects</span>
            </div>
            <div className="stat-value">{stats.projects}</div>
          </div>
          <div className="stat-card">
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 8 }}>
              <Globe size={18} style={{ color: 'var(--blue)' }} />
              <span className="stat-label">Domains</span>
            </div>
            <div className="stat-value">{stats.domains}</div>
          </div>
          <div className="stat-card">
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 8 }}>
              <Cpu size={18} style={{ color: 'var(--orange)' }} />
              <span className="stat-label">Technologies</span>
            </div>
            <div className="stat-value">{stats.technologies}</div>
          </div>
        </div>

        {/* What is appearing repeatedly */}
        <div style={{ marginBottom: 32 }}>
          <h2 style={{ fontSize: 18, fontWeight: 700, marginBottom: 16 }}>What Is Appearing Repeatedly?</h2>
          <div className="grid-2">
            <div className="card">
              <div className="card-body">
                <h3 style={{ fontSize: 14, fontWeight: 600, marginBottom: 12, color: 'var(--text-secondary)' }}>Top Domains</h3>
                {topDomains.map(d => (
                  <div key={d.domain} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '6px 0', borderBottom: '1px solid var(--border)' }}>
                    <span style={{ fontSize: 13 }}>{d.domain}</span>
                    <span style={{ fontSize: 12, color: 'var(--text-muted)', fontWeight: 600 }}>{d.count} projects</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="card">
              <div className="card-body">
                <h3 style={{ fontSize: 14, fontWeight: 600, marginBottom: 12, color: 'var(--text-secondary)' }}>Top Technologies</h3>
                {topTechnologies.map(t => (
                  <div key={t.tech} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '6px 0', borderBottom: '1px solid var(--border)' }}>
                    <span style={{ fontSize: 13 }}>{t.tech}</span>
                    <span style={{ fontSize: 12, color: 'var(--text-muted)', fontWeight: 600 }}>{t.count} projects</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Teardown Presence */}
        <div style={{ marginBottom: 32 }}>
          <h2 style={{ fontSize: 18, fontWeight: 700, marginBottom: 16 }}>Case Study Structure Presence</h2>
          <div className="card">
            <div className="card-body">
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))', gap: 12 }}>
                {Object.entries(teardownSummary).map(([layer, counts]) => {
                  const total = counts.detected + counts.probable;
                  const pct = Math.round((total / projects.length) * 100);
                  return (
                    <div key={layer} style={{ padding: 12, background: 'var(--bg-tertiary)', borderRadius: 'var(--radius-sm)' }}>
                      <div style={{ fontSize: 12, fontWeight: 600, textTransform: 'capitalize', marginBottom: 4 }}>{layer}</div>
                      <div style={{ fontSize: 20, fontWeight: 700 }}>{pct}%</div>
                      <div style={{ fontSize: 10, color: 'var(--text-muted)' }}>{counts.detected} detected · {counts.probable} probable</div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>

        {/* Portfolio Cards */}
        <div style={{ marginBottom: 32 }}>
          <h2 style={{ fontSize: 18, fontWeight: 700, marginBottom: 16 }}>The 8 Portfolios</h2>
          <div className="grid-4">
            {portfolioCards.map(p => (
              <Link key={p.id} to={`/dna#${p.id}`} className="card" style={{ textDecoration: 'none', color: 'inherit' }}>
                <div className="card-body">
                  <div className="card-title">{p.name}</div>
                  <div className="card-meta">{p.roleStatement}</div>
                  <div style={{ display: 'flex', gap: 8, fontSize: 11, color: 'var(--text-muted)' }}>
                    <span>{p.projectCount} projects</span>
                    <span>·</span>
                    <span>{p.portfolioTags.length} disciplines</span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>

        {/* Quick Links */}
        <div>
          <h2 style={{ fontSize: 18, fontWeight: 700, marginBottom: 16 }}>Quick Navigation</h2>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
            <Link to="/explore" className="btn btn-primary">Explore All Projects <ArrowUpRight size={14} /></Link>
            <Link to="/patterns" className="btn btn-secondary">Showcase Patterns</Link>
            <Link to="/dna" className="btn btn-secondary">Portfolio DNA</Link>
            <Link to="/atlas" className="btn btn-secondary">Industry Atlas</Link>
            <Link to="/compare" className="btn btn-secondary">Compare</Link>
            <Link to="/teardown" className="btn btn-secondary">Teardown</Link>
            <Link to="/questions" className="btn btn-secondary">Research Questions</Link>
          </div>
        </div>
      </div>
    </div>
  );
}
