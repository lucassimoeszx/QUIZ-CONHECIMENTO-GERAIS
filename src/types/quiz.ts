export type Difficulty = 'facil' | 'medio' | 'dificil';

export type PageRoute =
  | 'dashboard'
  | 'categories'
  | 'quiz'
  | 'results'
  | 'history'
  | 'ranking';

export interface Category {
  id: string;
  name: string;
  shortName: string;
  description: string;
  icon: string;
  accentColor: string;
  gradient: string;
  tags: string[];
}

export interface Question {
  id: string;
  categoryId: string;
  difficulty: Difficulty;
  prompt: string;
  options: [string, string, string, string];
  correctIndex: number;
  explanation: string;
}

export interface QuizAnswer {
  questionId: string;
  selectedIndex: number;
  isCorrect: boolean;
  pointsEarned: number;
  timeSpentSeconds: number;
}

export interface ActiveQuizSession {
  id: string;
  categoryId: string;
  difficulty: Difficulty;
  questionIds: string[];
  currentIndex: number;
  answers: QuizAnswer[];
  streak: number;
  maxStreak: number;
  startedAt: string;
  lastUpdatedAt: string;
}

export interface QuizAttempt {
  id: string;
  playerName: string;
  categoryId: string;
  difficulty: Difficulty;
  totalQuestions: number;
  correctCount: number;
  wrongCount: number;
  accuracy: number;
  score: number;
  maxStreak: number;
  durationSeconds: number;
  completedAt: string;
  answers: QuizAnswer[];
  questionIds: string[];
}

export interface RankingEntry {
  id: string;
  playerName: string;
  isCurrentUser: boolean;
  totalScore: number;
  bestScore: number;
  quizzesCompleted: number;
  averageAccuracy: number;
  favoriteCategory: string;
}

export interface DashboardStats {
  totalQuizzes: number;
  averageScore: number;
  accuracyRate: number;
  totalPoints: number;
  bestScore: number;
  totalCorrect: number;
  totalQuestions: number;
  currentStreakDays: number;
}
