import React from 'react';

interface StatCardProps {
  title: string;
  value: string | number;
  hint: string;
  icon: React.ReactNode;
  accentColor: string;
}

export function StatCard({ title, value, hint, icon, accentColor }: StatCardProps) {
  return (
    <div className="card card-interactive">
      <div className="stat-card-top">
        <span className="stat-label" style={{ marginTop: 0, fontWeight: 500 }}>
          {title}
        </span>
        <div
          className="stat-icon-box"
          style={{
            background: `${accentColor}20`,
            color: accentColor,
            border: `1px solid ${accentColor}40`,
          }}
        >
          {icon}
        </div>
      </div>
      <div className="stat-value">{value}</div>
      <div className="stat-hint">{hint}</div>
    </div>
  );
}
