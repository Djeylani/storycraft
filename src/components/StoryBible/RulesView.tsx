import { useStore } from '../../store';
import { Save, ShieldAlert, Zap } from 'lucide-react';

export const RulesView = () => {
  const { storyBible } = useStore();
  const rules = storyBible?.rules || { id: 'r1', cannot_happen: [], always_consequences: [] };

  return (
    <div className="bible-section-view custom-scrollbar" style={{ overflowY: 'auto', paddingRight: '16px' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 24 }}>
        <h3 style={{ fontFamily: 'var(--font-display)', color: 'var(--accent-red)', fontSize: '1.4rem' }}>Metaphysical Constraints</h3>
        <button className="primary"><Save size={16} /> Enforce Matrix</button>
      </div>

      <p style={{ color: 'var(--text-muted)', marginBottom: '32px' }}>
        Rules defined here are explicitly fed to the Audit Engine to prevent hallucinations and plot holes regarding the Three-Layered Causal Architecture.
      </p>
      
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '24px' }}>
        {/* Constraints */}
        <div style={{ background: 'var(--bg-elevated)', padding: '24px', borderRadius: '8px', borderTop: '3px solid var(--accent-red)' }}>
          <h4 style={{ display: 'flex', alignItems: 'center', gap: '8px', color: 'var(--accent-red)', marginBottom: '16px' }}>
             <ShieldAlert size={18} /> "Cannot Happen"
          </h4>
          {rules.cannot_happen.length === 0 ? (
            <p className="placeholder-box" style={{ padding: '16px', fontSize: '0.9rem' }}>Define impossible events (e.g. Hollows moving without heat source).</p>
          ) : (
            rules.cannot_happen.map((rule, idx) => (
              <div key={idx} style={{ padding: '12px', background: 'var(--bg-surface)', marginBottom: '8px', borderRadius: '4px' }}>
                {rule.rule}
              </div>
            ))
          )}
          <button style={{ width: '100%', marginTop: '8px', justifyContent: 'center' }}>+ Add Constraint</button>
        </div>

        {/* Consequences */}
        <div style={{ background: 'var(--bg-elevated)', padding: '24px', borderRadius: '8px', borderTop: '3px solid var(--accent-gold)' }}>
          <h4 style={{ display: 'flex', alignItems: 'center', gap: '8px', color: 'var(--accent-gold)', marginBottom: '16px' }}>
             <Zap size={18} /> "Always Consequences"
          </h4>
          {rules.always_consequences.length === 0 ? (
            <p className="placeholder-box" style={{ padding: '16px', fontSize: '0.9rem' }}>Define absolute reactions (e.g. Using the mythic engine attracts shadows).</p>
          ) : (
            rules.always_consequences.map((consequence, idx) => (
              <div key={idx} style={{ padding: '12px', background: 'var(--bg-surface)', marginBottom: '8px', borderRadius: '4px' }}>
                {consequence.consequence}
              </div>
            ))
          )}
          <button style={{ width: '100%', marginTop: '8px', justifyContent: 'center' }}>+ Add Consequence</button>
        </div>
      </div>
    </div>
  );
};
