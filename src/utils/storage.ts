import { ActiveQuizSession, QuizAttempt, RankingEntry } from '../types/quiz';
import { getCategoryById } from '../data/categories';
import { calculateAccuracy } from './scoring';

const STORAGE_KEYS = {
  HISTORY: 'quiz_interativo_history_v1',
  ACTIVE_SESSION: 'quiz_interativo_active_session_v1',
  PLAYER_NAME: 'quiz_interativo_player_name_v1',
} as const;

const SEED_RANKING: RankingEntry[] = [
  {
    id: 'seed-1',
    playerName: 'Mariana Silva',
    isCurrentUser: false,
    totalScore: 4820,
    bestScore: 1080,
    quizzesCompleted: 7,
    averageAccuracy: 91,
    favoriteCategory: 'Algoritmos & Estruturas',
  },
  {
    id: 'seed-2',
    playerName: 'Rafael Mendes',
    isCurrentUser: false,
    totalScore: 3940,
    bestScore: 960,
    quizzesCompleted: 6,
    averageAccuracy: 86,
    favoriteCategory: 'Desenvolvimento Web & React',
  },
  {
    id: 'seed-3',
    playerName: 'Camila Costa',
    isCurrentUser: false,
    totalScore: 3150,
    bestScore: 840,
    quizzesCompleted: 5,
    averageAccuracy: 82,
    favoriteCategory: 'Banco de Dados & SQL',
  },
  {
    id: 'seed-4',
    playerName: 'Lucas Andrade',
    isCurrentUser: false,
    totalScore: 2280,
    bestScore: 760,
    quizzesCompleted: 4,
    averageAccuracy: 78,
    favoriteCategory: 'Matemática & Lógica',
  },
  {
    id: 'seed-5',
    playerName: 'Beatriz Rocha',
    isCurrentUser: false,
    totalScore: 1490,
    bestScore: 620,
    quizzesCompleted: 3,
    averageAccuracy: 74,
    favoriteCategory: 'Ciências & Física',
  },
];

function safeReadJson<T>(key: string, fallback: T): T {
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch (error) {
    console.error(`Erro ao ler "${key}" do LocalStorage:`, error);
    return fallback;
  }
}

function safeWriteJson<T>(key: string, value: T): boolean {
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
    return true;
  } catch (error) {
    console.error(`Erro ao salvar "${key}" no LocalStorage:`, error);
    return false;
  }
}

export function loadPlayerName(): string {
  try {
    const stored = window.localStorage.getItem(STORAGE_KEYS.PLAYER_NAME);
    return stored && stored.trim().length > 0 ? stored : 'Você (Estudante)';
  } catch {
    return 'Você (Estudante)';
  }
}

export function savePlayerName(name: string): boolean {
  try {
    const clean = name.trim() || 'Você (Estudante)';
    window.localStorage.setItem(STORAGE_KEYS.PLAYER_NAME, clean);
    return true;
  } catch {
    return false;
  }
}

export function loadQuizHistory(): QuizAttempt[] {
  const data = safeReadJson<QuizAttempt[]>(STORAGE_KEYS.HISTORY, []);
  if (!Array.isArray(data)) return [];
  return data.filter(
    (item) =>
      item &&
      typeof item.id === 'string' &&
      typeof item.score === 'number' &&
      typeof item.categoryId === 'string'
  );
}

export function saveQuizAttempt(attempt: QuizAttempt): QuizAttempt[] {
  const current = loadQuizHistory();
  const updated = [attempt, ...current];
  safeWriteJson(STORAGE_KEYS.HISTORY, updated);
  return updated;
}

export function clearQuizHistory(): boolean {
  try {
    window.localStorage.removeItem(STORAGE_KEYS.HISTORY);
    return true;
  } catch {
    return false;
  }
}

export function loadActiveSession(): ActiveQuizSession | null {
  const session = safeReadJson<ActiveQuizSession | null>(STORAGE_KEYS.ACTIVE_SESSION, null);
  if (
    !session ||
    typeof session.id !== 'string' ||
    !Array.isArray(session.questionIds) ||
    session.questionIds.length === 0
  ) {
    return null;
  }
  return session;
}

export function saveActiveSession(session: ActiveQuizSession): boolean {
  return safeWriteJson(STORAGE_KEYS.ACTIVE_SESSION, session);
}

export function clearActiveSession(): boolean {
  try {
    window.localStorage.removeItem(STORAGE_KEYS.ACTIVE_SESSION);
    return true;
  } catch {
    return false;
  }
}

export function buildRanking(attempts: QuizAttempt[], playerName: string): RankingEntry[] {
  const totalScore = attempts.reduce((sum, a) => sum + a.score, 0);
  const bestScore = attempts.length > 0 ? Math.max(...attempts.map((a) => a.score)) : 0;
  const totalCorrect = attempts.reduce((sum, a) => sum + a.correctCount, 0);
  const totalQuestions = attempts.reduce((sum, a) => sum + a.totalQuestions, 0);
  const averageAccuracy = calculateAccuracy(totalCorrect, totalQuestions);

  // Determine most played category
  let favoriteCategory = 'Nenhuma ainda';
  if (attempts.length > 0) {
    const counts: Record<string, number> = {};
    for (const attempt of attempts) {
      counts[attempt.categoryId] = (counts[attempt.categoryId] || 0) + 1;
    }
    const topCategoryId = Object.entries(counts).sort((a, b) => b[1] - a[1])[0]?.[0];
    favoriteCategory = getCategoryById(topCategoryId)?.name ?? 'Geral';
  }

  const userEntry: RankingEntry = {
    id: 'current-user',
    playerName,
    isCurrentUser: true,
    totalScore,
    bestScore,
    quizzesCompleted: attempts.length,
    averageAccuracy,
    favoriteCategory,
  };

  return [...SEED_RANKING, userEntry].sort((a, b) => {
    if (b.totalScore !== a.totalScore) return b.totalScore - a.totalScore;
    return b.averageAccuracy - a.averageAccuracy;
  });
}
