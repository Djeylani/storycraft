import { useEffect } from 'react';
import { useStore } from './store';
import { Sidebar } from './components/Sidebar';
import { Workspace } from './components/Workspace';
import { LandingPage } from './components/LandingPage';
import './styles/index.css';

function App() {
  const { setProjects, activeProjectId } = useStore();

  useEffect(() => {
    // Basic fetch on load to init project state from Express backend
    fetch('http://localhost:3001/api/projects')
      .then(res => res.json())
      .then(data => {
        setProjects(data);
      })
      .catch(err => console.error("Failed to fetch projects backend:", err));
  }, []);

  if (!activeProjectId) {
    return <LandingPage />;
  }

  return (
    <div className="app-container">
      <Sidebar />
      <Workspace />
    </div>
  );
}

export default App;
