import { useContext, useState, useMemo, useCallback } from 'react';
import { DataContext } from '../App';
import { Link } from 'react-router-dom';
import { Search, X, Grid, List, ExternalLink } from 'lucide-react';

const FILTER_CATEGORIES = [
  { key: 'designer', label: 'Designer', values: [] },
  { key: 'domain', label: 'Domain', values: ['healthcare', 'automotive', 'enterprise', 'fintech', 'education', 'culture', 'sustainability', 'social-impact', 'elderly-care', 'neurodivergence', 'rural', 'public-service', 'retail', 'entertainment'] },
  { key: 'technology', label: 'Technology', values: ['ai', 'ar', 'vr', 'xr', 'mixed-reality', 'iot', 'multimodal', 'voice-ui', 'gesture', 'haptics', 'spatial-computing', 'mobile', 'web', 'physical-computing', 'mechatronics', 'digital-fabrication'] },
  { key: 'medium', label: 'Medium', values: ['app', 'website', 'device', 'installation', 'exhibition', 'prototype', 'system', 'experience', 'infographic', 'packaging'] },
  { key: 'pattern', label: 'Pattern', values: ['hero-first', 'editorial', 'scroll-narrative', 'image-led', 'video-led', 'gallery', 'process-led', 'outcome-led', 'minimal', 'documentation-heavy', 'experimental-navigation', 'personality-led', 'art-direction-first', 'illustrated', 'research-forward'] },
];

export default function Explore() {
  const data = useContext(DataContext);
  const { projects, portfolios, indices } = data;

  const [search, setSearch] = useState('');
  const [activeFilters, setActiveFilters] = useState<Record<string, Set<string>>>({});
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [sortBy, setSortBy] = useState<'title' | 'designer' | 'tags'>('title');

  const toggleFilter = useCallback((category: string, value: string) => {
    setActiveFilters(prev => {
      const current = prev[category] || new Set();
      const next = new Set(current);
      if (next.has(value)) next.delete(value);
      else next.add(value);
      const updated = { ...prev, [category]: next };
      if (next.size === 0) delete updated[category];
      return updated;
    });
  }, []);

  const clearFilters = useCallback(() => setActiveFilters({}), []);

  const filteredProjects = useMemo(() => {
    let results = [...projects];

    // Search filter
    if (search.trim()) {
      const q = search.toLowerCase();
      results = results.filter(p =>
        p.title.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q) ||
        p.designer.toLowerCase().includes(q) ||
        p.tags.some(t => t.toLowerCase().includes(q)) ||
        p.disciplines.some(d => d.toLowerCase().includes(q))
      );
    }

    // Tag filters
    for (const [category, values] of Object.entries(activeFilters)) {
      if (values.size === 0) continue;
      results = results.filter(p => {
        if (category === 'designer') {
          return [...values].some(v => p.designerId === v);
        }
        return [...values].some(v => p.tags.includes(v) || p.showcasePatterns.includes(v));
      });
    }

    // Sort
    results.sort((a, b) => {
      if (sortBy === 'title') return a.title.localeCompare(b.title);
      if (sortBy === 'designer') return a.designer.localeCompare(b.designer);
      if (sortBy === 'tags') return b.tags.length - a.tags.length;
      return 0;
    });

    return results;
  }, [projects, search, activeFilters, sortBy]);

  const totalActiveFilters = Object.values(activeFilters).reduce((sum, s) => sum + s.size, 0);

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
        <h1 className="page-title">Explore</h1>
        <p className="page-subtitle">{projects.length} projects across {portfolios.length} portfolios</p>
      </div>

      <div className="page-body">
        {/* Search */}
        <div className="search-container" style={{ marginBottom: 16 }}>
          <Search className="search-icon" />
          <input
            className="search-input"
            placeholder="Search projects, designers, tags..."
            value={search}
            onChange={e => setSearch(e.target.value)}
          />
        </div>

        {/* Filters */}
        {FILTER_CATEGORIES.map(cat => (
          <div key={cat.key} style={{ marginBottom: 10 }}>
            <div style={{ fontSize: 11, fontWeight: 600, color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: 0.5, marginBottom: 6 }}>{cat.label}</div>
            <div className="filter-bar" style={{ marginTop: 0 }}>
              {cat.values.map(v => {
                const isActive = activeFilters[cat.key]?.has(v);
                const idx = cat.key === 'designer' ? 'designers' : cat.key === 'domain' ? 'domains' : cat.key === 'technology' ? 'technologies' : cat.key === 'medium' ? 'mediums' : 'patterns';
                const count = (indices as any)[idx]?.[v]?.length || 0;
                return (
                  <button
                    key={v}
                    className={`filter-chip ${isActive ? 'active' : ''}`}
                    onClick={() => toggleFilter(cat.key, v)}
                  >
                    {v} {count > 0 && <span style={{ opacity: 0.6 }}>({count})</span>}
                  </button>
                );
              })}
            </div>
          </div>
        ))}

        {/* Active filters bar */}
        {totalActiveFilters > 0 && (
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 16, padding: '8px 12px', background: 'var(--bg-tertiary)', borderRadius: 'var(--radius-sm)' }}>
            <span style={{ fontSize: 12, color: 'var(--text-muted)' }}>{totalActiveFilters} filter{totalActiveFilters > 1 ? 's' : ''} active</span>
            <button className="btn btn-ghost" style={{ fontSize: 11, padding: '2px 8px' }} onClick={clearFilters}>
              <X size={12} /> Clear all
            </button>
          </div>
        )}

        {/* Controls */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
          <span style={{ fontSize: 13, color: 'var(--text-secondary)' }}>
            Showing <strong style={{ color: 'var(--text-primary)' }}>{filteredProjects.length}</strong> of {projects.length} projects
          </span>
          <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
            <select
              value={sortBy}
              onChange={e => setSortBy(e.target.value as any)}
              style={{ padding: '4px 8px', background: 'var(--bg-tertiary)', border: '1px solid var(--border)', borderRadius: 'var(--radius-sm)', color: 'var(--text-secondary)', fontSize: 12 }}
            >
              <option value="title">Sort by Title</option>
              <option value="designer">Sort by Designer</option>
              <option value="tags">Sort by Tag Count</option>
            </select>
            <button className={`btn btn-ghost ${viewMode === 'grid' ? 'active' : ''}`} onClick={() => setViewMode('grid')} style={{ padding: 4 }}>
              <Grid size={16} />
            </button>
            <button className={`btn btn-ghost ${viewMode === 'list' ? 'active' : ''}`} onClick={() => setViewMode('list')} style={{ padding: 4 }}>
              <List size={16} />
            </button>
          </div>
        </div>

        {/* Results */}
        {filteredProjects.length === 0 ? (
          <div className="empty-state">
            <h3>No projects match</h3>
            <p>Try adjusting your search or filters</p>
          </div>
        ) : viewMode === 'grid' ? (
          <div className="grid-4">
            {filteredProjects.map(project => (
              <Link key={project.id} to={`/project/${project.id}`} className="card" style={{ textDecoration: 'none', color: 'inherit' }}>
                <div className="card-body">
                  <div className="card-title" style={{ fontSize: 13, lineHeight: 1.4, marginBottom: 6 }}>{project.title}</div>
                  <div className="card-meta">{project.designer}</div>
                  {project.description && (
                    <div style={{ fontSize: 11, color: 'var(--text-muted)', marginBottom: 8, lineHeight: 1.5, display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>
                      {project.description}
                    </div>
                  )}
                  <div className="tag-group" style={{ marginBottom: 8 }}>
                    {project.tags.slice(0, 4).map(tag => (
                      <span key={tag} className="tag" style={{ background: getTagColor(tag) }}>{getTagLabel(tag)}</span>
                    ))}
                    {project.tags.length > 4 && (
                      <span className="tag" style={{ background: 'var(--bg-tertiary)', color: 'var(--text-muted)' }}>+{project.tags.length - 4}</span>
                    )}
                  </div>
                  <div style={{ display: 'flex', gap: 8, fontSize: 10, color: 'var(--text-muted)' }}>
                    {project.year && <span>{project.year}</span>}
                    {project.duration && <span>{project.duration}</span>}
                    <span>{project.tags.length} tags</span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
            {filteredProjects.map(project => (
              <Link key={project.id} to={`/project/${project.id}`} className="card" style={{ textDecoration: 'none', color: 'inherit' }}>
                <div className="card-body" style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
                  <div style={{ flex: 1 }}>
                    <div className="card-title" style={{ fontSize: 14 }}>{project.title}</div>
                    <div className="card-meta">{project.designer} · {project.tags.length} tags</div>
                  </div>
                  <div className="tag-group">
                    {project.tags.slice(0, 3).map(tag => (
                      <span key={tag} className="tag" style={{ background: getTagColor(tag) }}>{getTagLabel(tag)}</span>
                    ))}
                  </div>
                  <ExternalLink size={14} style={{ color: 'var(--text-muted)', flexShrink: 0 }} />
                </div>
              </Link>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
