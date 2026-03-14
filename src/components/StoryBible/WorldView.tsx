import { useStore } from '../../store';
import { Save } from 'lucide-react';

export const WorldView = () => {
  const { storyBible, updateBibleSection } = useStore();
  const world = storyBible?.worldbuilding || { era: '', technology_limits: '', social_norms: '', power_systems: '', geography: '', citations: {} };

  const handleChange = (field: keyof typeof world, value: string) => {
    updateBibleSection('worldbuilding', { ...world, [field]: value });
  };

  return (
    <div className="bible-section-view custom-scrollbar" style={{ overflowY: 'auto', paddingRight: '16px' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 24 }}>
        <h3 style={{ fontFamily: 'var(--font-display)', color: 'var(--text-main)', fontSize: '1.4rem' }}>World Architecture</h3>
        <button className="primary"><Save size={16} /> Save Changes</button>
      </div>
      
      <div className="form-group" style={{ marginBottom: '24px' }}>
        <label style={{ fontSize: '0.8rem', color: 'var(--text-muted)', textTransform: 'uppercase' }}>Current Era</label>
        <input className="input-field" value={world.era} onChange={(e) => handleChange('era', e.target.value)} />
      </div>

      <div className="form-group" style={{ marginBottom: '24px' }}>
        <label style={{ fontSize: '0.8rem', color: 'var(--text-muted)', textTransform: 'uppercase' }}>Geographical Boundaries</label>
        <textarea className="input-field" style={{ minHeight: '100px' }} value={world.geography} onChange={(e) => handleChange('geography', e.target.value)} />
      </div>

      <div className="form-group" style={{ marginBottom: '24px' }}>
        <label style={{ fontSize: '0.8rem', color: 'var(--text-muted)', textTransform: 'uppercase' }}>Technological & Metaphysical Limits</label>
        <textarea className="input-field" style={{ minHeight: '100px' }} value={world.technology_limits} onChange={(e) => handleChange('technology_limits', e.target.value)} />
      </div>

      <div className="form-group" style={{ marginBottom: '24px' }}>
        <label style={{ fontSize: '0.8rem', color: 'var(--text-muted)', textTransform: 'uppercase' }}>Power Systems (Magic/Tech)</label>
        <textarea className="input-field" style={{ minHeight: '100px' }} value={world.power_systems} onChange={(e) => handleChange('power_systems', e.target.value)} />
      </div>
    </div>
  );
};
