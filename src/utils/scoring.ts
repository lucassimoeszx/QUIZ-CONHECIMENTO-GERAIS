import { Difficulty, QuizAttempt, DashboardStats } from '../types/quiz';

export const DIFFICULTY_CONFIG: Record<
  Difficulty,
  {
    label: string;
    basePoints: number;
    streakBonus: number;
    description: string;
    badgeClass: string;
    color: string;
  }
> = {
  facil: {
    label: 'Fácil',
    basePoints: 100,
    streakBonus: 15,
    description: 'Conceitos fundamentais e revisão rápida.',
    badgeClass: 'badge-easy',
    color: '#34d399',
  },
  medio: {
    label: 'Médio',
    basePoints: 150,
    streakBonus: 25,
    description: 'Aplicação prática e análise de cenários.',
    badgeClass: 'badge-medium',
    color: '#60a5fa',
  },
  dificil: {
    label: 'Difícil',
    basePoints: 220,
    streakBonus: 40,
    description: 'Desafios avançados e domínio aprofundado.',
    badgeClass: 'badge-hard',
    color: '#a78bfa',
  },
};

export function calculateQuestionPoints(
  difficulty: Difficulty,
  isCorrect: boolean,
  currentStreak: number,
  timeSpentSeconds: number
): number {
  if (!isCorrect) return 0;
  const config = DIFFICULTY_CONFIG[difficulty];
  const streakBonus = currentStreak > 1 ? Math.min(currentStreak - 1, 5) * config.streakBonus : 0;
  const speedBonus = timeSpentSeconds <= 10 ? 25 : timeSpentSeconds <= 20 ? 10 : 0;
  return config.basePoints + streakBonus + speedBonus;
}

export function calculateAccuracy(correct: number, total: number): number {
  if (total <= 0) return 0;
  return Math.round((correct / total) * 100);
}

export function getPerformanceTier(accuracy: number): {
  title: string;
  subtitle: string;
  color: string;
} {
  if (accuracy >= 90) {
    return {
      title: 'Desempenho Excepcional!',
      subtitle: 'Você demonstrou domínio absoluto do conteúdo.',
      color: '#34d399',
    };
  }
  if (accuracy >= 70) {
    return {
      title: 'Ótimo Resultado!',
      subtitle: 'Excelente consistência e compreensão dos temas.',
      color: '#60a5fa',
    };
  }
  if (accuracy >= 50) {
    return {
      title: 'Bom Progresso!',
      subtitle: 'Continue praticando para consolidar os pontos-chave.',
      color: '#a78bfa',
    };
  }
  return {
    title: 'Hora de Revisar!',
    subtitle: 'Use as explicações abaixo para fortalecer sua base.',
    color: '#f59e0b',
  };
}

export function computeDashboardStats(attempts: QuizAttempt[]): DashboardStats {
  if (attempts.length === 0) {
    return {
      totalQuizzes: 0,
      averageScore: 0,
      accuracyRate: 0,
      totalPoints: 0,
      bestScore: 0,
      totalCorrect: 0,
      totalQuestions: 0,
      currentStreakDays: 0,
    };
  }

  const totalQuizzes = attempts.length;
  const totalPoints = attempts.reduce((acc, a) => acc + a.score, 0);
  const averageScore = Math.round(totalPoints / totalQuizzes);
  const bestScore = Math.max(...attempts.map((a) => a.score));
  const totalCorrect = attempts.reduce((acc, a) => acc + a.correctCount, 0);
  const totalQuestions = attempts.reduce((acc, a) => acc + a.totalQuestions, 0);
  const accuracyRate = calculateAccuracy(totalCorrect, totalQuestions);

  // Calculate consecutive active study days
  const uniqueDays = Array.from(
    new Set(
      attempts.map((a) => {
        const d = new Date(a.completedAt);
        return `${d.getFullYear()}-${d.getMonth()}-${d.getDate()}`;
      })
    )
  );

  return {
    totalQuizzes,
    averageScore,
    accuracyRate,
    totalPoints,
    bestScore,
    totalCorrect,
    totalQuestions,
    currentStreakDays: uniqueDays.length,
  };
}

export function formatDuration(seconds: number): string {
  const safe = Math.max(0, Math.round(seconds));
  const mins = Math.floor(safe / 60);
  const secs = safe % 60;
  if (mins === 0) return `${secs}s`;
  return `${mins}m ${secs.toString().padStart(2, '0')}s`;
}
