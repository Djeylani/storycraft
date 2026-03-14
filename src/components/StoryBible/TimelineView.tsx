import { useStore } from '../../store';
import { Save, Plus, Clock } from 'lucide-react';

export const TimelineView = () => {
  const { storyBible } = useStore();
  const timeline = storyBible?.timeline || [];

  return (
    <div className="bible-section-view custom-scrollbar" style={{ overflowY: 'auto', paddingRight: '16px' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 24 }}>
        <h3 style={{ fontFamily: 'var(--font-display)', color: 'var(--text-main)', fontSize: '1.4rem' }}>Causal Chronology</h3>
        <button className="primary"><Save size={16} /> Save Timeline</button>
      </div>
      
      <div style={{ maxWidth: '800px', margin: '0 auto', position: 'relative' }}>
         <div style={{ position: 'absolute', left: '24px', top: '0', bottom: '0', width: '2px', background: 'var(--border-subtle)', zIndex: 0 }}></div>
         
         {timeline.length === 0 ? (
           <div className="empty-state" style={{ marginTop: '40px' }}>
             <Clock size={48} className="empty-icon" />
             <p>No causal events mapped yet. Establish the timeline.</p>
             <button className="primary" style={{ marginTop: '16px' }}><Plus size={16}/> New Event</button>
           </div>
         ) : (
           timeline.map((event, idx) => (
             <div key={idx} style={{ position: 'relative', paddingLeft: '64px', marginBottom: '32px', zIndex: 1 }}>
               <div style={{ position: 'absolute', left: '16px', top: '24px', width: '16px', height: '16px', borderRadius: '50%', background: 'var(--accent-gold)', border: '4px solid var(--bg-main)' }}></div>
               
               <div style={{ background: 'var(--bg-elevated)', padding: '24px', borderRadius: '8px', border: '1px solid var(--border-subtle)' }}>
                 <input className="input-field" style={{ fontSize: '1.2rem', fontFamily: 'var(--font-display)', marginBottom: '16px', border: 'transparent', background: 'transparent', padding: 0 }} value={event.name} placeholder="Event Name..." onChange={() => {}} />
                 <textarea className="input-field" style={{ minHeight: '80px', border: 'transparent', background: 'transparent', padding: 0 }} value={event.description} placeholder="Event consequence..." onChange={() => {}} />
               </div>
             </div>
           ))
         )}
      </div>
    </div>
  );
};
