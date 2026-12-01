import { useEffect, useMemo, useState } from 'react';
import {
  ArrowRight,
  CheckCircle2,
  Clock,
  Flame,
  Info,
  LogOut,
  XCircle,
} from 'lucide-react';
import { ActiveQuizSession, QuizAnswer } from '../types/quiz';
import { getCategoryById } from '../data/categories';
import { getQuestionById } from '../data/questions';
import {
  calculateQuestionPoints,
  DIFFICULTY_CONFIG,
} from '../utils/scoring';
import { CategoryIcon } from '../components/CategoryIcon';

interface QuizPageProps {
  session: ActiveQuizSession;
  onUpdateSession: (updated: ActiveQuizSession) => void;
  onFinishQuiz: (completedSession: ActiveQuizSession) => void;
  onPauseAndExit: () => void;
}

const OPTION_LETTERS = ['A', 'B', 'C', 'D'] as const;

export function QuizPage({
  session,
  onUpdateSession,
  onFinishQuiz,
  onPauseAndExit,
}: QuizPageProps) {
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [questionElapsed, setQuestionElapsed] = useState(0);

  const currentQuestionId = session.questionIds[session.currentIndex];
  const question = useMemo(
    () => (currentQuestionId ? getQuestionById(currentQuestionId) : undefined),
    [currentQuestionId]
  );

  const existingAnswer = session.answers.find(
    (a) => a.questionId === currentQuestionId
  );

  const category = getCategoryById(session.categoryId);
  const diff = DIFFICULTY_CONFIG[session.difficulty];

  const currentScore = session.answers.reduce(
    (sum, ans) => sum + ans.pointsEarned,
    0
  );

  // Track time spent on current question
  useEffect(() => {
    if (existingAnswer) return;
    setQuestionElapsed(0);
    const interval = window.setInterval(() => {
      setQuestionElapsed((prev) => prev + 1);
    }, 1000);
    return () => window.clearInterval(interval);
  }, [currentQuestionId, existingAnswer]);

  useEffect(() => {
    setSelectedOption(existingAnswer ? existingAnswer.selectedIndex : null);
  }, [currentQuestionId, existingAnswer]);

  if (!question) {
    return (
      <div className="card empty-state">
        <h2>Questão não encontrada</h2>
        <p style={{ color: 'var(--text-secondary)' }}>
          Não foi possível carregar os dados desta questão.
        </p>
        <button className="btn btn-primary" onClick={onPauseAndExit}>
          Voltar às Categorias
        </button>
      </div>
    );
  }

  const isAnswered = Boolean(existingAnswer);
  const isLastQuestion = session.currentIndex >= session.questionIds.length - 1;
  const progressPercent = Math.round(
    ((session.currentIndex + (isAnswered ? 1 : 0)) /
      session.questionIds.length) *
      100
  );

  const handleConfirmAnswer = () => {
    if (selectedOption === null || isAnswered) return;

    const isCorrect = selectedOption === question.correctIndex;
    const nextStreak = isCorrect ? session.streak + 1 : 0;
    const nextMaxStreak = Math.max(session.maxStreak, nextStreak);
    const pointsEarned = calculateQuestionPoints(
      session.difficulty,
      isCorrect,
      nextStreak,
      questionElapsed
    );

    const answer: QuizAnswer = {
      questionId: question.id,
      selectedIndex: selectedOption,
      isCorrect,
      pointsEarned,
      timeSpentSeconds: Math.max(1, questionElapsed),
    };

    const updatedSession: ActiveQuizSession = {
      ...session,
      answers: [...session.answers, answer],
      streak: nextStreak,
      maxStreak: nextMaxStreak,
      lastUpdatedAt: new Date().toISOString(),
    };

    onUpdateSession(updatedSession);
  };

  const handleNext = () => {
    if (!isAnswered) return;
    if (isLastQuestion) {
      onFinishQuiz(session);
      return;
    }

    onUpdateSession({
      ...session,
      currentIndex: session.currentIndex + 1,
      lastUpdatedAt: new Date().toISOString(),
    });
  };

  return (
    <div className="quiz-wrapper">
      {/* Top Bar */}
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: 12,
          marginBottom: 18,
          flexWrap: 'wrap',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <div
            style={{
              width: 38,
              height: 38,
              borderRadius: 10,
              background: category?.gradient ?? 'var(--gradient-brand-soft)',
              display: 'grid',
              placeItems: 'center',
              color: category?.accentColor ?? 'var(--blue-400)',
            }}
          >
            <CategoryIcon name={category?.icon ?? 'BookOpen'} size={18} />
          </div>
          <div>
            <div style={{ fontWeight: 700, fontSize: '0.96rem' }}>
              {category?.name ?? 'Quiz'}
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginTop: 2 }}>
              <span className={`badge ${diff.badgeClass}`}>{diff.label}</span>
              <span style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>
                Progresso salvo automaticamente
              </span>
            </div>
          </div>
        </div>

        <button className="btn btn-secondary" onClick={onPauseAndExit}>
          <LogOut size={15} />
          Salvar e Sair
        </button>
      </div>

      {/* Progress & Live Metrics */}
      <div className="card" style={{ padding: '16px 20px', marginBottom: 20 }}>
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            gap: 12,
            marginBottom: 10,
            flexWrap: 'wrap',
            fontSize: '0.86rem',
          }}
        >
          <span style={{ fontWeight: 600 }}>
            Questão {session.currentIndex + 1} de {session.questionIds.length}
          </span>
          <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
            <span
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: 5,
                color: 'var(--text-secondary)',
              }}
            >
              <Clock size={14} />
              {questionElapsed}s
            </span>
            {session.streak > 1 && (
              <span
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: 4,
                  color: '#fbbf24',
                  fontWeight: 600,
                }}
              >
                <Flame size={14} />
                {session.streak}x sequência
              </span>
            )}
            <span style={{ fontWeight: 700, color: 'var(--blue-400)' }}>
              {currentScore} pts
            </span>
          </div>
        </div>
        <div className="progress-track">
          <div className="progress-fill" style={{ width: `${progressPercent}%` }} />
        </div>
      </div>

      {/* Question Card */}
      <div className="card" style={{ padding: 28 }}>
        <h2
          style={{
            fontSize: '1.22rem',
            fontWeight: 700,
            lineHeight: 1.45,
            marginBottom: 22,
          }}
        >
          {question.prompt}
        </h2>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
          {question.options.map((option, idx) => {
            let stateClass = '';
            if (isAnswered) {
              if (idx === question.correctIndex) {
                stateClass = 'correct';
              } else if (idx === existingAnswer?.selectedIndex) {
                stateClass = 'wrong';
              }
            } else if (selectedOption === idx) {
              stateClass = 'selected';
            }

            return (
              <button
                key={idx}
                className={`option-btn ${stateClass}`}
                disabled={isAnswered}
                onClick={() => setSelectedOption(idx)}
              >
                <span className="option-letter">{OPTION_LETTERS[idx]}</span>
                <span style={{ flex: 1 }}>{option}</span>
                {isAnswered && idx === question.correctIndex && (
                  <CheckCircle2 size={20} color="#34d399" />
                )}
                {isAnswered &&
                  idx === existingAnswer?.selectedIndex &&
                  idx !== question.correctIndex && (
                    <XCircle size={20} color="#fb7185" />
                  )}
              </button>
            );
          })}
        </div>

        {/* Feedback & Explanation */}
        {isAnswered && existingAnswer && (
          <div
            style={{
              marginTop: 22,
              padding: '16px 18px',
              borderRadius: 12,
              background: existingAnswer.isCorrect
                ? 'rgba(16, 185, 129, 0.1)'
                : 'rgba(244, 63, 94, 0.1)',
              border: existingAnswer.isCorrect
                ? '1px solid rgba(52, 211, 153, 0.3)'
                : '1px solid rgba(251, 113, 133, 0.3)',
            }}
          >
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                marginBottom: 6,
                fontWeight: 700,
                color: existingAnswer.isCorrect ? '#34d399' : '#fda4af',
              }}
            >
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
                <Info size={16} />
                {existingAnswer.isCorrect
                  ? 'Resposta correta!'
                  : 'Resposta incorreta'}
              </span>
              {existingAnswer.isCorrect && (
                <span>+{existingAnswer.pointsEarned} pts</span>
              )}
            </div>
            <p style={{ fontSize: '0.9rem', color: 'var(--text-primary)', lineHeight: 1.55 }}>
              {question.explanation}
            </p>
          </div>
        )}

        {/* Action Footer */}
        <div
          style={{
            marginTop: 24,
            display: 'flex',
            justifyContent: 'flex-end',
          }}
        >
          {!isAnswered ? (
            <button
              className="btn btn-primary"
              disabled={selectedOption === null}
              onClick={handleConfirmAnswer}
            >
              Confirmar Resposta
            </button>
          ) : (
            <button className="btn btn-primary" onClick={handleNext}>
              {isLastQuestion ? 'Finalizar e Ver Resultados' : 'Próxima Questão'}
              <ArrowRight size={16} />
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
