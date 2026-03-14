StoryCraft Rebuild Implementation Plan
The project has been wiped clean, giving us the perfect opportunity to build your "dream into reality" precisely to your specifications and the robust architecture it deserves. I understand we need to create a production-ready Web App tracking the Three-Layered Causal Architecture and your intricate lore completely accurately.

Proposed Architecture
1. Project Scaffolding
Frontend: React + TypeScript (via Vite).
Backend Setup: Local Express server to safely handle API calls and local SQLite storage.
State Management: zustand for lightweight, predictable global state.
Styling: Premium custom Vanilla CSS (Variables, Deep Dark Theme, Mythic aesthetic, Inter/Lora font pairing).
2. Core Data Models (Addressing AUTHOR INQUIRY.md)
The entire application logic will ensure characters and lore cannot be hallucinated:

Consolidated Identities: Single source of truth for merged characters (e.g., Kaelen/Ghost, Dragoness/Mother).
Strict Citations: Every character trait, timeline event, and world rule must carry a citation field referencing the specific chapter.
Metaphysical Rule Engine: An automated check ensuring that rules (e.g., First Law of Motion: Hollows moving without heat) are flagged instantly during the audit.
3. Agent Integration
LLM Engine: We will exclusively use gemini-2.5-flash or gemini-2.5-pro (the working production version, explicitly avoiding the deprecated 2.0 per your instructions).
API Security: The frontend will communicate with our Express server /api/generate, keeping your GEMINI_API_KEY safe from the browser.
Lore Extraction Engine: Instead of using an external Python script, we will utilize Gemini 2.5's massive token context window to perform semantic extraction on full book uploads (PDF/DOCX).
When a user uploads a book to the Archive, they can prompt the Engine to Auto-Index to Bible.
The Engine reads the extracted text and outputs a structured JSON representing characters, timeline, locations, and rules, directly populating the 
StoryBible
 matrix with exact chapter citations.
4. UI Layout Components
Main Layout: A modern, sleek, premium aesthetic.
Landing Page (Project Gateway):
Required selection screen when no project is loaded.
Options to create a "New Project" or "Import" a full existing .zip Storycraft Project backup.
Left Panel (Main Navigation/Tabs):
Story Bible: A complex nested view containing:
Synopsis, Chapters, Characters, Creatures, World Building, Timeline, Rules, Secrets.
Write
: A highly polished, distraction-free environment for chapter drafts. Will include a side-panel for chapter selection, word counts, and a premium TipTap rich text editor.
Brainstorm
: Chat interface for Agent discussions involving the Archive.
Archive
: Repository for imported documents to be used as context in Brainstorming.
Lore Oracle: UI panel specifically for the MCP engine interactions.
Settings
: A dynamic model selection interface capable of scanning for running local models (e.g., Ollama) and allowing injection of API keys for remote providers (Gemini, OpenAI, Anthropic, etc).
Features: Implement robust Import and Export functionality for documents.
The Import system acts as a "smart adapter", capable of parsing .txt, .doc, 
.docx
, and .pdf files.
Verification Plan
Scaffold & Run: Run npm run dev and ensure the frontend and Express backend spin up concurrently.
Lore Entry Test: We will manually populate the Story Bible with the precise, consolidated entries from your AUTHOR INQUIRY.md and verify the citations hold.
Audit Test: Create an intentional contradiction (e.g., a Hollow moving without heat) and verify the Audit Agent flags it according to the "Three-Layered Causal Architecture".
NOTE

I am ready to rapidly execute this entire scaffold and build out the features. Once you approve this, I will run the Vite setup and begin writing the custom CSS and React components.