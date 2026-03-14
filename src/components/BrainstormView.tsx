import { useState, useEffect, useRef } from 'react';
import { useStore } from '../store';
import { Send, Bot, User, CheckSquare, Square } from 'lucide-react';
import type { ChatMessage } from '../types';

interface ArchiveRef {
  id: string;
  filename: string;
  content: string;
}

export const BrainstormView = () => {
  const { activeProjectId } = useStore();
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [archives, setArchives] = useState<ArchiveRef[]>([]);
  const [selectedArchives, setSelectedArchives] = useState<Set<string>>(new Set());
  
  const endOfMessagesRef = useRef<HTMLDivElement>(null);

  // Fetch available archives to use as context
  useEffect(() => {
    if (!activeProjectId) return;
    fetch(`http://localhost:3001/api/archive/${activeProjectId}`)
      .then(res => res.json())
      .then(data => {
        setArchives(data);
      })
      .catch(console.error);
  }, [activeProjectId]);

  useEffect(() => {
    endOfMessagesRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isTyping]);

  const toggleArchive = async (id: string) => {
    const newSet = new Set(selectedArchives);
    if (newSet.has(id)) {
      newSet.delete(id);
      setSelectedArchives(newSet);
    } else {
      // We need the content. The list API doesn't return content to save bandwidth.
      const res = await fetch(`http://localhost:3001/api/archive/${activeProjectId}/${id}`);
      const detail = await res.json();
      
      setArchives(prev => prev.map(a => a.id === id ? { ...a, content: detail.content } : a));
      newSet.add(id);
      setSelectedArchives(newSet);
    }
  };

  const handleSend = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim() || isTyping) return;

    const userMsg: ChatMessage = { id: Date.now().toString(), role: 'user', text: input, timestamp: new Date().toISOString() };
    setMessages(prev => [...prev, userMsg]);
    setInput('');
    setIsTyping(true);

    try {
      // Build Prompt with Selected Contexts
      let contextStr = "ARCHIVED CONTEXT:\\n";
      archives.filter(a => selectedArchives.has(a.id)).forEach(a => {
        contextStr += `--- Document: ${a.filename} ---\\n${a.content}\\n\\n`;
      });
      
      if (selectedArchives.size === 0) {
        contextStr = "";
      }

      const finalPrompt = `${contextStr}USER MESSAGE: ${userMsg.text}`;

      const res = await fetch('http://localhost:3001/api/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ prompt: finalPrompt })
      });

      const data = await res.json();
      const aiMsg: ChatMessage = { id: Date.now().toString(), role: 'agent', text: data.response || data.error, timestamp: new Date().toISOString() };
      setMessages(prev => [...prev, aiMsg]);
    } catch (err) {
      console.error(err);
    } finally {
      setIsTyping(false);
    }
  };

  return (
    <div className="bible-section-view" style={{ display: 'flex', gap: '24px', height: '100%', paddingBottom: '16px' }}>
      
      {/* Left Chat Area */}
      <div style={{ flexGrow: 1, display: 'flex', flexDirection: 'column', border: '1px solid var(--border-subtle)', borderRadius: '12px', background: 'var(--bg-surface)', overflow: 'hidden' }}>
        <div className="custom-scrollbar" style={{ flexGrow: 1, overflowY: 'auto', padding: '24px', display: 'flex', flexDirection: 'column', gap: '16px' }}>
          {messages.length === 0 ? (
            <div className="empty-state" style={{ margin: 'auto' }}>
              <Bot size={48} className="empty-icon" />
              <p>The Author Engine is online. Ask a question or brainstorm lore.</p>
            </div>
          ) : (
             messages.map(msg => (
               <div key={msg.id} style={{ display: 'flex', gap: '16px', alignSelf: msg.role === 'user' ? 'flex-end' : 'flex-start', maxWidth: '80%' }}>
                 {msg.role === 'agent' && <div style={{ background: 'var(--bg-elevated)', padding: '8px', borderRadius: '50%', height: 'fit-content' }}><Bot size={18} color="var(--accent-gold)"/></div>}
                 
                 <div style={{ 
                   background: msg.role === 'user' ? 'rgba(203, 168, 118, 0.1)' : 'var(--bg-elevated)', 
                   border: msg.role === 'user' ? '1px solid rgba(203, 168, 118, 0.3)' : '1px solid var(--border-subtle)',
                   padding: '16px', 
                   borderRadius: '12px',
                   lineHeight: 1.6,
                   color: 'var(--text-main)',
                   whiteSpace: 'pre-wrap'
                 }}>
                   {msg.text}
                 </div>

                 {msg.role === 'user' && <div style={{ background: 'var(--bg-elevated)', padding: '8px', borderRadius: '50%', height: 'fit-content' }}><User size={18} color="var(--text-muted)"/></div>}
               </div>
             ))
          )}
          {isTyping && (
             <div style={{ display: 'flex', gap: '16px', alignSelf: 'flex-start', maxWidth: '80%' }}>
               <div style={{ background: 'var(--bg-elevated)', padding: '8px', borderRadius: '50%', height: 'fit-content' }}><Bot size={18} color="var(--accent-gold)"/></div>
               <div style={{ background: 'var(--bg-elevated)', padding: '16px', borderRadius: '12px', border: '1px solid var(--border-subtle)' }}>
                 Transcribing causality...
               </div>
             </div>
          )}
          <div ref={endOfMessagesRef} />
        </div>

        <div style={{ padding: '16px', borderTop: '1px solid var(--border-subtle)', background: 'var(--bg-elevated)' }}>
          <form onSubmit={handleSend} style={{ display: 'flex', gap: '12px' }}>
            <input 
              className="input-field" 
              style={{ flexGrow: 1, padding: '16px', fontSize: '1rem' }}
              value={input}
              onChange={e => setInput(e.target.value)}
              placeholder="Query the Mythic Engine..." 
              disabled={isTyping}
            />
            <button type="submit" className="primary" disabled={isTyping} style={{ padding: '0 24px' }}>
              <Send size={18} />
            </button>
          </form>
        </div>
      </div>

      {/* Right Context Panel */}
      <div style={{ width: '300px', display: 'flex', flexDirection: 'column' }}>
        <h3 style={{ fontFamily: 'var(--font-display)', color: 'var(--text-main)', marginBottom: '16px' }}>Contextual Awareness</h3>
        <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)', marginBottom: '24px' }}>
          Select documents from the Knowledge Archive to inject their extracted text into the Engine's prompt context.
        </p>

        <div className="custom-scrollbar" style={{ overflowY: 'auto', display: 'flex', flexDirection: 'column', gap: '8px' }}>
          {archives.length === 0 ? (
             <div className="placeholder-box" style={{ padding: '16px', fontSize: '0.9rem' }}>No archives imported.</div>
          ) : (
            archives.map(arch => (
              <div 
                key={arch.id} 
                onClick={() => toggleArchive(arch.id)}
                className={`project-list-item`}
                style={{ 
                  cursor: 'pointer', 
                  padding: '12px', 
                  display: 'flex', 
                  justifyContent: 'space-between', 
                  alignItems: 'center',
                  borderColor: selectedArchives.has(arch.id) ? 'var(--accent-gold)' : 'var(--border-subtle)',
                  background: selectedArchives.has(arch.id) ? 'rgba(203, 168, 118, 0.05)' : 'var(--bg-surface)'
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '12px', overflow: 'hidden' }}>
                  {selectedArchives.has(arch.id) ? <CheckSquare size={16} color="var(--accent-gold)" /> : <Square size={16} color="var(--text-muted)" />}
                  <span style={{ whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis', fontSize: '0.9rem' }}>{arch.filename}</span>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    
    </div>
  );
};
