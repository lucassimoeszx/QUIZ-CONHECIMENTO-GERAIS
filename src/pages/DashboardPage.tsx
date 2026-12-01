import {
  ArrowRight,
  Award,
  CheckCircle2,
  Flame,
  PlayCircle,
  Target,
  TrendingUp,
} from 'lucide-react';
import { PageRoute, QuizAttempt } from '../types/quiz';
import { getCategoryById } from '../data/categories';
import {
  computeDashboardStats,
  DIFFICULTY_CONFIG,
  formatDuration,
} from '../utils/scoring';
import { StatCard } from '../components/StatCard';
import {
  CategoryAccuracyBars,
  PerformanceLineChart,
} from '../components/Charts';
import { CategoryIcon } from '../components/CategoryIcon';

interface DashboardPageProps {
  attempts: QuizAttempt[];
  playerName: string;
  onNavigate: (page: PageRoute) => void;
  onInspectAttempt: (attempt: QuizAttempt) => void;
}

export function DashboardPage({
  attempts,
  playerName,
  onNavigate,
  onInspectAttempt,
}: DashboardPageProps) {
  const stats = computeDashboardStats(attempts);
  const recentAttempts = attempts.slice(0, 4);

  return (
    <div>
      <div className="page-header">
        <div>
          <h1 className="page-title">Olá, {playerName}</h1>
          <p className="page-subtitle">
            Acompanhe seu desempenho, evolução por disciplina e metas de estudo.
          </p>
        </div>
        <button className="btn btn-primary" onClick={() => onNavigate('categories')}>
          <PlayCircle size={18} />
          Novo Quiz
        </button>
      </div>

      {/* KPI Cards */}
      <div className="stats-grid">
        <StatCard
          title="Quizzes Realizados"
          value={stats.totalQuizzes}
          hint={
            stats.totalQuizzes > 0
              ? `${stats.totalQuestions} questões respondidas`
              : 'Nenhum quiz concluído ainda'
          }
          icon={<CheckCircle2 size={20} />}
          accentColor="#3b82f6"
        />
        <StatCard
          title="Pontuação Média"
          value={`${stats.averageScore} pts`}
          hint={
            stats.bestScore > 0
              ? `Melhor marca: ${stats.bestScore} pts`
              : 'Complete um quiz para pontuar'
          }
          icon={<TrendingUp size={20} />}
          accentColor="#8b5cf6"
        />
        <StatCard
          title="Taxa de Acertos"
          value={`${stats.accuracyRate}%`}
          hint={
            stats.totalQuestions > 0
              ? `${stats.totalCorrect} acertos de ${stats.totalQuestions}`
              : 'Aguardando primeira tentativa'
          }
          icon={<Target size={20} />}
          accentColor="#34d399"
        />
        <StatCard
          title="Pontuação Acumulada"
          value={stats.totalPoints.toLocaleString('pt-BR')}
          hint={`${stats.currentStreakDays} dia(s) ativo(s) de estudo`}
          icon={<Award size={20} />}
          accentColor="#60a5fa"
        />
      </div>

      {/* Charts */}
      <div className="charts-grid">
        <div className="card">
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              marginBottom: 16,
            }}
          >
            <div>
              <h2 style={{ fontSize: '1.08rem', fontWeight: 700 }}>
                Evolução de Aproveitamento
              </h2>
              <p style={{ fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                Percentual de acertos nos últimos questionários
              </p>
            </div>
            <span className="badge badge-neutral">Últimos 8 quizzes</span>
          </div>
          <PerformanceLineChart attempts={attempts} />
        </div>

        <div className="card">
          <div style={{ marginBottom: 18 }}>
            <h2 style={{ fontSize: '1.08rem', fontWeight: 700 }}>
              Domínio por Disciplina
            </h2>
            <p style={{ fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
              Taxa média de acertos em cada categoria
            </p>
          </div>
          <CategoryAccuracyBars attempts={attempts} />
        </div>
      </div>

      {/* Recent Quizzes */}
      <div className="card">
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            marginBottom: 18,
            flexWrap: 'wrap',
            gap: 12,
          }}
        >
          <div>
            <h2 style={{ fontSize: '1.08rem', fontWeight: 700 }}>
              Atividade Recente
            </h2>
            <p style={{ fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
              Seus questionários concluídos mais recentemente
            </p>
          </div>
          {attempts.length > 0 && (
            <button
              className="btn btn-secondary"
              onClick={() => onNavigate('history')}
            >
              Ver histórico completo
              <ArrowRight size={15} />
            </button>
          )}
        </div>

        {recentAttempts.length === 0 ? (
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
              <Flame size={24} />
            </div>
            <h3 style={{ fontSize: '1.05rem' }}>Comece sua jornada de estudos</h3>
            <p
              style={{
                color: 'var(--text-secondary)',
                fontSize: '0.9rem',
                maxWidth: 420,
              }}
            >
              Escolha uma disciplina e um nível de dificuldade para testar seus
              conhecimentos e desbloquear suas métricas de desempenho.
            </p>
            <button
              className="btn btn-primary"
              style={{ marginTop: 6 }}
              onClick={() => onNavigate('categories')}
            >
              Explorar Categorias
            </button>
          </div>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            {recentAttempts.map((attempt) => {
              const cat = getCategoryById(attempt.categoryId);
              const diff = DIFFICULTY_CONFIG[attempt.difficulty];
              return (
                <div
                  key={attempt.id}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    gap: 14,
                    padding: '12px 14px',
                    borderRadius: 12,
                    background: 'rgba(15, 23, 42, 0.55)',
                    border: '1px solid var(--border-subtle)',
                    flexWrap: 'wrap',
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                    <div
                      style={{
                        width: 40,
                        height: 40,
                        borderRadius: 10,
                        background: cat?.gradient ?? 'var(--gradient-brand-soft)',
                        display: 'grid',
                        placeItems: 'center',
                        color: cat?.accentColor ?? 'var(--blue-400)',
                      }}
                    >
                      <CategoryIcon name={cat?.icon ?? 'BookOpen'} size={18} />
                    </div>
                    <div>
                      <div style={{ fontWeight: 600, fontSize: '0.93rem' }}>
                        {cat?.name ?? attempt.categoryId}
                      </div>
                      <div
                        style={{
                          fontSize: '0.8rem',
                          color: 'var(--text-secondary)',
                          display: 'flex',
                          alignItems: 'center',
                          gap: 8,
                          marginTop: 2,
                        }}
                      >
                        <span className={`badge ${diff.badgeClass}`}>
                          {diff.label}
                        </span>
                        <span>
                          {attempt.correctCount}/{attempt.totalQuestions} acertos
                        </span>
                        <span>• {formatDuration(attempt.durationSeconds)}</span>
                      </div>
                    </div>
                  </div>

                  <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
                    <div style={{ textAlign: 'right' }}>
                      <div style={{ fontWeight: 700, color: 'var(--blue-400)' }}>
                        {attempt.score} pts
                      </div>
                      <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>
                        {attempt.accuracy}% de acerto
                      </div>
                    </div>
                    <button
                      className="btn btn-secondary"
                      style={{ padding: '7px 12px', fontSize: '0.82rem' }}
                      onClick={() => onInspectAttempt(attempt)}
                    >
                      Revisar
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
