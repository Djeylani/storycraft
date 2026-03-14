/**
 * STORYCRAFT TYPES
 * Dictated by the "Three-Layered Causal Architecture" and Author Inquiry
 */

export interface SourceCitation {
  chapter: number;
  excerpt: string;
}

export interface CharacterItem {
  id: string; // Unique, must be consolidated (e.g., 'dragoness-mother')
  primary_name: string;
  aliases: string[]; // e.g., Kaelen, White Ghost, Ghost
  role: 'MAIN' | 'SUPPORTING' | 'EXTRA';
  public_traits: Array<{ trait: string; citation: SourceCitation }>;
  hidden_arc: Array<{ arc: string; citation: SourceCitation }>;
}

export interface CreatureItem {
  id: string;
  name: string;
  species_traits: Array<{ trait: string; citation: SourceCitation }>;
}

export interface RuleItem {
  id: string;
  cannot_happen: Array<{ rule: string; citation: SourceCitation }>;
  always_consequences: Array<{ consequence: string; citation: SourceCitation }>;
}

export interface TimelineEventItem {
  id: string;
  name: string;
  description: string;
  citation: SourceCitation;
}

export interface StoryBible {
  id: string;
  project_id: string;
  synopsis: string;
  worldbuilding: {
    era: string;
    technology_limits: string;
    social_norms: string;
    power_systems: string;
    geography: string;
    citations: Record<string, SourceCitation[]>;
  };
  characters: CharacterItem[];
  creatures: CreatureItem[];
  timeline: TimelineEventItem[];
  rules: RuleItem;
  secrets: Array<{ id: string; description: string; citation: SourceCitation }>;
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'agent';
  text: string;
  timestamp: string;
}

export interface Chapter {
  id: string;
  project_id: string;
  number: number;
  title: string;
  content: string; // The Prose
  word_count?: number;
}
