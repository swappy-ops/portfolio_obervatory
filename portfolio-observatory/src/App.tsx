import React, { useState } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import Sidebar from './components/Sidebar';
import Overview from './pages/Overview';
import Explore from './pages/Explore';
import ProjectDetail from './pages/ProjectDetail';
import Patterns from './pages/Patterns';
import DNA from './pages/DNA';
import Atlas from './pages/Atlas';
import Compare from './pages/Compare';
import Teardown from './pages/Teardown';
import Timeline from './pages/Timeline';
import Collections from './pages/Collections';
import Questions from './pages/Questions';
import Domains from './pages/Domains';
import { Technologies, Mediums } from './pages/Domains';
import data from './data/observatory-data.json';

export const DataContext = React.createContext(data);

function App() {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <DataContext.Provider value={data}>
      <BrowserRouter>
        <div className="app-layout">
          <button className="sidebar-toggle" onClick={() => setSidebarOpen(!sidebarOpen)}>
            ☰
          </button>
          <Sidebar open={sidebarOpen} onClose={() => setSidebarOpen(false)} />
          <main className="main-content">
            <Routes>
              <Route path="/" element={<Navigate to="/overview" replace />} />
              <Route path="/overview" element={<Overview />} />
              <Route path="/explore" element={<Explore />} />
              <Route path="/project/:id" element={<ProjectDetail />} />
              <Route path="/patterns" element={<Patterns />} />
              <Route path="/dna" element={<DNA />} />
              <Route path="/atlas" element={<Atlas />} />
              <Route path="/compare" element={<Compare />} />
              <Route path="/teardown" element={<Teardown />} />
              <Route path="/timeline" element={<Timeline />} />
              <Route path="/collections" element={<Collections />} />
              <Route path="/questions" element={<Questions />} />
              <Route path="/domains" element={<Domains />} />
              <Route path="/technologies" element={<Technologies />} />
              <Route path="/mediums" element={<Mediums />} />
            </Routes>
          </main>
        </div>
      </BrowserRouter>
    </DataContext.Provider>
  );
}

export default App;
