import { useStore } from '../../store';
import { BookOpen, AlertCircle } from 'lucide-react';

export const ChaptersView = () => {
  const { chapters } = useStore();

  return (
    <div className="bible-section-view custom-scrollbar" style={{ overflowY: 'auto', paddingRight: '16px' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 24 }}>
        <h3 style={{ fontFamily: 'var(--font-display)', color: 'var(--text-main)', fontSize: '1.4rem' }}>Narrative Beats Outline</h3>
      </div>
      
      <p style={{ color: 'var(--text-muted)', marginBottom: '32px', display: 'flex', gap: '8px', alignItems: 'center' }}>
        <AlertCircle size={16} color="var(--accent-gold)"/> 
        This is a high-level summary of your chapters. To write the actual prose, switch to the WRITE panel in the Main Engine.
      </p>

      {chapters.length === 0 ? (
         <div className="empty-state" style={{ marginTop: '40px' }}>
           <BookOpen size={48} className="empty-icon" />
           <p>No chapters structured yet.</p>
         </div>
       ) : (
         <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
           {chapters.map(chap => (
             <div key={chap.id} style={{ display: 'flex', gap: '24px', background: 'var(--bg-elevated)', padding: '24px', borderRadius: '8px', borderLeft: '4px solid var(--accent-gold)' }}>
               <h2 style={{ fontFamily: 'var(--font-display)', color: 'var(--accent-gold)', margin: 0, minWidth: '60px' }}>
                 {String(chap.number).padStart(2, '0')}
               </h2>
               <div style={{ flexGrow: 1 }}>
                 <h4 style={{ fontSize: '1.2rem', margin: '0 0 8px 0' }}>{chap.title || 'Untitled Beat'}</h4>
                 <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', lineHeight: 1.5 }}>
                   Word Count: {chap.word_count || 0}
                 </p>
               </div>
             </div>
           ))}
         </div>
       )}
    </div>
  );
};
