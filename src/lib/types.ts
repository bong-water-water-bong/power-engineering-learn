// Core types for Power Engineering learning platform

export type ClassLevel = '4th' | '3rd';

export interface ModuleInfo {
  id: string;        // e.g. "4a", "3b1"
  name: string;      // e.g. "Mathematics, Mechanics, Thermodynamics & Safety"
  classLevel: ClassLevel;
  chapters: ChapterMeta[];
}

export interface ChapterMeta {
  slug: string;      // e.g. "forces-and-friction"
  number: string;    // e.g. "3A1.04"
  title: string;
  moduleId: string;
  learningObjectives: string[];
  tags: string[];
  hasAnimations: boolean;
  hasQuiz: boolean;
  estimatedMinutes: number;
}

export interface QuizQuestion {
  id: string;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface UserProgress {
  completedChapters: Record<string, boolean>;  // chapter slug -> done
  quizScores: Record<string, number>;           // chapter slug -> score %
  lastVisited: string | null;                    // chapter slug
  streak: number;
  totalStudyMinutes: number;
}

export interface DiagramProps {
  step: number;
  totalSteps: number;
  onStepChange: (step: number) => void;
  className?: string;
}
