import { useStore } from '../../store';
import { Save, Plus, KeyRound } from 'lucide-react';

export const SecretsView = () => {
  const { storyBible } = useStore();
  const secrets = storyBible?.secrets || [];

  return (
    <div className="bible-section-view custom-scrollbar" style={{ overflowY: 'auto', paddingRight: '16px' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 24 }}>
        <h3 style={{ fontFamily: 'var(--font-display)', color: 'var(--text-main)', fontSize: '1.4rem' }}>Concealed Truths</h3>
        <button className="primary"><Save size={16} /> Save Secrets</button>
      </div>
      
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '24px' }}>
         {secrets.length === 0 ? (
           <div className="empty-state" style={{ gridColumn: '1 / -1', marginTop: '40px' }}>
             <KeyRound size={48} className="empty-icon" />
             <p>No secrets embedded in the matrix.</p>
           </div>
         ) : (
           secrets.map((secret, idx) => (
             <div key={idx} style={{ background: 'var(--bg-elevated)', padding: '24px', borderRadius: '8px', border: '1px solid var(--border-subtle)' }}>
                <textarea className="input-field" style={{ minHeight: '100px', marginBottom: '8px' }} value={secret.description} placeholder="Define the hidden truth..." onChange={() => {}} />
             </div>
           ))
         )}
         
         <button className="landing-card" style={{ width: '100%', height: '100%', minHeight: '180px', opacity: 0.7 }} onClick={() => {}}>
           <Plus size={32} />
           <p style={{ marginTop: '16px' }}>Encrypt New Secret</p>
         </button>
      </div>
    </div>
  );
};
