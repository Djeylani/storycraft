import { useStore } from '../../store';
import { Save, Skull } from 'lucide-react';

export const CreaturesView = () => {
  const { storyBible } = useStore();
  const creatures = storyBible?.creatures || [];

  return (
    <div className="bible-section-view custom-scrollbar" style={{ overflowY: 'auto', paddingRight: '16px' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 24 }}>
        <h3 style={{ fontFamily: 'var(--font-display)', color: 'var(--text-main)', fontSize: '1.4rem' }}>Mythic Entities</h3>
        <button className="primary"><Save size={16} /> Save Changes</button>
      </div>
      
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '24px' }}>
         {creatures.length === 0 ? (
           <div className="empty-state" style={{ gridColumn: '1 / -1', marginTop: '40px' }}>
             <Skull size={48} className="empty-icon" />
             <p>No creatures logged. The world is empty.</p>
           </div>
         ) : (
           creatures.map((creature, idx) => (
             <div key={idx} style={{ background: 'var(--bg-elevated)', padding: '24px', borderRadius: '8px', border: '1px solid var(--border-subtle)' }}>
                <input className="input-field" style={{ fontSize: '1.2rem', fontFamily: 'var(--font-display)', marginBottom: '16px' }} value={creature.name} placeholder="Entity Name..." onChange={() => {}} />
                <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)', textTransform: 'uppercase', marginBottom: '8px' }}>Species Traits</p>
                {creature.species_traits.map((t, i) => (
                  <div key={i} style={{ padding: '8px', background: 'var(--bg-surface)', marginBottom: '4px', borderRadius: '4px', fontSize: '0.9rem' }}>
                    {t.trait}
                  </div>
                ))}
                <button style={{ width: '100%', marginTop: '12px' }}>+ Add Trait</button>
             </div>
           ))
         )}
         
         <button className="landing-card" style={{ width: '100%', height: '100%', minHeight: '180px', opacity: 0.7 }} onClick={() => {}}>
           <Skull size={32} />
           <p style={{ marginTop: '16px' }}>Log New Entity</p>
         </button>
      </div>
    </div>
  );
};
