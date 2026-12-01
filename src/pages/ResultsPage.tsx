import {
  CheckCircle2,
  Clock,
  Flame,
  RotateCcw,
  Trophy,
  XCircle,
} from 'lucide-react';
import { Difficulty, PageRoute, QuizAttempt } from '../types/quiz';
import { getCategoryById } from '../data/categories';
import { getQuestionById } from '../data/questions';
import {
  DIFFICULTY_CONFIG,
  formatDuration,
  getPerformanceTier,
} from '../utils/scoring';
import { AccuracyDonut } from '../components/Charts';

interface ResultsPageProps {
  attempt: QuizAttempt | null;
  onRetry: (categoryId: string, difficulty: Difficulty) => void;
  onNavigate: (page: PageRoute) => void;
}

export function ResultsPage({ attempt, onRetry, onNavigate }: ResultsPageProps) {
  if (!attempt) {
    return (
      <div className="card empty-state">
        <h2>Nenhum resultado selecionado</h2>
        <p style={{ color: 'var(--text-secondary)' }}>
          Conclua um questionário ou selecione uma tentativa no histórico.
        </p>
        <button className="btn btn-primary" onClick={() => onNavigate('categories')}>
          Escolher Categoria
        </button>
      </div>
    );
  }

  const category = getCategoryById(attempt.categoryId);
  const diff = DIFFICULTY_CONFIG[attempt.difficulty];
  const tier = getPerformanceTier(attempt.accuracy);

  return (
    <div className="quiz-wrapper">
      <div className="page-header" style={{ marginBottom: 20 }}>
        <div>
          <span className={`badge ${diff.badgeClass}`} style={{ marginBottom: 8 }}>
            {category?.name ?? attempt.categoryId} • {diff.label}
          </span>
          <h1 className="page-title">Resultado do Questionário</h1>
        </div>
        <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
          <button
            className="btn btn-secondary"
            onClick={() => onNavigate('ranking')}
          >
            <Trophy size={16} />
            Ver Ranking
          </button>
          <button
            className="btn btn-primary"
            onClick={() => onRetry(attempt.categoryId, attempt.difficulty)}
          >
            <RotateCcw size={16} />
            Refazer Quiz
          </button>
        </div>
      </div>

      {/* Summary Hero Card */}
      <div
        className="card"
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: 28,
          flexWrap: 'wrap',
          marginBottom: 24,
          background:
            'linear-gradient(135deg, rgba(17, 24, 45, 0.92), rgba(30, 27, 75, 0.72))',
          borderColor: 'var(--border-accent)',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 24, flexWrap: 'wrap' }}>
          <AccuracyDonut percentage={attempt.accuracy} color={tier.color} />
          <div>
            <h2 style={{ fontSize: '1.35rem', fontWeight: 800, color: tier.color }}>
              {tier.title}
            </h2>
            <p
              style={{
                color: 'var(--text-secondary)',
                fontSize: '0.92rem',
                marginTop: 4,
                maxWidth: 360,
              }}
            >
              {tier.subtitle}
            </p>
            <div
              style={{
                marginTop: 14,
                fontFamily: 'Plus Jakarta Sans, sans-serif',
                fontSize: '1.5rem',
                fontWeight: 800,
              }}
            >
              {attempt.score} pontos
            </div>
          </div>
        </div>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(2, minmax(115px, 1fr))',
            gap: 12,
          }}
        >
          <div
            style={{
              padding: '12px 14px',
              borderRadius: 12,
              background: 'rgba(16, 185, 129, 0.12)',
              border: '1px solid rgba(52, 211, 153, 0.25)',
            }}
          >
            <div style={{ fontSize: '0.76rem', color: '#34d399', fontWeight: 600 }}>
              Acertos
            </div>
            <div style={{ fontSize: '1.35rem', fontWeight: 800, marginTop: 2 }}>
              {attempt.correctCount}
            </div>
          </div>

          <div
            style={{
              padding: '12px 14px',
              borderRadius: 12,
              background: 'rgba(244, 63, 94, 0.12)',
              border: '1px solid rgba(251, 113, 133, 0.25)',
            }}
          >
            <div style={{ fontSize: '0.76rem', color: '#fda4af', fontWeight: 600 }}>
              Erros
            </div>
            <div style={{ fontSize: '1.35rem', fontWeight: 800, marginTop: 2 }}>
              {attempt.wrongCount}
            </div>
          </div>

          <div
            style={{
              padding: '12px 14px',
              borderRadius: 12,
              background: 'rgba(15, 23, 42, 0.6)',
              border: '1px solid var(--border-subtle)',
            }}
          >
            <div
              style={{
                fontSize: '0.76rem',
                color: 'var(--text-muted)',
                display: 'flex',
                alignItems: 'center',
                gap: 4,
              }}
            >
              <Flame size={12} color="#fbbf24" />
              Maior Sequência
            </div>
            <div style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 2 }}>
              {attempt.maxStreak}x
            </div>
          </div>

          <div
            style={{
              padding: '12px 14px',
              borderRadius: 12,
              background: 'rgba(15, 23, 42, 0.6)',
              border: '1px solid var(--border-subtle)',
            }}
          >
            <div
              style={{
                fontSize: '0.76rem',
                color: 'var(--text-muted)',
                display: 'flex',
                alignItems: 'center',
                gap: 4,
              }}
            >
              <Clock size={12} color="#60a5fa" />
              Duração
            </div>
            <div style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 2 }}>
              {formatDuration(attempt.durationSeconds)}
            </div>
          </div>
        </div>
      </div>

      {/* Question-by-question Review */}
      <div className="card">
        <h3 style={{ fontSize: '1.08rem', fontWeight: 700, marginBottom: 16 }}>
          Revisão Detalhada das Questões
        </h3>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
          {attempt.answers.map((ans, index) => {
            const q = getQuestionById(ans.questionId);
            if (!q) return null;
            return (
              <div
                key={ans.questionId}
                style={{
                  padding: 16,
                  borderRadius: 12,
                  background: 'rgba(15, 23, 42, 0.6)',
                  border: ans.isCorrect
                    ? '1px solid rgba(52, 211, 153, 0.24)'
                    : '1px solid rgba(251, 113, 133, 0.24)',
                }}
              >
                <div
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    gap: 12,
                    marginBottom: 8,
                  }}
                >
                  <span
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: 6,
                      fontWeight: 700,
                      fontSize: '0.84rem',
                      color: ans.isCorrect ? '#34d399' : '#fda4af',
                    }}
                  >
                    {ans.isCorrect ? (
                      <CheckCircle2 size={16} />
                    ) : (
                      <XCircle size={16} />
                    )}
                    Questão {index + 1} •{' '}
                    {ans.isCorrect ? `+${ans.pointsEarned} pts` : '0 pts'}
                  </span>
                  <span style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>
                    {ans.timeSpentSeconds}s
                  </span>
                </div>

                <p style={{ fontWeight: 600, fontSize: '0.95rem', marginBottom: 10 }}>
                  {q.prompt}
                </p>

                <div style={{ fontSize: '0.86rem', color: 'var(--text-secondary)' }}>
                  <div>
                    Sua resposta:{' '}
                    <strong
                      style={{ color: ans.isCorrect ? '#34d399' : '#fda4af' }}
                    >
                      {q.options[ans.selectedIndex]}
                    </strong>
                  </div>
                  {!ans.isCorrect && (
                    <div style={{ marginTop: 4 }}>
                      Resposta correta:{' '}
                      <strong style={{ color: '#34d399' }}>
                        {q.options[q.correctIndex]}
                      </strong>
                    </div>
                  )}
                  <p
                    style={{
                      marginTop: 8,
                      paddingTop: 8,
                      borderTop: '1px solid var(--border-subtle)',
                      color: 'var(--text-secondary)',
                    }}
                  >
                    {q.explanation}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
