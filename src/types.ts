export interface SaberItem {
  id: string;
  word: string;
  meaning: string;
  context: string;
  category: 'toponimia' | 'antroponimia' | 'mitos' | 'vocablos' | 'circulo';
  morfema?: string;
  exercisePrompt: string; // The "Caminando la Palabra" task prompt
  details: string; // Background and extended cultural information
  soundTag?: string; // Text version of the sound or pronunciation
}

export interface ChatMessage {
  id: string;
  sender: 'user' | 'bot';
  text: string;
  timestamp: string;
  saberesTitle?: string;
  saberesContent?: string;
  caminandoText?: string;
  hasInput?: boolean;
  userResponse?: string;
  requirementAnswered?: boolean;
}

export interface FamilyTree {
  self: string;
  selfLastnames: string;
  father: string;
  mother: string;
  paternalGrandfather: string;
  paternalGrandmother: string;
  maternalGrandfather: string;
  maternalGrandmother: string;
}

export interface UserProgressState {
  completedIds: string[]; // List of vocabulary / challenge item IDs completed
  familyTree: FamilyTree;
  customNotes: Record<string, string>; // ID to reflection or answer written
}
