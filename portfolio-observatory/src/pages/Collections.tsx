import { useContext, useState, useEffect } from 'react';
import { DataContext } from '../App';
import { Link } from 'react-router-dom';
import { Plus, Trash2 } from 'lucide-react';

export default function Collections() {
  const data = useContext(DataContext);
  const { projects } = data;
  const [collections, setCollections] = useState<Record<string, { name: string; projectIds: string[] }>>(() => {
    try {
      const saved = localStorage.getItem('portoole-collections');
      return saved ? JSON.parse(saved) : {};
    } catch {
      return {};
    }
  });
  const [newCollectionName, setNewCollectionName] = useState('');
  const [selectedCollection, setSelectedCollection] = useState<string | null>(null);

  // Save to localStorage
  useEffect(() => {
    localStorage.setItem('portoole-collections', JSON.stringify(collections));
  }, [collections]);

  const createCollection = () => {
    if (!newCollectionName.trim()) return;
    const id = `col-${Date.now()}`;
    setCollections(prev => ({ ...prev, [id]: { name: newCollectionName.trim(), projectIds: [] } }));
    setNewCollectionName('');
    setSelectedCollection(id);
  };

  const deleteCollection = (id: string) => {
    setCollections(prev => { const next = { ...prev }; delete next[id]; return next; });
    if (selectedCollection === id) setSelectedCollection(null);
  };

  const toggleProject = (collectionId: string, projectId: string) => {
    setCollections(prev => {
      const col = prev[collectionId];
      if (!col) return prev;
      const ids = col.projectIds.includes(projectId)
        ? col.projectIds.filter(id => id !== projectId)
        : [...col.projectIds, projectId];
      return { ...prev, [collectionId]: { ...col, projectIds: ids } };
    });
  };

  const selectedCol = selectedCollection ? collections[selectedCollection] : null;
  const selectedProjects = selectedCol ? projects.filter(p => selectedCol.projectIds.includes(p.id)) : [];

  return (
    <div className="fade-in">
      <div className="page-header">
        <h1 className="page-title">Collections</h1>
        <p className="page-subtitle">Group projects into custom collections for study and reference</p>
      </div>

      <div className="page-body">
        <div className="grid-2">
          {/* Collections list */}
          <div>
            <div style={{ display: 'flex', gap: 8, marginBottom: 16 }}>
              <input
                value={newCollectionName}
                onChange={e => setNewCollectionName(e.target.value)}
                placeholder="New collection name..."
                style={{ flex: 1, padding: '8px 12px', background: 'var(--bg-tertiary)', border: '1px solid var(--border)', borderRadius: 'var(--radius-sm)', color: 'var(--text-primary)', fontSize: 13 }}
                onKeyDown={e => e.key === 'Enter' && createCollection()}
              />
              <button className="btn btn-primary" onClick={createCollection}><Plus size={14} /> Add</button>
            </div>

            {Object.entries(collections).map(([id, col]) => (
              <div
                key={id}
                className={`card ${selectedCollection === id ? '' : ''}`}
                style={{ marginBottom: 8, cursor: 'pointer', borderColor: selectedCollection === id ? 'var(--accent)' : undefined }}
                onClick={() => setSelectedCollection(id)}
              >
                <div className="card-body" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <div>
                    <div style={{ fontSize: 14, fontWeight: 600 }}>{col.name}</div>
                    <div style={{ fontSize: 11, color: 'var(--text-muted)' }}>{col.projectIds.length} projects</div>
                  </div>
                  <button className="btn btn-ghost" onClick={e => { e.stopPropagation(); deleteCollection(id); }} style={{ padding: 4 }}>
                    <Trash2 size={14} style={{ color: 'var(--red)' }} />
                  </button>
                </div>
              </div>
            ))}

            {Object.keys(collections).length === 0 && (
              <div className="empty-state" style={{ padding: 30 }}>
                <p>No collections yet. Create one above.</p>
              </div>
            )}
          </div>

          {/* Collection contents */}
          <div>
            {selectedCol ? (
              <div>
                <h3 style={{ fontSize: 16, fontWeight: 700, marginBottom: 16 }}>{selectedCol.name}</h3>
                {selectedProjects.length === 0 ? (
                  <div className="empty-state" style={{ padding: 30 }}>
                    <p>No projects in this collection yet.</p>
                  </div>
                ) : (
                  <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
                    {selectedProjects.map(project => (
                      <div key={project.id} className="card" style={{ cursor: 'pointer' }}>
                        <div className="card-body" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                          <Link to={`/project/${project.id}`} style={{ textDecoration: 'none', color: 'inherit', flex: 1 }}>
                            <div style={{ fontSize: 13, fontWeight: 600 }}>{project.title}</div>
                            <div style={{ fontSize: 11, color: 'var(--text-muted)' }}>{project.designer}</div>
                          </Link>
                          <button className="btn btn-ghost" onClick={() => toggleProject(selectedCollection!, project.id)} style={{ padding: 4 }}>
                            <Trash2 size={14} />
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                )}

                {/* Add projects to collection */}
                <div style={{ marginTop: 16 }}>
                  <h4 style={{ fontSize: 13, fontWeight: 600, color: 'var(--text-secondary)', marginBottom: 8 }}>Add Projects</h4>
                  <div style={{ maxHeight: 300, overflowY: 'auto' }}>
                    {projects.filter(p => !selectedCol.projectIds.includes(p.id)).slice(0, 20).map(project => (
                      <div key={project.id} style={{ display: 'flex', alignItems: 'center', gap: 8, padding: '6px 0', borderBottom: '1px solid var(--border)' }}>
                        <button className="btn btn-ghost" style={{ padding: 2, fontSize: 16 }} onClick={() => toggleProject(selectedCollection!, project.id)}>+</button>
                        <span style={{ fontSize: 12 }}>{project.title}</span>
                        <span style={{ fontSize: 10, color: 'var(--text-muted)' }}>{project.designer}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            ) : (
              <div className="empty-state">
                <h3>Select a collection</h3>
                <p>Choose a collection from the list to view and manage its projects</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
