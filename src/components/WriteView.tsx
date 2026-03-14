import { useStore } from '../store';
import { TipTapEditor } from './TipTapEditor';
import { Plus, FileText, BarChart2 } from 'lucide-react';
import type { Chapter } from '../types';

export const WriteView = () => {
  const { chapters, activeChapterId, setActiveChapter, setChapters } = useStore();

  const handleAddChapter = () => {
    const newChapter: Chapter = {
      id: Date.now().toString(),
      project_id: 'current', // In a real app, this comes from state
      number: chapters.length + 1,
      title: 'Untitled Chapter',
      content: '',
      word_count: 0
    };
    setChapters([...chapters, newChapter]);
    setActiveChapter(newChapter.id);
  };

  const activeChapter = chapters.find(c => c.id === activeChapterId);

  const calculateTotalWords = () => {
    return chapters.reduce((acc, c) => acc + (c.word_count || 0), 0);
  };

  return (
    <div className="bible-section-view" style={{ display: 'flex', gap: '0', height: '100%', padding: 0 }}>
      {/* Left Chapter Nav */}
      <div className="write-sidebar" style={{ width: '280px', borderRight: '1px solid var(--border-subtle)', display: 'flex', flexDirection: 'column', background: 'var(--bg-elevated)' }}>
        <div style={{ padding: '24px 20px', borderBottom: '1px solid var(--border-subtle)' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
            <h3 style={{ fontFamily: 'var(--font-display)', color: 'var(--text-main)', fontSize: '1.2rem', margin: 0 }}>Manuscript</h3>
            <button onClick={handleAddChapter} style={{ background: 'transparent', border: 'none', padding: 4, color: 'var(--accent-gold)', cursor: 'pointer' }}>
              <Plus size={18} />
            </button>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: 'var(--text-muted)', fontSize: '0.8rem', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
            <BarChart2 size={14} /> Total: {calculateTotalWords().toLocaleString()} Words
          </div>
        </div>

        <div className="custom-scrollbar" style={{ overflowY: 'auto', flexGrow: 1, padding: '12px' }}>
          {chapters.length === 0 ? (
            <p className="placeholder-box" style={{ padding: '16px', fontSize: '0.9rem', textAlign: 'center' }}>No chapters drafted yet.</p>
          ) : (
             chapters.map(chap => (
               <div 
                 key={chap.id}
                 onClick={() => setActiveChapter(chap.id)}
                 className={`project-list-item ${activeChapterId === chap.id ? 'active' : ''}`}
                 style={{ 
                   cursor: 'pointer', 
                   padding: '12px 16px', 
                   display: 'flex', 
                   flexDirection: 'column',
                   gap: '4px',
                   borderColor: 'transparent',
                   borderLeft: activeChapterId === chap.id ? '3px solid var(--accent-gold)' : '3px solid transparent',
                   background: activeChapterId === chap.id ? 'rgba(203, 168, 118, 0.05)' : 'transparent',
                   borderBottom: '1px solid var(--border-subtle)'
                 }}
               >
                 <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                   <span style={{ fontWeight: 500, color: activeChapterId === chap.id ? 'var(--accent-gold)' : 'var(--text-main)' }}>
                     Chapter {chap.number}
                   </span>
                   <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>{chap.word_count || 0}w</span>
                 </div>
                 <div style={{ fontSize: '0.85rem', color: 'var(--text-muted)', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                   {chap.title || 'Untitled Beat'}
                 </div>
               </div>
             ))
          )}
        </div>
      </div>

      {/* Right Editor Area */}
      <div className="write-editor-area" style={{ flexGrow: 1, display: 'flex', flexDirection: 'column', background: 'var(--bg-main)' }}>
        {activeChapter ? (
           <div style={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
             {/* Header */}
             <div style={{ padding: '16px 40px', borderBottom: '1px solid var(--border-subtle)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
               <input 
                 className="input-field"
                 style={{ fontSize: '1.4rem', fontFamily: 'var(--font-display)', border: 'none', background: 'transparent', padding: 0, width: '50%' }}
                 value={activeChapter.title}
                 onChange={(e) => {
                    const updated = chapters.map(c => c.id === activeChapter.id ? { ...c, title: e.target.value } : c);
                    setChapters(updated);
                 }}
                 placeholder="Chapter Title..."
               />
             </div>
             {/* Tiptap Container */}
             <div style={{ flexGrow: 1, overflowY: 'auto', padding: '0 40px' }} className="custom-scrollbar">
                <TipTapEditor 
                  content={activeChapter.content || ''} 
                  onChange={(html: string) => {
                    const textContent = new DOMParser().parseFromString(html, 'text/html').body.textContent || "";
                    const wordCount = textContent.trim().split(/\s+/).filter(w => w.length > 0).length;
                    const updated = chapters.map(c => c.id === activeChapter.id ? { ...c, content: html, word_count: wordCount } : c);
                    setChapters(updated);
                  }} 
                />
             </div>
           </div>
        ) : (
           <div className="empty-state" style={{ margin: 'auto' }}>
             <FileText size={48} className="empty-icon" />
             <p>Select a Chapter from the manuscript outliner to begin writing.</p>
           </div>
        )}
      </div>
    </div>
  );
};
