import { useState, useEffect } from 'react';
import { useStore } from '../store';
import { UploadCloud, FileText, ChevronRight, BookOpen } from 'lucide-react';

interface Archive {
  id: string;
  filename: string;
  content: string;
  uploaded_at: string;
}

export const ArchiveView = () => {
  const { activeProjectId } = useStore();
  const [archives, setArchives] = useState<Archive[]>([]);
  const [selectedArchive, setSelectedArchive] = useState<Archive | null>(null);
  const [isUploading, setIsUploading] = useState(false);

  useEffect(() => {
    if (!activeProjectId) return;
    fetch(`http://localhost:3001/api/archive/${activeProjectId}`)
      .then(res => res.json())
      .then(data => setArchives(data))
      .catch(err => console.error("Failed to fetch archives", err));
  }, [activeProjectId]);

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    if (!e.target.files || e.target.files.length === 0 || !activeProjectId) return;
    const file = e.target.files[0];
    
    setIsUploading(true);
    const formData = new FormData();
    formData.append('file', file);

    try {
      const res = await fetch(`http://localhost:3001/api/archive/${activeProjectId}/upload`, {
        method: 'POST',
        body: formData
      });
      if (res.ok) {
        // Refetch archives
        const updated = await fetch(`http://localhost:3001/api/archive/${activeProjectId}`).then(r => r.json());
        setArchives(updated);
      } else {
        console.error("Upload failed", await res.text());
      }
    } catch (err) {
      console.error("Upload error", err);
    } finally {
      setIsUploading(false);
      if (e.target) e.target.value = ''; // Reset input
    }
  };

  const loadArchiveDetail = async (id: string) => {
    try {
      const res = await fetch(`http://localhost:3001/api/archive/${activeProjectId}/${id}`);
      const data = await res.json();
      setSelectedArchive(data);
    } catch (err) {
      console.error("Failed to load detail", err);
    }
  };

  return (
    <div className="bible-section-view" style={{ display: 'flex', gap: '24px', height: '100%' }}>
      {/* Left List */}
      <div className="bible-list" style={{ width: '350px', borderRight: '1px solid var(--border-subtle)', paddingRight: '24px', display: 'flex', flexDirection: 'column' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' }}>
          <h3 style={{ color: 'var(--text-main)', fontFamily: 'var(--font-display)' }}>Source Material</h3>
        </div>

        <label className="landing-card primary-card" style={{ width: '100%', height: '120px', marginBottom: '24px', padding: '16px' }}>
          <input 
            type="file" 
            accept=".doc,.docx,.pdf,.txt,.md" 
            style={{ display: 'none' }}
            onChange={handleFileUpload}
            disabled={isUploading}
          />
          <UploadCloud size={24} color="var(--accent-gold)" style={{ marginBottom: '8px' }} />
          <h4 style={{ margin: 0 }}>{isUploading ? "Extracting Text..." : "Import File"}</h4>
          <p style={{ fontSize: '0.75rem', marginTop: '4px' }}>PDF, DOCX, TXT</p>
        </label>

        <div className="custom-scrollbar" style={{ overflowY: 'auto', flexGrow: 1, display: 'flex', flexDirection: 'column', gap: '8px' }}>
          {archives.length === 0 && !isUploading && (
             <p className="placeholder-box" style={{ padding: '16px', fontSize: '0.9rem' }}>No documents imported.</p>
          )}
          {archives.map(arch => (
            <div 
              key={arch.id} 
              onClick={() => loadArchiveDetail(arch.id)}
              className={`project-list-item ${selectedArchive?.id === arch.id ? 'active' : ''}`}
              style={{ borderColor: selectedArchive?.id === arch.id ? 'var(--accent-gold)' : 'var(--border-subtle)', cursor: 'pointer', padding: '12px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '12px', overflow: 'hidden' }}>
                <FileText size={16} color="var(--text-muted)" />
                <span style={{ whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{arch.filename}</span>
              </div>
              <ChevronRight size={14} color="var(--text-muted)" />
            </div>
          ))}
        </div>
      </div>

      {/* Right Detail */}
      <div className="bible-detail custom-scrollbar" style={{ flexGrow: 1, overflowY: 'auto', paddingRight: '16px' }}>
         {selectedArchive ? (
           <div className="archive-viewer">
             <h2 style={{ fontFamily: 'var(--font-display)', fontSize: '1.8rem', marginBottom: '8px', color: 'var(--accent-gold)' }}>
               {selectedArchive.filename}
             </h2>
             <p style={{ color: 'var(--text-muted)', fontSize: '0.85rem', marginBottom: '24px', paddingBottom: '24px', borderBottom: '1px solid var(--border-subtle)' }}>
               Imported on: {new Date(selectedArchive.uploaded_at).toLocaleString()}
             </p>
             <div 
               style={{ 
                 fontFamily: 'var(--font-mono)', 
                 fontSize: '0.95rem', 
                 lineHeight: 1.8, 
                 color: 'var(--text-main)', 
                 whiteSpace: 'pre-wrap', 
                 background: 'var(--bg-elevated)', 
                 padding: '24px', 
                 borderRadius: '8px' 
               }}
             >
               {selectedArchive.content}
             </div>
           </div>
         ) : (
           <div className="empty-state">
             <BookOpen size={48} className="empty-icon" />
             <p>Select a source document to view its extracted text.</p>
             <p style={{ fontSize: '0.85rem' }}>This text acts as raw context for the Brainstorm and Oracle engines.</p>
           </div>
         )}
      </div>
    </div>
  );
};
