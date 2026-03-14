import { useStore } from '../store';
import { StoryBibleView } from './StoryBibleView';
import { ArchiveView } from './ArchiveView';
import { BrainstormView } from './BrainstormView';
import { SettingsView } from './SettingsView';
import { WriteView } from './WriteView';
import { Book, MessageSquare, Archive, DatabaseZap } from 'lucide-react';

export const Workspace = () => {
  const { activePanel, activeBibleSection, setActiveBibleSection } = useStore();

  const renderPanelContent = () => {
    switch(activePanel) {
      case 'bible':
        return (
          <div className="panel-inner padding-content">
            <h2 className="panel-title-text"><Book size={24}/> The Lore Matrix</h2>
            <StoryBibleView />
          </div>
        );
      case 'write':
        return (
          <div className="panel-inner" style={{ padding: 0 }}>
            <WriteView />
          </div>
        );
      case 'brainstorm':
        return (
          <div className="panel-inner padding-content">
             <h2 className="panel-title-text"><MessageSquare size={24}/> Author Engine</h2>
             <p className="panel-subtitle">Discuss the archive and brainstorm with the AI.</p>
             <BrainstormView />
          </div>
        );
      case 'archive':
        return (
          <div className="panel-inner padding-content">
            <h2 className="panel-title-text"><Archive size={24}/> Knowledge Archive</h2>
            <p className="panel-subtitle">Imported documents and reference material.</p>
            <ArchiveView />
          </div>
        );
      case 'oracle':
        return (
          <div className="panel-inner padding-content">
            <h2 className="panel-title-text"><DatabaseZap size={24}/> Lore Oracle</h2>
            <p className="panel-subtitle">MCP Engine UI interactions.</p>
            <div className="placeholder-box">Oracle Offline</div>
          </div>
        );
      case 'settings':
        return (
          <div className="panel-inner padding-content">
            <SettingsView />
          </div>
        );
      default:
        return null;
    }
  };

  return (
    <div className="workspace">
      <div className="workspace-tabs">
        {activePanel === 'bible' && (
          <>
            <button 
              className={`tab-btn ${activeBibleSection === 'synopsis' ? 'active' : ''}`}
              onClick={() => setActiveBibleSection('synopsis')}
            >Synopsis</button>
            <button 
              className={`tab-btn ${activeBibleSection === 'chapters' ? 'active' : ''}`}
              onClick={() => setActiveBibleSection('chapters')}
            >Chapters</button>
            <button 
              className={`tab-btn ${activeBibleSection === 'characters' ? 'active' : ''}`}
              onClick={() => setActiveBibleSection('characters')}
            >Characters</button>
            <button 
              className={`tab-btn ${activeBibleSection === 'creatures' ? 'active' : ''}`}
              onClick={() => setActiveBibleSection('creatures')}
            >Creatures</button>
            <button 
              className={`tab-btn ${activeBibleSection === 'world' ? 'active' : ''}`}
              onClick={() => setActiveBibleSection('world')}
            >World Building</button>
            <button 
              className={`tab-btn ${activeBibleSection === 'timeline' ? 'active' : ''}`}
              onClick={() => setActiveBibleSection('timeline')}
            >Timeline</button>
            <button 
              className={`tab-btn ${activeBibleSection === 'rules' ? 'active' : ''}`}
              onClick={() => setActiveBibleSection('rules')}
            >Rules</button>
            <button 
              className={`tab-btn ${activeBibleSection === 'secrets' ? 'active' : ''}`}
              onClick={() => setActiveBibleSection('secrets')}
            >Secrets</button>
          </>
        )}
        {activePanel === 'write' && (
           <div style={{ color: 'var(--text-muted)', fontSize: '0.9rem', textTransform: 'uppercase', letterSpacing: '0.1em', padding: '16px 8px' }}>
             Prose Editor Active
           </div>
        )}
      </div>

      <div className="workspace-content custom-scrollbar">
        {renderPanelContent()}
      </div>
    </div>
  );
};
