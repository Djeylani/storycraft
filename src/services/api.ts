import type { StoryBible, Chapter, ChatMessage } from '../types';

const API_BASE = '/api'; // proxied to localhost:3001 in dev

const getProjects = async () => {
  const res = await fetch(API_BASE + '/projects');
  return res.json();
};

const createProject = async (id: string, name: string) => {
  const res = await fetch(API_BASE + '/projects', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ id, name })
  });
  return res.json();
};

const getBible = async (projectId: string) => {
  const res = await fetch(API_BASE + '/bible/' + projectId);
  return res.json();
};

const saveBible = async (projectId: string, bible: StoryBible) => {
  const res = await fetch(API_BASE + '/bible/' + projectId, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(bible)
  });
  return res.json();
};

const getChapters = async (projectId: string) => {
  const res = await fetch(API_BASE + '/chapters/' + projectId);
  return res.json();
};

const saveChapter = async (projectId: string, chapter: Chapter) => {
  const res = await fetch(API_BASE + '/chapters/' + projectId, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(chapter)
  });
  return res.json();
};

const generatePrompt = async (prompt: string, usePro: boolean = false, asJson: boolean = false): Promise<string> => {
  const res = await fetch(API_BASE + '/generate', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ prompt, usePro, asJson })
  });
  if (!res.ok) throw new Error("API Generation Error: " + res.statusText);
  const data = await res.json();
  return data.response;
};

const brainstorm = async (bible: StoryBible, history: ChatMessage[], currentMessage: string): Promise<string> => {
  const prompt = "YOU ARE THE STORY ARCHITECT. EXPLICIT DIRECTIVE: NEVER HALUCINATE CHARACTERS OR LORE NOT IN THE BIBLE.\\n" +
    "The author is inquiring about the manuscript. Help them brainstorm or clarify the causal architecture.\\n\\n" +
    "STORY BIBLE CONTEXT:\\n" +
    JSON.stringify(bible, null, 2) + "\\n\\n" +
    "CHAT HISTORY:\\n" +
    history.slice(-5).map(m => m.role + ": " + m.text).join('\\n') + "\\n\\n" +
    "AUTHOR QUESTION/REQUEST:\\n" +
    currentMessage;

  return generatePrompt(prompt, true, false); // Use Gemini 2.5 Pro for Brainstorming
};

const auditText = async (bible: StoryBible, proseText: string): Promise<any> => {
   const prompt = "AUDIT THE FOLLOWING PROSE AGAINST THE CANONICAL STORY BIBLE.\\n" +
     "Identify contradictions in character traits, timeline impossibilities, or violations of the physics/rules (especially First Law of Motion / Movement requiring heat).\\n\\n" +
     "STORY BIBLE RULES & CHARACTERS:\\n" +
     JSON.stringify({ rules: bible.rules, characters: bible.characters }) + "\\n\\n" +
     "PROSE EXCERPT:\\n" +
     proseText + "\\n\\n" +
     "Return a JSON array of issues: [{ 'severity': 'WARNING|CRITICAL', 'quote': '...', 'explanation': '...' }]";

   const jsonStr = await generatePrompt(prompt, false, true); // Flash is fast enough for json formatting
   try {
     return JSON.parse(jsonStr);
   } catch(e) {
     console.error("Failed to parse audit check");
     return [];
   }
};

export const apiService = {
  getProjects,
  createProject,
  getBible,
  saveBible,
  getChapters,
  saveChapter,
  generatePrompt,
  brainstorm,
  auditText
};
