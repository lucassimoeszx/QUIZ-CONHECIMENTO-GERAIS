import { useState } from 'react';
import { Eye, History, Trash2 } from 'lucide-react';
import { Difficulty, PageRoute, QuizAttempt } from '../types/quiz';
import { CATEGORIES, getCategoryById } from '../data/categories';
import { DIFFICULTY_CONFIG, formatDuration } from '../utils/scoring';

interface HistoryPageProps {
  attempts: QuizAttempt[];
  onInspectAttempt: (attempt: QuizAttempt) => void;
  onClearHistory: () => void;
  onNavigate: (page: PageRoute) => void;
}

export function HistoryPage({
  attempts,
  onInspectAttempt,
  onClearHistory,
  onNavigate,
}: HistoryPageProps) {
  const [categoryFilter, setCategoryFilter] = useState<string>('all');
  const [difficultyFilter, setDifficultyFilter] = useState<Difficulty | 'all'>(
    'all'
  );
  const [confirmClear, setConfirmClear] = useState(false);

  const filtered = attempts.filter((a) => {
    const matchCat =
      categoryFilter === 'all' || a.categoryId === categoryFilter;
    const matchDiff =
      difficultyFilter === 'all' || a.difficulty === difficultyFilter;
    return matchCat && matchDiff;
  });

  const formatDate = (iso: string) => {
    try {
      return new Intl.DateTimeFormat('pt-BR', {
        day: '2-digit',
        month: '2-digit',
        year: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
      }).format(new Date(iso));
    } catch {
      return iso;
    }
  };

  return (
    <div>
      <div className="page-header">
        <div>
          <h1 className="page-title">Histórico de Questionários</h1>
          <p className="page-subtitle">
            Consulte todas as tentativas concluídas e revise suas respostas.
          </p>
        </div>

        {attempts.length > 0 && (
          <div style={{ display: 'flex', gap: 8 }}>
            {confirmClear ? (
              <>
                <button
                  className="btn btn-secondary"
                  onClick={() => setConfirmClear(false)}
                >
                  Cancelar
                </button>
                <button
                  className="btn btn-danger-ghost"
                  onClick={() => {
                    onClearHistory();
                    setConfirmClear(false);
                  }}
                >
                  Confirmar Limpeza
                </button>
              </>
            ) : (
              <button
                className="btn btn-danger-ghost"
                onClick={() => setConfirmClear(true)}
              >
                <Trash2 size={15} />
                Limpar Histórico
              </button>
            )}
          </div>
        )}
      </div>

      {/* Filters */}
      {attempts.length > 0 && (
        <div
          className="card"
          style={{
            marginBottom: 20,
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            gap: 14,
            flexWrap: 'wrap',
            padding: '16px 20px',
          }}
        >
          <div className="pill-group">
            <button
              className={`pill-btn ${categoryFilter === 'all' ? 'active' : ''}`}
              onClick={() => setCategoryFilter('all')}
            >
              Todas Disciplinas
            </button>
            {CATEGORIES.map((cat) => (
              <button
                key={cat.id}
                className={`pill-btn ${categoryFilter === cat.id ? 'active' : ''}`}
                onClick={() => setCategoryFilter(cat.id)}
              >
                {cat.shortName}
              </button>
            ))}
          </div>

          <div className="pill-group">
            {(['all', 'facil', 'medio', 'dificil'] as const).map((lvl) => (
              <button
                key={lvl}
                className={`pill-btn ${difficultyFilter === lvl ? 'active' : ''}`}
                onClick={() => setDifficultyFilter(lvl)}
              >
                {lvl === 'all' ? 'Todos Níveis' : DIFFICULTY_CONFIG[lvl].label}
              </button>
            ))}
          </div>
        </div>
      )}

      <div className="card">
        {attempts.length === 0 ? (
          <div className="empty-state">
            <div
              style={{
                width: 52,
                height: 52,
                borderRadius: 14,
                background: 'var(--gradient-brand-soft)',
                color: 'var(--blue-400)',
                display: 'grid',
                placeItems: 'center',
              }}
            >
              <History size={24} />
            </div>
            <h3>Seu histórico está vazio</h3>
            <p style={{ color: 'var(--text-secondary)', maxWidth: 400 }}>
              Assim que você finalizar seu primeiro quiz, ele aparecerá aqui com
              todos os detalhes e opção de revisão.
            </p>
            <button
              className="btn btn-primary"
              onClick={() => onNavigate('categories')}
            >
              Fazer Primeiro Quiz
            </button>
          </div>
        ) : filtered.length === 0 ? (
          <div className="empty-state">
            <p style={{ color: 'var(--text-secondary)' }}>
              Nenhum questionário encontrado para os filtros selecionados.
            </p>
          </div>
        ) : (
          <div className="table-wrap">
            <table className="data-table">
              <thead>
                <tr>
                  <th>Data</th>
                  <th>Disciplina</th>
                  <th>Dificuldade</th>
                  <th>Acertos</th>
                  <th>Aproveitamento</th>
                  <th>Pontuação</th>
                  <th>Duração</th>
                  <th>Ação</th>
                </tr>
              </thead>
              <tbody>
                {filtered.map((attempt) => {
                  const cat = getCategoryById(attempt.categoryId);
                  const diff = DIFFICULTY_CONFIG[attempt.difficulty];
                  return (
                    <tr key={attempt.id}>
                      <td style={{ color: 'var(--text-secondary)', fontSize: '0.84rem' }}>
                        {formatDate(attempt.completedAt)}
                      </td>
                      <td style={{ fontWeight: 600 }}>
                        {cat?.name ?? attempt.categoryId}
                      </td>
                      <td>
                        <span className={`badge ${diff.badgeClass}`}>
                          {diff.label}
                        </span>
                      </td>
                      <td>
                        <span style={{ color: '#34d399', fontWeight: 600 }}>
                          {attempt.correctCount}
                        </span>
                        <span style={{ color: 'var(--text-muted)' }}>
                          /{attempt.totalQuestions}
                        </span>
                      </td>
                      <td style={{ fontWeight: 600 }}>{attempt.accuracy}%</td>
                      <td style={{ fontWeight: 700, color: 'var(--blue-400)' }}>
                        {attempt.score} pts
                      </td>
                      <td style={{ color: 'var(--text-secondary)' }}>
                        {formatDuration(attempt.durationSeconds)}
                      </td>
                      <td>
                        <button
                          className="btn btn-secondary"
                          style={{ padding: '6px 12px', fontSize: '0.8rem' }}
                          onClick={() => onInspectAttempt(attempt)}
                        >
                          <Eye size={14} />
                          Revisar
                        </button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
