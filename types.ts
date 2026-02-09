
export type QuestionType = 'MCQ' | 'FIXIT' | 'WORDFORGE' | 'BOSS';

export interface Question {
  id: string;
  type: QuestionType;
  topic: 'articles' | 'sva' | 'tenses' | 'modifiers' | 'connectors' | 'mixed';
  prompt: string;
  options?: string[];
  answer: string;
  ruleCard: string;
  hint: string;
}

export interface Level {
  id: number;
  name: string;
  description: string;
  relic: string;
  relicImage: string;
  requiredXP: number;
}

export interface UserStats {
  xp: number;
  level: number;
  relics: string[];
  streak: number;
  highScore: number;
  lastPlayed: string;
  mistakes: Record<string, number>;
}

export interface NPC {
  name: string;
  role: string;
  color: string;
  greet: string;
  success: string;
  fail: string;
}
