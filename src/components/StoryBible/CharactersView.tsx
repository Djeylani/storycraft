import { useState } from 'react';
import { useStore } from '../../store';
import { Plus, User as UserIcon, Save, Bookmark } from 'lucide-react';
import type { CharacterItem } from '../../types';

export const CharactersView = () => {
  const { storyBible, updateBibleSection } = useStore();
  const characters = storyBible?.characters || [];
  
  const [selectedCharId, setSelectedCharId] = useState<string | null>(null);

  const handleAddCharacter = () => {
    const newChar: CharacterItem = {
      id: Date.now().toString(),
      primary_name: 'New Identity',
      aliases: [],
      role: 'SUPPORTING',
      public_traits: [],
      hidden_arc: []
    };
    updateBibleSection('characters', [...characters, newChar]);
    setSelectedCharId(newChar.id);
  };

  const selectedChar = characters.find(c => c.id === selectedCharId);

  return (
    <div className="bible-section-view" style={{ display: 'flex', gap: '24px', height: '100%' }}>
      {/* Left List */}
      <div className="bible-list" style={{ width: '300px', borderRight: '1px solid var(--border-subtle)', paddingRight: '24px', display: 'flex', flexDirection: 'column' }}>
         <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '16px' }}>
           <h3 style={{ color: 'var(--accent-gold)', fontFamily: 'var(--font-display)' }}>Identities</h3>
           <button onClick={handleAddCharacter} style={{ padding: '4px', background: 'transparent', border: 'none' }}><Plus size={18} /></button>
         </div>
         <div className="custom-scrollbar" style={{ overflowY: 'auto', flexGrow: 1, display: 'flex', flexDirection: 'column', gap: '8px' }}>
           {characters.map(char => (
             <div 
               key={char.id} 
               onClick={() => setSelectedCharId(char.id)}
               className={`project-list-item ${selectedCharId === char.id ? 'active' : ''}`}
               style={{ borderColor: selectedCharId === char.id ? 'var(--accent-gold)' : 'var(--border-subtle)', cursor: 'pointer', padding: '12px' }}
             >
               <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                 <UserIcon size={16} color="var(--text-muted)" />
                 <span>{char.primary_name}</span>
               </div>
             </div>
           ))}
         </div>
      </div>

      {/* Right Detail Mode */}
      <div className="bible-detail custom-scrollbar" style={{ flexGrow: 1, overflowY: 'auto', paddingRight: '16px' }}>
         {selectedChar ? (
           <div className="character-editor">
             <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '24px' }}>
               <h2 style={{ fontFamily: 'var(--font-display)', fontSize: '2rem' }}>{selectedChar.primary_name}</h2>
               <button className="primary"><Save size={16} /> Save</button>
             </div>

             <div className="form-group" style={{ marginBottom: '20px' }}>
               <label style={{ fontSize: '0.8rem', color: 'var(--text-muted)', textTransform: 'uppercase' }}>Consolidated Identity (Primary Name)</label>
               <input className="input-field" value={selectedChar.primary_name} onChange={() => {}} />
             </div>

             <div className="form-group" style={{ marginBottom: '20px' }}>
               <label style={{ fontSize: '0.8rem', color: 'var(--text-muted)', textTransform: 'uppercase' }}>Aliases (e.g. Kaelen, White Ghost)</label>
               <input className="input-field" value={selectedChar.aliases.join(', ')} onChange={() => {}} placeholder="Comma separated..." />
             </div>

             <div className="form-group" style={{ marginBottom: '20px' }}>
               <label style={{ fontSize: '0.8rem', color: 'var(--text-muted)', textTransform: 'uppercase', display: 'flex', justifyContent: 'space-between' }}>
                 <span>Public Traits & Citations</span>
                 <button style={{ background: 'transparent', border: 'none', padding: 0 }}><Plus size={14} /></button>
               </label>
               {selectedChar.public_traits.length === 0 ? (
                 <div className="placeholder-box" style={{ padding: '16px', fontSize: '0.9rem' }}>No public traits defined. Add one to anchor causality.</div>
               ) : (
                 selectedChar.public_traits.map((trait, idx) => (
                   <div key={idx} style={{ background: 'var(--bg-elevated)', padding: '12px', borderRadius: '4px', marginBottom: '8px', borderLeft: '3px solid var(--accent-gold)' }}>
                     <p>{trait.trait}</p>
                     <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginTop: '4px' }}><Bookmark size={10} /> Ch. {trait.citation.chapter}: "{trait.citation.excerpt}"</p>
                   </div>
                 ))
               )}
             </div>
           </div>
         ) : (
           <div className="empty-state">
             <UserIcon size={48} className="empty-icon" />
             <p>Select an identity to view their causal nexus.</p>
           </div>
         )}
      </div>
    </div>
  );
};
