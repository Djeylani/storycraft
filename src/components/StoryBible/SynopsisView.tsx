import { useStore } from '../../store';
import { Save } from 'lucide-react';

export const SynopsisView = () => {
  const { storyBible, updateBibleSection } = useStore();

  const handleSave = () => {
    // In the future: trigger the SQLite API save here
  };

  return (
    <div className="bible-section-view">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 24 }}>
        <h3 style={{ fontFamily: 'var(--font-display)', color: 'var(--text-main)', fontSize: '1.4rem' }}>Narrative Arc</h3>
        <button className="primary" onClick={handleSave}><Save size={16} /> Save Changes</button>
      </div>
      
      <textarea 
        className="input-field" 
        style={{ minHeight: '300px', fontSize: '1.1rem', lineHeight: 1.6 }}
        placeholder="Define the core narrative arc and ultimate causal flow..."
        value={storyBible?.synopsis || ''}
        onChange={(e) => updateBibleSection('synopsis', e.target.value)}
      />
    </div>
  );
};
