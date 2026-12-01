import { QuizAttempt } from '../types/quiz';
import { CATEGORIES } from '../data/categories';
import { calculateAccuracy } from '../utils/scoring';

interface PerformanceLineChartProps {
  attempts: QuizAttempt[];
}

export function PerformanceLineChart({ attempts }: PerformanceLineChartProps) {
  // Show up to the last 8 quizzes in chronological order
  const recent = [...attempts].slice(0, 8).reverse();

  if (recent.length === 0) {
    return (
      <div className="empty-state" style={{ padding: '36px 16px' }}>
        <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>
          Complete seu primeiro quiz para visualizar a evolução de aproveitamento.
        </p>
      </div>
    );
  }

  const width = 520;
  const height = 200;
  const padX = 36;
  const padY = 24;
  const innerW = width - padX * 2;
  const innerH = height - padY * 2;

  const points = recent.map((attempt, index) => {
    const x =
      recent.length === 1
        ? padX + innerW / 2
        : padX + (index / (recent.length - 1)) * innerW;
    const y = padY + innerH - (attempt.accuracy / 100) * innerH;
    return { x, y, attempt };
  });

  const polylinePoints = points.map((p) => `${p.x},${p.y}`).join(' ');
  const areaPoints =
    points.length > 1
      ? `${points[0].x},${padY + innerH} ${polylinePoints} ${points[points.length - 1].x},${padY + innerH}`
      : '';

  return (
    <div style={{ width: '100%', overflowX: 'auto' }}>
      <svg
        viewBox={`0 0 ${width} ${height}`}
        style={{ width: '100%', height: 'auto', display: 'block' }}
        role="img"
        aria-label="Gráfico de evolução de aproveitamento"
      >
        <defs>
          <linearGradient id="chartAreaGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#6366f1" stopOpacity="0.38" />
            <stop offset="100%" stopColor="#3b82f6" stopOpacity="0.0" />
          </linearGradient>
          <linearGradient id="chartLineGrad" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#3b82f6" />
            <stop offset="100%" stopColor="#a855f7" />
          </linearGradient>
        </defs>

        {[0, 25, 50, 75, 100].map((tick) => {
          const y = padY + innerH - (tick / 100) * innerH;
          return (
            <g key={tick}>
              <line
                x1={padX}
                y1={y}
                x2={width - padX}
                y2={y}
                stroke="rgba(148,163,184,0.12)"
                strokeDasharray="4 4"
              />
              <text
                x={padX - 8}
                y={y + 4}
                textAnchor="end"
                fill="#64748b"
                fontSize="10"
              >
                {tick}%
              </text>
            </g>
          );
        })}

        {areaPoints && <polygon points={areaPoints} fill="url(#chartAreaGrad)" />}

        {points.length > 1 && (
          <polyline
            fill="none"
            stroke="url(#chartLineGrad)"
            strokeWidth="3"
            strokeLinecap="round"
            strokeLinejoin="round"
            points={polylinePoints}
          />
        )}

        {points.map((pt, idx) => (
          <g key={pt.attempt.id}>
            <circle
              cx={pt.x}
              cy={pt.y}
              r="5.5"
              fill="#0c1222"
              stroke="#60a5fa"
              strokeWidth="2.5"
            />
            <text
              x={pt.x}
              y={pt.y - 11}
              textAnchor="middle"
              fill="#e2e8f0"
              fontSize="10"
              fontWeight="600"
            >
              {pt.attempt.accuracy}%
            </text>
            <text
              x={pt.x}
              y={height - 4}
              textAnchor="middle"
              fill="#64748b"
              fontSize="10"
            >
              #{idx + 1}
            </text>
          </g>
        ))}
      </svg>
    </div>
  );
}

interface CategoryAccuracyBarsProps {
  attempts: QuizAttempt[];
}

export function CategoryAccuracyBars({ attempts }: CategoryAccuracyBarsProps) {
  const categoryStats = CATEGORIES.map((cat) => {
    const catAttempts = attempts.filter((a) => a.categoryId === cat.id);
    const totalCorrect = catAttempts.reduce((s, a) => s + a.correctCount, 0);
    const totalQ = catAttempts.reduce((s, a) => s + a.totalQuestions, 0);
    const accuracy = calculateAccuracy(totalCorrect, totalQ);
    return {
      category: cat,
      count: catAttempts.length,
      accuracy,
    };
  });

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
      {categoryStats.map(({ category, count, accuracy }) => (
        <div key={category.id}>
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              marginBottom: 6,
              fontSize: '0.85rem',
            }}
          >
            <span style={{ fontWeight: 500, color: 'var(--text-primary)' }}>
              {category.shortName}
            </span>
            <span style={{ color: 'var(--text-secondary)', fontSize: '0.8rem' }}>
              {count > 0 ? `${accuracy}% (${count}x)` : 'Sem tentativas'}
            </span>
          </div>
          <div className="progress-track" style={{ height: 7 }}>
            <div
              className="progress-fill"
              style={{
                width: `${count > 0 ? accuracy : 0}%`,
                background: category.accentColor,
              }}
            />
          </div>
        </div>
      ))}
    </div>
  );
}

interface AccuracyDonutProps {
  percentage: number;
  size?: number;
  color?: string;
}

export function AccuracyDonut({
  percentage,
  size = 136,
  color = '#60a5fa',
}: AccuracyDonutProps) {
  const strokeWidth = 11;
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  const clamped = Math.max(0, Math.min(100, percentage));
  const offset = circumference - (clamped / 100) * circumference;

  return (
    <div
      style={{
        position: 'relative',
        width: size,
        height: size,
        display: 'grid',
        placeItems: 'center',
      }}
    >
      <svg width={size} height={size} style={{ transform: 'rotate(-90deg)' }}>
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke="rgba(148, 163, 184, 0.15)"
          strokeWidth={strokeWidth}
        />
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke={color}
          strokeWidth={strokeWidth}
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          strokeLinecap="round"
          style={{ transition: 'stroke-dashoffset 600ms cubic-bezier(0.22, 1, 0.36, 1)' }}
        />
      </svg>
      <div style={{ position: 'absolute', textAlign: 'center' }}>
        <div
          style={{
            fontFamily: 'Plus Jakarta Sans, sans-serif',
            fontSize: '1.6rem',
            fontWeight: 800,
            color: 'var(--text-primary)',
            lineHeight: 1,
          }}
        >
          {clamped}%
        </div>
        <div style={{ fontSize: '0.72rem', color: 'var(--text-muted)', marginTop: 4 }}>
          Aproveitamento
        </div>
      </div>
    </div>
  );
}
