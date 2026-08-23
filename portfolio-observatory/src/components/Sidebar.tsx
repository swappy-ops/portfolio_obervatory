import { NavLink } from 'react-router-dom';
import {
  LayoutDashboard, Search, Layers, Dna, Network,
  GitCompare, Scissors, Clock, Bookmark, HelpCircle,
  Globe, Cpu, Box, X
} from 'lucide-react';

interface SidebarProps {
  open: boolean;
  onClose: () => void;
}

export default function Sidebar({ open, onClose }: SidebarProps) {
  const navItems = [
    { section: 'Navigate', items: [
      { to: '/overview', icon: LayoutDashboard, label: 'Overview' },
      { to: '/explore', icon: Search, label: 'Explore' },
    ]},
    { section: 'Analysis', items: [
      { to: '/patterns', icon: Layers, label: 'Showcase Patterns' },
      { to: '/dna', icon: Dna, label: 'Portfolio DNA' },
      { to: '/atlas', icon: Network, label: 'Industry Atlas' },
      { to: '/compare', icon: GitCompare, label: 'Compare' },
      { to: '/teardown', icon: Scissors, label: 'Teardown' },
    ]},
    { section: 'Explore By', items: [
      { to: '/timeline', icon: Clock, label: 'Timeline' },
      { to: '/domains', icon: Globe, label: 'Domains' },
      { to: '/technologies', icon: Cpu, label: 'Technologies' },
      { to: '/mediums', icon: Box, label: 'Mediums' },
    ]},
    { section: 'Workspace', items: [
      { to: '/collections', icon: Bookmark, label: 'Collections' },
      { to: '/questions', icon: HelpCircle, label: 'Questions' },
    ]},
  ];

  return (
    <>
      {open && <div className="sidebar-overlay" onClick={onClose} style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.5)', zIndex: 99 }} />}
      <aside className={`sidebar ${open ? 'open' : ''}`}>
        <div className="sidebar-header">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <div>
              <div className="sidebar-logo">Portfolio <span>Observatory</span></div>
              <div className="sidebar-subtitle">Design Research System</div>
            </div>
            <button onClick={onClose} style={{ display: 'none' }} className="sidebar-close">
              <X size={18} />
            </button>
          </div>
        </div>
        <nav className="sidebar-nav">
          {navItems.map((section) => (
            <div key={section.section} className="nav-section">
              <div className="nav-section-label">{section.section}</div>
              {section.items.map((item) => (
                <NavLink
                  key={item.to}
                  to={item.to}
                  className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}
                  onClick={onClose}
                >
                  <item.icon size={16} />
                  {item.label}
                </NavLink>
              ))}
            </div>
          ))}
        </nav>
        <div style={{ padding: '12px 16px', borderTop: '1px solid var(--border)', fontSize: '10px', color: 'var(--text-muted)' }}>
          8 portfolios · 101 projects · Captured Aug 2026
        </div>
      </aside>
    </>
  );
}
