import { useState, useEffect } from 'react';
import { useStore } from '../store';
import { Cpu, Key, Search } from 'lucide-react';

export const SettingsView = () => {
  const { settings, updateSettings } = useStore();
  const [isScanning, setIsScanning] = useState(false);

  const scanLocalModels = async () => {
    setIsScanning(true);
    try {
      // standard Ollama port
      const res = await fetch('http://localhost:11434/api/tags');
      if (res.ok) {
        const data = await res.json();
        const models = data.models.map((m: any) => ({ id: m.name, name: m.name }));
        updateSettings({ localModels: models });
      }
    } catch (err) {
      console.error("Local model scan failed. Ensure Ollama is running.", err);
    } finally {
      setIsScanning(false);
    }
  };

  useEffect(() => {
    if (settings.localModels.length === 0) {
      scanLocalModels();
    }
  }, []);

  const handleProviderChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const provider = e.target.value as any;
    updateSettings({ activeProvider: provider });
    
    // Auto-select a model if switching to a provider
    if (provider === 'gemini') updateSettings({ activeModel: 'gemini-2.5-flash' });
    if (provider === 'openai') updateSettings({ activeModel: 'gpt-4o' });
    if (provider === 'anthropic') updateSettings({ activeModel: 'claude-3-5-sonnet-20241022' });
    if (provider === 'ollama' && settings.localModels.length > 0) updateSettings({ activeModel: settings.localModels[0].id });
  };

  const handleKeyChange = (provider: 'gemini' | 'openai' | 'anthropic', val: string) => {
    updateSettings({ apiKeys: { ...settings.apiKeys, [provider]: val } });
  };

  return (
    <div className="bible-section-view custom-scrollbar" style={{ overflowY: 'auto', paddingRight: '16px', maxWidth: '800px', margin: '0 auto' }}>
      <div style={{ marginBottom: 40, paddingBottom: 24, borderBottom: '1px solid var(--border-subtle)' }}>
         <h3 style={{ fontFamily: 'var(--font-display)', color: 'var(--text-main)', fontSize: '1.4rem', display: 'flex', alignItems: 'center', gap: '8px' }}>
           <Cpu size={24} color="var(--accent-gold)"/> Active Engine Configuration
         </h3>
         <p style={{ color: 'var(--text-muted)', marginTop: '8px' }}>Select the primary intelligence provider for Brainstorming and Generation.</p>
         
         <div className="form-group" style={{ marginTop: '24px' }}>
           <label style={{ fontSize: '0.8rem', color: 'var(--text-muted)', textTransform: 'uppercase' }}>Provider Core</label>
           <select className="input-field" value={settings.activeProvider} onChange={handleProviderChange}>
             <option value="gemini">Google Gemini (Recommended)</option>
             <option value="openai">OpenAI (ChatGPT)</option>
             <option value="anthropic">Anthropic (Claude)</option>
             <option value="ollama">Ollama (Local Offline)</option>
           </select>
         </div>

         <div className="form-group" style={{ marginTop: '24px' }}>
           <label style={{ fontSize: '0.8rem', color: 'var(--text-muted)', textTransform: 'uppercase', display: 'flex', justifyContent: 'space-between' }}>
             Active Model
             {settings.activeProvider === 'ollama' && (
                <button onClick={scanLocalModels} style={{ background: 'transparent', border: 'none', padding: 0, color: 'var(--accent-gold)', display: 'flex', alignItems: 'center', gap: '4px' }}>
                  <Search size={12}/> {isScanning ? 'Scanning...' : 'Rescan Models'}
                </button>
             )}
           </label>
           
           {settings.activeProvider === 'ollama' ? (
             <select 
               className="input-field" 
               value={settings.activeModel} 
               onChange={e => updateSettings({ activeModel: e.target.value })}
             >
               {settings.localModels.length === 0 ? (
                 <option value="">No local models found / Ollama offline</option>
               ) : (
                 settings.localModels.map(m => (
                   <option key={m.id} value={m.id}>{m.name}</option>
                 ))
               )}
             </select>
           ) : (
             <input className="input-field" value={settings.activeModel} onChange={e => updateSettings({ activeModel: e.target.value })} />
           )}
         </div>
      </div>

      <div>
         <h3 style={{ fontFamily: 'var(--font-display)', color: 'var(--text-main)', fontSize: '1.4rem', display: 'flex', alignItems: 'center', gap: '8px' }}>
           <Key size={24} color="var(--accent-gold)"/> API Keys & Injection
         </h3>
         <p style={{ color: 'var(--text-muted)', marginTop: '8px', marginBottom: '24px' }}>
           Keys are securely stored locally within the environment. They are injected at runtime into the local API proxy.
         </p>
         
         <div className="form-group" style={{ marginBottom: '24px' }}>
           <label style={{ fontSize: '0.8rem', color: 'var(--text-muted)', textTransform: 'uppercase' }}>Gemini API Key</label>
           <input type="password" placeholder="AIzaSy..." className="input-field" value={settings.apiKeys.gemini} onChange={e => handleKeyChange('gemini', e.target.value)} />
         </div>

         <div className="form-group" style={{ marginBottom: '24px' }}>
           <label style={{ fontSize: '0.8rem', color: 'var(--text-muted)', textTransform: 'uppercase' }}>OpenAI API Key</label>
           <input type="password" placeholder="sk-..." className="input-field" value={settings.apiKeys.openai} onChange={e => handleKeyChange('openai', e.target.value)} />
         </div>

         <div className="form-group" style={{ marginBottom: '24px' }}>
           <label style={{ fontSize: '0.8rem', color: 'var(--text-muted)', textTransform: 'uppercase' }}>Anthropic API Key</label>
           <input type="password" placeholder="sk-ant-..." className="input-field" value={settings.apiKeys.anthropic} onChange={e => handleKeyChange('anthropic', e.target.value)} />
         </div>
      </div>
      
    </div>
  );
};
