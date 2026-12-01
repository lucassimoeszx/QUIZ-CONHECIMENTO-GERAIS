import { useMemo, useState } from 'react';
import { Crown, Medal, Trophy } from 'lucide-react';
import { QuizAttempt } from '../types/quiz';
import { buildRanking } from '../utils/storage';

interface RankingPageProps {
  attempts: QuizAttempt[];
  playerName: string;
}

type SortKey = 'totalScore' | 'bestScore' | 'averageAccuracy';

export function RankingPage({ attempts, playerName }: RankingPageProps) {
  const [sortBy, setSortBy] = useState<SortKey>('totalScore');

  const ranking = useMemo(() => {
    const entries = buildRanking(attempts, playerName);
    return [...entries].sort((a, b) => b[sortBy] - a[sortBy]);
  }, [attempts, playerName, sortBy]);

  const topThree = ranking.slice(0, 3);
  const userPosition = ranking.findIndex((e) => e.isCurrentUser) + 1;

  const getRankBadgeColor = (pos: number) => {
    if (pos === 1) return '#fbbf24';
    if (pos === 2) return '#cbd5e1';
    if (pos === 3) return '#d97706';
    return 'var(--text-muted)';
  };

  return (
    <div>
      <div className="page-header">
        <div>
          <h1 className="page-title">Ranking de Pontuação</h1>
          <p className="page-subtitle">
            Compare sua pontuação acumulada e taxa de acertos com outros estudantes.
          </p>
        </div>

        <div className="pill-group">
          <button
            className={`pill-btn ${sortBy === 'totalScore' ? 'active' : ''}`}
            onClick={() => setSortBy('totalScore')}
          >
            Pontuação Total
          </button>
          <button
            className={`pill-btn ${sortBy === 'bestScore' ? 'active' : ''}`}
            onClick={() => setSortBy('bestScore')}
          >
            Melhor Quiz
          </button>
          <button
            className={`pill-btn ${sortBy === 'averageAccuracy' ? 'active' : ''}`}
            onClick={() => setSortBy('averageAccuracy')}
          >
            Aproveitamento
          </button>
        </div>
      </div>

      {/* Top 3 Podium */}
      <div className="categories-grid" style={{ marginBottom: 24 }}>
        {topThree.map((entry, idx) => {
          const position = idx + 1;
          const medalColor = getRankBadgeColor(position);
          return (
            <div
              key={entry.id}
              className="card"
              style={{
                borderColor: entry.isCurrentUser
                  ? 'var(--border-accent)'
                  : position === 1
                  ? 'rgba(251, 191, 36, 0.35)'
                  : 'var(--border-subtle)',
                background: entry.isCurrentUser
                  ? 'linear-gradient(135deg, rgba(59, 130, 246, 0.16), rgba(139, 92, 246, 0.18))'
                  : undefined,
              }}
            >
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  marginBottom: 14,
                }}
              >
                <span
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: 6,
                    fontWeight: 800,
                    fontSize: '1rem',
                    color: medalColor,
                  }}
                >
                  {position === 1 ? <Crown size={18} /> : <Medal size={18} />}
                  #{position} Lugar
                </span>
                {entry.isCurrentUser && (
                  <span className="badge badge-medium">Você</span>
                )}
              </div>

              <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginBottom: 4 }}>
                {entry.playerName}
              </h3>
              <p
                style={{
                  fontSize: '0.82rem',
                  color: 'var(--text-secondary)',
                  marginBottom: 14,
                }}
              >
                Foco: {entry.favoriteCategory}
              </p>

              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  paddingTop: 12,
                  borderTop: '1px solid var(--border-subtle)',
                  fontSize: '0.85rem',
                }}
              >
                <div>
                  <div style={{ color: 'var(--text-muted)', fontSize: '0.75rem' }}>
                    Total
                  </div>
                  <div style={{ fontWeight: 800, color: 'var(--blue-400)' }}>
                    {entry.totalScore.toLocaleString('pt-BR')} pts
                  </div>
                </div>
                <div>
                  <div style={{ color: 'var(--text-muted)', fontSize: '0.75rem' }}>
                    Aproveitamento
                  </div>
                  <div style={{ fontWeight: 700 }}>{entry.averageAccuracy}%</div>
                </div>
                <div>
                  <div style={{ color: 'var(--text-muted)', fontSize: '0.75rem' }}>
                    Quizzes
                  </div>
                  <div style={{ fontWeight: 700 }}>{entry.quizzesCompleted}</div>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Full Leaderboard Table */}
      <div className="card">
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            marginBottom: 16,
            flexWrap: 'wrap',
            gap: 10,
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <Trophy size={18} color="#fbbf24" />
            <h2 style={{ fontSize: '1.08rem', fontWeight: 700 }}>
              Classificação Geral
            </h2>
          </div>
          <span className="badge badge-neutral">
            Sua posição atual: #{userPosition}
          </span>
        </div>

        <div className="table-wrap">
          <table className="data-table">
            <thead>
              <tr>
                <th>Posição</th>
                <th>Estudante</th>
                <th>Disciplina Principal</th>
                <th>Quizzes</th>
                <th>Melhor Quiz</th>
                <th>Taxa de Acertos</th>
                <th>Pontuação Total</th>
              </tr>
            </thead>
            <tbody>
              {ranking.map((entry, idx) => {
                const pos = idx + 1;
                return (
                  <tr
                    key={entry.id}
                    className={entry.isCurrentUser ? 'row-highlight' : ''}
                  >
                    <td style={{ fontWeight: 800, color: getRankBadgeColor(pos) }}>
                      #{pos}
                    </td>
                    <td style={{ fontWeight: 600 }}>
                      {entry.playerName}{' '}
                      {entry.isCurrentUser && (
                        <span
                          className="badge badge-medium"
                          style={{ marginLeft: 6 }}
                        >
                          Você
                        </span>
                      )}
                    </td>
                    <td style={{ color: 'var(--text-secondary)' }}>
                      {entry.favoriteCategory}
                    </td>
                    <td>{entry.quizzesCompleted}</td>
                    <td>{entry.bestScore} pts</td>
                    <td style={{ fontWeight: 600 }}>{entry.averageAccuracy}%</td>
                    <td style={{ fontWeight: 800, color: 'var(--blue-400)' }}>
                      {entry.totalScore.toLocaleString('pt-BR')} pts
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
