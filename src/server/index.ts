import express from 'express';
import cors from 'cors';
import Database from 'better-sqlite3';
import { GoogleGenerativeAI } from '@google/generative-ai';
import dotenv from 'dotenv';
import path from 'path';
import { fileURLToPath } from 'node:url';
import multer from 'multer';
import mammoth from 'mammoth';
import * as pdfParseLib from 'pdf-parse';

const pdfParse = (pdfParseLib as any).default || pdfParseLib;

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json({ limit: '50mb' })); // Support large manuscript uploads

// SQLite setup
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const dbPath = path.join(__dirname, '../../storycraft.db');
const db = new Database(dbPath);

// Initialize Tables
db.exec(`
  CREATE TABLE IF NOT EXISTS projects (
    id TEXT PRIMARY KEY,
    name TEXT NOT NULL,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
  );
  
  CREATE TABLE IF NOT EXISTS story_bibles (
    project_id TEXT PRIMARY KEY,
    data JSON NOT NULL
  );
  
  CREATE TABLE IF NOT EXISTS chapters (
    id TEXT PRIMARY KEY,
    project_id TEXT NOT NULL,
    number INTEGER NOT NULL,
    title TEXT NOT NULL,
    content TEXT NOT NULL,
    word_count INTEGER
  );

  CREATE TABLE IF NOT EXISTS archives (
    id TEXT PRIMARY KEY,
    project_id TEXT NOT NULL,
    filename TEXT NOT NULL,
    content TEXT NOT NULL,
    uploaded_at DATETIME DEFAULT CURRENT_TIMESTAMP
  );
`);

const upload = multer({ storage: multer.memoryStorage() });

// --- GEMINI 2.5 INTEGRATION ---
const getGeminiModel = (mode: 'flash' | 'pro' = 'flash') => {
  const apiKey = process.env.VITE_GEMINI_API_KEY || process.env.GEMINI_API_KEY;
  if (!apiKey) throw new Error("Gemini API key is not set in environment.");
  const genAI = new GoogleGenerativeAI(apiKey);
  // Using gemini-2.5 as instructed
  return genAI.getGenerativeModel({ 
    model: mode === 'pro' ? 'gemini-2.5-pro' : 'gemini-2.5-flash' 
  });
};

const CAUSAL_ARCHITECTURE = `In a reality governed by the Three-Layered Causal Architecture, physical matter exists only as 'meaning-sediment' stabilized by symbolic pressure. All life operates within a symbiotic relationship between biological evolution and metaphysical gradients, where bodies function as transducers converting environmental stimuli into narrative meaning. Society is sustained through ritualized customs that manifest symbolic laws, preventing the inevitable 'Symbolic Collapse' caused by archetypal friction or linguistic rot. Ultimately, existence requires a mythic anchor; without it, organisms face physiological degradation and existential erasure, as Mythic Law supersedes all physical constraints.`;

// API Routes
app.get('/api/projects', (_req, res) => {
  const projects = db.prepare('SELECT * FROM projects ORDER BY created_at DESC').all();
  res.json(projects);
});

app.post('/api/projects', (req, res) => {
  const { id, name } = req.body;
  const stmt = db.prepare('INSERT INTO projects (id, name) VALUES (?, ?)');
  stmt.run(id, name);
  res.json({ id, name });
});

app.get('/api/bible/:projectId', (req, res) => {
  const row = db.prepare('SELECT data FROM story_bibles WHERE project_id = ?').get(req.params.projectId) as { data: string };
  res.json(row ? JSON.parse(row.data) : null);
});

app.post('/api/bible/:projectId', (req, res) => {
  const stmt = db.prepare('INSERT OR REPLACE INTO story_bibles (project_id, data) VALUES (?, ?)');
  stmt.run(req.params.projectId, JSON.stringify(req.body));
  res.json({ success: true });
});

app.get('/api/chapters/:projectId', (req, res) => {
  const chapters = db.prepare('SELECT * FROM chapters WHERE project_id = ? ORDER BY number ASC').all(req.params.projectId);
  res.json(chapters);
});

app.post('/api/chapters/:projectId', (req, res) => {
  const { id, number, title, content, word_count } = req.body;
  const stmt = db.prepare('INSERT OR REPLACE INTO chapters (id, project_id, number, title, content, word_count) VALUES (?, ?, ?, ?, ?, ?)');
  stmt.run(id, req.params.projectId, number, title, content, word_count);
  res.json({ success: true });
});

// --- ARCHIVE / DOCUMENT PARSING ---
app.get('/api/archive/:projectId', (req, res) => {
  const archives = db.prepare('SELECT id, filename, uploaded_at FROM archives WHERE project_id = ? ORDER BY uploaded_at DESC').all(req.params.projectId);
  res.json(archives);
});

app.get('/api/archive/:projectId/:archiveId', (req, res) => {
  const archive = db.prepare('SELECT * FROM archives WHERE id = ? AND project_id = ?').get(req.params.archiveId, req.params.projectId);
  res.json(archive);
});

app.post('/api/archive/:projectId/upload', upload.single('file'), async (req, res) => {
  try {
    if (!req.file) {
      return void res.status(400).json({ error: 'No file uploaded' });
    }
    
    const ext = path.extname(req.file.originalname).toLowerCase();
    let extractedText = '';

    if (ext === '.pdf') {
       const data = await pdfParse(req.file.buffer);
       extractedText = data.text;
    } else if (ext === '.docx' || ext === '.doc') {
       const result = await mammoth.extractRawText({ buffer: req.file.buffer });
       extractedText = result.value;
    } else if (ext === '.txt' || ext === '.md') {
       extractedText = req.file.buffer.toString('utf-8');
    } else {
       return void res.status(400).json({ error: 'Unsupported file format' });
    }

    const id = Date.now().toString();
    const stmt = db.prepare('INSERT INTO archives (id, project_id, filename, content) VALUES (?, ?, ?, ?)');
    stmt.run(id, req.params.projectId, req.file.originalname, extractedText);
    
    res.json({ id, filename: req.file.originalname, success: true });
  } catch (err: any) {
    console.error("Upload Error:", err);
    res.status(500).json({ error: 'Failed to process file: ' + err.message });
  }
});

// AI Generation Route (Protected backend)
  app.post('/api/generate', async (req, res) => {
    try {
      const { prompt, asJson, usePro } = req.body;
      const model = getGeminiModel(usePro ? 'pro' : 'flash');
      
      const finalPrompt = "PRIMARY ARCHITECTURAL CONSTRAINT:\\n" + CAUSAL_ARCHITECTURE + "\\n\\n" + prompt;
      
      const result = await model.generateContent({
      contents: [{ role: 'user', parts: [{ text: finalPrompt }] }],
      generationConfig: { 
        responseMimeType: asJson ? "application/json" : "text/plain", 
        temperature: 0.1 
      }
    });
    
    const text = result.response.text();
    res.json({ response: text });
  } catch (err: any) {
    console.error("Gemini Error:", err);
    res.status(500).json({ error: err.message });
  }
});

const PORT = process.env.PORT || 3001;
app.listen(PORT, () => {
  console.log("StoryCraft Local API Server running on port " + PORT);
});
