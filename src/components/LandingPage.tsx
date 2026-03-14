import { useState } from 'react';
import { useStore } from '../store';
import { BookPlus, Import, Library, ChevronRight } from 'lucide-react';

export const LandingPage = () => {
  const { projects, setActiveProject, setProjects } = useStore();
  const [isCreating, setIsCreating] = useState(false);
  const [newProjectName, setNewProjectName] = useState('');

  const handleCreateProject = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newProjectName.trim()) return;

    const id = Date.now().toString();
    const res = await fetch('http://localhost:3001/api/projects', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ id, name: newProjectName.trim() })
    });
    
    if (res.ok) {
      const newProj = await res.json();
      setProjects([newProj, ...projects]);
      setActiveProject(newProj.id);
    }
  };

  return (
    <div className="landing-container">
      <div className="landing-hero">
        <h1 className="landing-title">StoryCraft</h1>
        <h2 className="landing-subtitle">M Y T H I C  E N G I N E</h2>
        
        <div className="landing-actions">
          {!isCreating ? (
            <>
              <button 
                className="landing-card primary-card"
                onClick={() => setIsCreating(true)}
              >
                <BookPlus size={32} />
                <h3>New Project</h3>
                <p>Initialize a blank causality matrix.</p>
              </button>
              
              <button className="landing-card secondary-card">
                <Import size={32} />
                <h3>Import Project</h3>
                <p>Load an existing Lore Archive (.zip)</p>
              </button>
            </>
          ) : (
            <div className="create-form-container">
              <h3>Create New Project</h3>
              <form onSubmit={handleCreateProject}>
                <input 
                  autoFocus
                  type="text" 
                  className="input-field landing-input"
                  placeholder="Project Title..."
                  value={newProjectName}
                  onChange={(e) => setNewProjectName(e.target.value)}
                />
                <div className="form-actions">
                  <button type="button" onClick={() => setIsCreating(false)}>Cancel</button>
                  <button type="submit" className="primary">Initialize</button>
                </div>
              </form>
            </div>
          )}
        </div>

        {projects.length > 0 && !isCreating && (
          <div className="recent-projects">
            <h3><Library size={16} /> Recent Archives</h3>
            <div className="project-list">
              {projects.map(p => (
                 <button 
                   key={p.id} 
                   className="project-list-item"
                   onClick={() => setActiveProject(p.id)}
                 >
                   <span>{p.name}</span>
                   <ChevronRight size={16} />
                 </button>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
