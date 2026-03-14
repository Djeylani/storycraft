import { useStore } from '../store';
import { Book, ChevronLeft, Settings, Edit3, MessageSquare, Archive, DatabaseZap } from 'lucide-react';

export const Sidebar = () => {
  const { isSidebarOpen, setSidebarOpen, activePanel, setActivePanel } = useStore();

  if (!isSidebarOpen) {
    return (
      <button 
        className="sidebar-toggle-closed" 
        onClick={() => setSidebarOpen(true)}
        style={{ position: 'absolute', top: 16, left: 16, zIndex: 100, background: 'var(--bg-elevated)', border: '1px solid var(--border-subtle)', padding: 8, borderRadius: 4, cursor: 'pointer', color: 'var(--text-main)' }}
      >
        <Book size={20} />
      </button>
    );
  }

  return (
    <div className="sidebar">
      <div className="sidebar-header" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div>
          <h1>StoryCraft</h1>
          <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.1em' }}>Mythic Engine</span>
        </div>
        <button onClick={() => setSidebarOpen(false)} style={{ background: 'transparent', border: 'none', padding: 4 }}>
          <ChevronLeft size={20} />
        </button>
      </div>

      <div className="sidebar-content">
        <div style={{ padding: '0 20px', marginBottom: 8 }}>
          <label style={{ fontSize: '0.75rem', color: 'var(--text-muted)', textTransform: 'uppercase' }}>Main Engine</label>
        </div>
        
        <div 
          className={"nav-item " + (activePanel === 'bible' ? 'active' : '')}
          onClick={() => setActivePanel('bible')}
        >
          <Book size={16} />
          Story Bible
        </div>

        <div 
          className={"nav-item " + (activePanel === 'write' ? 'active' : '')}
          onClick={() => setActivePanel('write')}
        >
          <Edit3 size={16} />
          Write
        </div>

        <div 
          className={"nav-item " + (activePanel === 'brainstorm' ? 'active' : '')}
          onClick={() => setActivePanel('brainstorm')}
        >
          <MessageSquare size={16} />
          Brainstorm
        </div>

        <div 
          className={"nav-item " + (activePanel === 'archive' ? 'active' : '')}
          onClick={() => setActivePanel('archive')}
        >
          <Archive size={16} />
          Archive
        </div>

        <div 
          className={"nav-item " + (activePanel === 'oracle' ? 'active' : '')}
          onClick={() => setActivePanel('oracle')}
        >
          <DatabaseZap size={16} />
          Lore Oracle
        </div>
      </div>

      <div style={{ padding: '16px 20px', borderTop: '1px solid var(--border-subtle)' }}>
        <button 
          className={`nav-item ${activePanel === 'settings' ? 'active' : ''}`} 
          onClick={() => setActivePanel('settings')}
          style={{ width: '100%', background: 'transparent', border: 'none', display: 'flex', alignItems: 'center', gap: '8px' }}
        >
          <Settings size={16} />
          <span>System Settings</span>
        </button>
      </div>
    </div>
  );
};
