import { useState } from 'react';
import { Play, Sparkles } from 'lucide-react';
import { Difficulty, QuizAttempt } from '../types/quiz';
import { CATEGORIES } from '../data/categories';
import {
  getQuestionCountByCategory,
  getQuestionsForQuiz,
} from '../data/questions';
import { DIFFICULTY_CONFIG } from '../utils/scoring';
import { CategoryIcon } from '../components/CategoryIcon';

interface CategoriesPageProps {
  attempts: QuizAttempt[];
  onStartQuiz: (categoryId: string, difficulty: Difficulty) => void;
}

const DIFFICULTIES: Difficulty[] = ['facil', 'medio', 'dificil'];

export function CategoriesPage({ attempts, onStartQuiz }: CategoriesPageProps) {
  const [selectedDifficulty, setSelectedDifficulty] = useState<Difficulty>('medio');
  const diffInfo = DIFFICULTY_CONFIG[selectedDifficulty];

  return (
    <div>
      <div className="page-header">
        <div>
          <h1 className="page-title">Categorias de Estudo</h1>
          <p className="page-subtitle">
            Selecione o nível de dificuldade e escolha uma disciplina para iniciar.
          </p>
        </div>
      </div>

      {/* Difficulty Selector Bar */}
      <div
        className="card"
        style={{
          marginBottom: 24,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: 16,
          flexWrap: 'wrap',
        }}
      >
        <div>
          <div
            style={{
              fontSize: '0.82rem',
              color: 'var(--text-muted)',
              textTransform: 'uppercase',
              letterSpacing: '0.05em',
              fontWeight: 600,
              marginBottom: 4,
            }}
          >
            Nível de Dificuldade
          </div>
          <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)' }}>
            <strong style={{ color: diffInfo.color }}>{diffInfo.label}:</strong>{' '}
            {diffInfo.description} ({diffInfo.basePoints} pts base/questão)
          </p>
        </div>

        <div className="pill-group" role="group" aria-label="Nível de dificuldade">
          {DIFFICULTIES.map((level) => {
            const cfg = DIFFICULTY_CONFIG[level];
            return (
              <button
                key={level}
                className={`pill-btn ${selectedDifficulty === level ? 'active' : ''}`}
                onClick={() => setSelectedDifficulty(level)}
              >
                {cfg.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Categories Grid */}
      <div className="categories-grid">
        {CATEGORIES.map((category) => {
          const totalInCategory = getQuestionCountByCategory(category.id);
          const questionsInLevel = getQuestionsForQuiz(
            category.id,
            selectedDifficulty
          ).length;
          const catAttempts = attempts.filter((a) => a.categoryId === category.id);
          const bestInCat =
            catAttempts.length > 0
              ? Math.max(...catAttempts.map((a) => a.accuracy))
              : null;

          return (
            <div
              key={category.id}
              className="card card-interactive"
              style={{
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                gap: 18,
              }}
            >
              <div>
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    marginBottom: 14,
                  }}
                >
                  <div
                    style={{
                      width: 48,
                      height: 48,
                      borderRadius: 14,
                      background: category.gradient,
                      border: `1px solid ${category.accentColor}44`,
                      display: 'grid',
                      placeItems: 'center',
                      color: category.accentColor,
                    }}
                  >
                    <CategoryIcon name={category.icon} size={23} />
                  </div>
                  <span className="badge badge-neutral">
                    {totalInCategory} questões
                  </span>
                </div>

                <h2 style={{ fontSize: '1.12rem', fontWeight: 700, marginBottom: 8 }}>
                  {category.name}
                </h2>
                <p
                  style={{
                    fontSize: '0.88rem',
                    color: 'var(--text-secondary)',
                    lineHeight: 1.55,
                    marginBottom: 14,
                  }}
                >
                  {category.description}
                </p>

                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
                  {category.tags.map((tag) => (
                    <span
                      key={tag}
                      style={{
                        fontSize: '0.74rem',
                        padding: '3px 9px',
                        borderRadius: 6,
                        background: 'rgba(148, 163, 184, 0.09)',
                        color: 'var(--text-secondary)',
                      }}
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              <div
                style={{
                  paddingTop: 14,
                  borderTop: '1px solid var(--border-subtle)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  gap: 12,
                }}
              >
                <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
                  {bestInCat !== null ? (
                    <span style={{ display: 'inline-flex', alignItems: 'center', gap: 4 }}>
                      <Sparkles size={13} color="#fbbf24" />
                      Melhor: <strong style={{ color: 'var(--text-primary)' }}>{bestInCat}%</strong>
                    </span>
                  ) : (
                    <span>{questionsInLevel} neste nível</span>
                  )}
                </div>

                <button
                  className="btn btn-primary"
                  style={{ padding: '9px 15px', fontSize: '0.86rem' }}
                  disabled={questionsInLevel === 0}
                  onClick={() => onStartQuiz(category.id, selectedDifficulty)}
                >
                  <Play size={15} />
                  Iniciar
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
