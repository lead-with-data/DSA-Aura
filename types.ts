
export interface User {
  username: string;
  id: string;
  role?: 'admin' | 'user';
}

export interface Problem {
  id: string;
  name: string;
  difficulty: 'Easy' | 'Medium' | 'Hard';
  link?: string;
  description?: string;
  solution?: string;
}

export interface MCQ {
  id: string;
  question: string;
  options: string[];
  correctAnswerIndex: number;
  explanation: string;
}

export interface AnkiCard {
  question: string;
  answer: string;
}

export interface Day {
  day: number;
  topic: string;
  category: string;
  problems: Problem[];
  cpTranslation: string;
  cpNote?: string;
  phase: string;
  goal: string;
  objective?: string; // High-level objective for HUD
  theoryLink?: string;
  templateSnippet?: string;
  logicalOverview?: string[];
  strategicObjectives?: string[];
  commonPitfalls?: string[];
  interviewTips?: string[];
  ankiQuestions?: AnkiCard[]; // Flashcards for spaced repetition
  mcqs?: MCQ[]; // Interview-grade multiple choice questions
}

export interface Progress {
  startDate: string | null;
  completedDays: number[];
  completedProblems: string[]; // Problem IDs
  checklist: string[];
  totalCodedMinutes: number;
  totalOvertimeMinutes: number;
  totalSkips: number;
  currentStreak: number;
  lastActivityDate: string | null;
  mcqScores: Record<string, number>; // questionId -> score (0 or 1)
}

export enum TimerStage {
  THEORY = 'Theory Acquisition',
  TEMPLATE = 'Template Reconstruction',
  EXECUTION = 'Implementation (Problems)',
  ANKI = 'Retention Review',
  ASSESSMENT = 'Knowledge Assessment'
}

export interface RitualStage {
  stage: TimerStage;
  duration: number; // in minutes
  description: string;
}
