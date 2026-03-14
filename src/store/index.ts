import { create } from 'zustand';
import type { StoryBible, Chapter, ChatMessage } from '../types';

interface StoreState {
  isSidebarOpen: boolean;
  setSidebarOpen: (open: boolean) => void;
  
  activePanel: 'bible' | 'write' | 'brainstorm' | 'archive' | 'oracle' | 'settings';
  setActivePanel: (panel: 'bible' | 'write' | 'brainstorm' | 'archive' | 'oracle' | 'settings') => void;

  activeBibleSection: 'synopsis' | 'chapters' | 'characters' | 'creatures' | 'world' | 'timeline' | 'rules' | 'secrets';
  setActiveBibleSection: (section: 'synopsis' | 'chapters' | 'characters' | 'creatures' | 'world' | 'timeline' | 'rules' | 'secrets') => void;

  projects: { id: string; name: string }[];
  activeProjectId: string | null;
  setProjects: (projects: { id: string; name: string }[]) => void;
  setActiveProject: (id: string | null) => void;

  settings: {
    activeProvider: 'gemini' | 'openai' | 'anthropic' | 'ollama' | 'local';
    activeModel: string;
    apiKeys: {
      gemini: string;
      openai: string;
      anthropic: string;
    };
    localModels: { id: string; name: string }[];
  };
  updateSettings: (updates: Partial<StoreState['settings']>) => void;

  storyBible: StoryBible | null;
  setStoryBible: (bible: StoryBible) => void;
  updateBibleSection: <K extends keyof StoryBible>(section: K, data: StoryBible[K]) => void;

  chapters: Chapter[];
  setChapters: (chapters: Chapter[]) => void;
  activeChapterId: string | null;
  setActiveChapter: (id: string | null) => void;

  chatHistory: ChatMessage[];
  addChatMessage: (msg: ChatMessage) => void;
  clearChat: () => void;
  isBrainstorming: boolean;
  setBrainstorming: (val: boolean) => void;

  showAudit: boolean;
  setShowAudit: (val: boolean) => void;
}

export const useStore = create<StoreState>((set) => ({
  isSidebarOpen: true,
  setSidebarOpen: (open) => set({ isSidebarOpen: open }),

  activePanel: 'bible',
  setActivePanel: (panel) => set({ activePanel: panel }),

  activeBibleSection: 'synopsis',
  setActiveBibleSection: (section) => set({ activeBibleSection: section }),

  projects: [],
  activeProjectId: null,
  setProjects: (projects) => set({ projects }),
  setActiveProject: (id) => set({ activeProjectId: id }),

  settings: {
    activeProvider: 'gemini',
    activeModel: 'gemini-2.5-flash',
    apiKeys: {
      gemini: '',
      openai: '',
      anthropic: ''
    },
    localModels: []
  },
  updateSettings: (updates) => set((state) => ({ settings: { ...state.settings, ...updates } })),

  storyBible: null,
  setStoryBible: (bible) => set({ storyBible: bible }),
  updateBibleSection: (section, data) => set((state) => {
    if (!state.storyBible) return state;
    return { storyBible: { ...state.storyBible, [section]: data } };
  }),

  chapters: [],
  setChapters: (chapters) => set({ chapters }),
  activeChapterId: null,
  setActiveChapter: (id) => set({ activeChapterId: id }),

  chatHistory: [],
  addChatMessage: (msg) => set((state) => ({ chatHistory: [...state.chatHistory, msg] })),
  clearChat: () => set({ chatHistory: [] }),
  isBrainstorming: false,
  setBrainstorming: (val) => set({ isBrainstorming: val }),

  showAudit: false,
  setShowAudit: (val) => set({ showAudit: val }),
}));
