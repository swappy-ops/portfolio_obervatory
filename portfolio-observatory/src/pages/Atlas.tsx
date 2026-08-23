import { useContext, useEffect, useRef, useState } from 'react';
import { DataContext } from '../App';
import * as d3 from 'd3';
import { Link } from 'react-router-dom';

export default function Atlas() {
  const data = useContext(DataContext);
  const { projects, portfolios, indices } = data;
  const svgRef = useRef<SVGSVGElement>(null);
  const [selectedNode, setSelectedNode] = useState<any>(null);
  const [filterType, setFilterType] = useState<string>('all');

  useEffect(() => {
    if (!svgRef.current) return;

    const width = svgRef.current.clientWidth || 800;
    const height = 600;

    // Build graph data
    const nodes: any[] = [];
    const links: any[] = [];

    // Add designer nodes
    portfolios.forEach(p => {
      nodes.push({ id: `designer-${p.id}`, label: p.name.split(' ').pop() || p.name, group: 'designer', portfolio: p });
    });

    // Add project nodes
    projects.forEach(p => {
      nodes.push({ id: p.id, label: p.title.length > 30 ? p.title.slice(0, 30) + '...' : p.title, group: 'project', project: p });
      // Link project to designer
      links.push({ source: `designer-${p.designerId}`, target: p.id, type: 'designer-project' });
    });

    // Add domain nodes
    Object.entries(indices.domains).forEach(([domain, ids]) => {
      if (ids.length >= 2) {
        nodes.push({ id: `domain-${domain}`, label: domain, group: 'domain' });
        ids.forEach(pid => {
          links.push({ source: `domain-${domain}`, target: pid, type: 'domain-project' });
        });
      }
    });

    // Add technology nodes
    Object.entries(indices.technologies).forEach(([tech, ids]) => {
      if (ids.length >= 2) {
        nodes.push({ id: `tech-${tech}`, label: tech, group: 'technology' });
        ids.forEach(pid => {
          links.push({ source: `tech-${tech}`, target: pid, type: 'tech-project' });
        });
      }
    });

    // Filter nodes
    let filteredNodes = nodes;
    let filteredLinks = links;
    if (filterType !== 'all') {
      filteredNodes = nodes.filter(n => n.group === filterType || n.group === 'project');
      const nodeIds = new Set(filteredNodes.map(n => n.id));
      filteredLinks = links.filter(l => nodeIds.has(typeof l.source === 'string' ? l.source : (l.source as any).id) && nodeIds.has(typeof l.target === 'string' ? l.target : (l.target as any).id));
    }

    // Clear previous
    d3.select(svgRef.current).selectAll('*').remove();

    const svg = d3.select(svgRef.current)
      .attr('width', width)
      .attr('height', height);

    const groupColors: Record<string, string> = {
      designer: '#8b5cf6',
      project: '#3b82f6',
      domain: '#10b981',
      technology: '#f59e0b',
    };

    const groupRadii: Record<string, number> = {
      designer: 20,
      project: 6,
      domain: 14,
      technology: 12,
    };

    const simulation = d3.forceSimulation(filteredNodes)
      .force('link', d3.forceLink(filteredLinks).id((d: any) => d.id).distance(80))
      .force('charge', d3.forceManyBody().strength(-200))
      .force('center', d3.forceCenter(width / 2, height / 2))
      .force('collision', d3.forceCollide().radius(20));

    const link = svg.append('g')
      .selectAll('line')
      .data(filteredLinks)
      .join('line')
      .attr('stroke', '#2a2a2e')
      .attr('stroke-opacity', 0.4)
      .attr('stroke-width', 1);

    const node = svg.append('g')
      .selectAll('g')
      .data(filteredNodes)
      .join('g')
      .call(d3.drag<any, any>()
        .on('start', (event, d) => { if (!event.active) simulation.alphaTarget(0.3).restart(); d.fx = d.x; d.fy = d.y; })
        .on('drag', (event, d) => { d.fx = event.x; d.fy = event.y; })
        .on('end', (event, d) => { if (!event.active) simulation.alphaTarget(0); d.fx = null; d.fy = null; })
      );

    node.append('circle')
      .attr('r', d => groupRadii[d.group] || 6)
      .attr('fill', d => groupColors[d.group] || '#636E72')
      .attr('stroke', '#0a0a0b')
      .attr('stroke-width', 2)
      .on('click', (_event, d) => setSelectedNode(d));

    node.append('text')
      .attr('dx', d => (groupRadii[d.group] || 6) + 4)
      .attr('dy', '0.35em')
      .text(d => d.label)
      .attr('fill', '#a0a0a8')
      .attr('font-size', d => d.group === 'designer' ? '11px' : '9px')
      .attr('pointer-events', 'none');

    simulation.on('tick', () => {
      link
        .attr('x1', (d: any) => d.source.x)
        .attr('y1', (d: any) => d.source.y)
        .attr('x2', (d: any) => d.target.x)
        .attr('y2', (d: any) => d.target.y);

      node.attr('transform', d => `translate(${d.x},${d.y})`);
    });

    return () => { simulation.stop(); };
  }, [projects, portfolios, indices, filterType]);

  return (
    <div className="fade-in">
      <div className="page-header">
        <h1 className="page-title">Industry Atlas</h1>
        <p className="page-subtitle">Visual map connecting designers, projects, domains, and technologies</p>
      </div>

      <div className="page-body">
        {/* Filter */}
        <div style={{ display: 'flex', gap: 8, marginBottom: 16 }}>
          {['all', 'designer', 'domain', 'technology'].map(type => (
            <button key={type} className={`btn ${filterType === type ? 'btn-primary' : 'btn-secondary'}`} onClick={() => setFilterType(type)}>
              {type === 'all' ? 'All' : type.charAt(0).toUpperCase() + type.slice(1) + 's'}
            </button>
          ))}
        </div>

        <div className="atlas-container">
          <svg ref={svgRef} style={{ width: '100%', height: '100%' }} />
        </div>

        {/* Legend */}
        <div style={{ display: 'flex', gap: 24, marginTop: 16, fontSize: 12 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
            <div style={{ width: 12, height: 12, borderRadius: '50%', background: '#8b5cf6' }} />
            <span>Designer</span>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
            <div style={{ width: 8, height: 8, borderRadius: '50%', background: '#3b82f6' }} />
            <span>Project</span>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
            <div style={{ width: 10, height: 10, borderRadius: '50%', background: '#10b981' }} />
            <span>Domain</span>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
            <div style={{ width: 10, height: 10, borderRadius: '50%', background: '#f59e0b' }} />
            <span>Technology</span>
          </div>
        </div>

        {/* Selected node info */}
        {selectedNode && (
          <div className="card" style={{ marginTop: 16 }}>
            <div className="card-body">
              <h3 style={{ fontSize: 14, fontWeight: 600, marginBottom: 4 }}>
                {selectedNode.label}
                <span style={{ fontSize: 11, color: 'var(--text-muted)', marginLeft: 8, textTransform: 'capitalize' }}>({selectedNode.group})</span>
              </h3>
              {selectedNode.group === 'designer' && (
                <Link to={`/dna#${selectedNode.portfolio.id}`} className="btn btn-secondary" style={{ fontSize: 11, marginTop: 8 }}>
                  View DNA Profile →
                </Link>
              )}
              {selectedNode.group === 'project' && (
                <Link to={`/project/${selectedNode.project.id}`} className="btn btn-secondary" style={{ fontSize: 11, marginTop: 8 }}>
                  View Project →
                </Link>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
