export type ModuleType = 'theory' | 'practice' | 'test' | 'game';

export interface LessonContent {
  id: string;
  title: string;
  subtitle: string;
  content: string;
  examples: string[];
  tips: string[];
  conceptPairs?: { term1: string; term2: string; comparison: string }[];
}

export interface QuizQuestion {
  id: string;
  text: string;
  options: string[];
  correctAnswer: number;
  explanation: string;
  level: 'easy' | 'medium' | 'hard';
}

export interface UserStats {
  xp: number;
  level: number;
  completedModules: string[];
  achievements: Achievement[];
}

export interface Achievement {
  id: string;
  title: string;
  description: string;
  unlocked: boolean;
  icon: string;
}

export interface BrainZone {
  id: string;
  name: string;
  description: string;
  path: string; // SVG path
}
