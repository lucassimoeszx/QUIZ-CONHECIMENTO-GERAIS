import React, { useState } from 'react';
import {
  BookOpen,
  Check,
  Edit3,
  History,
  LayoutDashboard,
  Menu,
  Play,
  Sparkles,
  Trophy,
  X,
} from 'lucide-react';
import { ActiveQuizSession, PageRoute } from '../types/quiz';
import { getCategoryById } from '../data/categories';
import { DIFFICULTY_CONFIG } from '../utils/scoring';

interface LayoutProps {
  currentPage: PageRoute;
  onNavigate: (page: PageRoute) => void;
  playerName: string;
  onUpdatePlayerName: (name: string) => void;
  activeSession: ActiveQuizSession | null;
  onResumeSession: () => void;
  onDiscardSession: () => void;
  children: React.ReactNode;
}

const NAV_ITEMS: { id: PageRoute; label: string; icon: React.ReactNode }[] = [
  { id: 'dashboard', label: 'Dashboard', icon: <LayoutDashboard size={18} /> },
  { id: 'categories', label: 'Categorias & Quiz', icon: <BookOpen size={18} /> },
  { id: 'history', label: 'Histórico', icon: <History size={18} /> },
  { id: 'ranking', label: 'Ranking', icon: <Trophy size={18} /> },
];

export function Layout({
  currentPage,
  onNavigate,
  playerName,
  onUpdatePlayerName,
  activeSession,
  onResumeSession,
  onDiscardSession,
  children,
}: LayoutProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [editingName, setEditingName] = useState(false);
  const [nameDraft, setNameDraft] = useState(playerName);

  const handleSaveName = () => {
    onUpdatePlayerName(nameDraft);
    setEditingName(false);
  };

  const activeCategory = activeSession
    ? getCategoryById(activeSession.categoryId)
    : undefined;

  const handleNavClick = (page: PageRoute) => {
    onNavigate(page);
    setMobileMenuOpen(false);
  };

  return (
    <div className="app-shell">
      {/* Desktop Sidebar */}
      <aside className="sidebar" aria-label="Navegação principal">
        <div className="brand">
          <div className="brand-logo">
            <Sparkles size={20} />
          </div>
          <div>
            <div className="brand-title">Quiz Interativo</div>
            <div className="brand-subtitle">Estudo Inteligente</div>
          </div>
        </div>

        <nav className="nav-list">
          {NAV_ITEMS.map((item) => {
            const isActive =
              currentPage === item.id ||
              (currentPage === 'quiz' && item.id === 'categories') ||
              (currentPage === 'results' && item.id === 'categories');
            return (
              <button
                key={item.id}
                className={`nav-item ${isActive ? 'active' : ''}`}
                onClick={() => handleNavClick(item.id)}
              >
                {item.icon}
                <span>{item.label}</span>
              </button>
            );
          })}
        </nav>

        <div className="sidebar-footer">
          <div className="player-card">
            <span className="player-label">Perfil do Estudante</span>
            {editingName ? (
              <div style={{ display: 'flex', gap: 6, alignItems: 'center' }}>
                <input
                  className="player-input"
                  value={nameDraft}
                  onChange={(e) => setNameDraft(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && handleSaveName()}
                  maxLength={28}
                  autoFocus
                />
                <button
                  className="btn btn-primary"
                  style={{ padding: '6px 8px' }}
                  onClick={handleSaveName}
                  aria-label="Salvar nome"
                >
                  <Check size={14} />
                </button>
              </div>
            ) : (
              <div className="player-name-row">
                <span className="player-name-text">{playerName}</span>
                <button
                  className="btn-ghost"
                  style={{ padding: 4, borderRadius: 6, border: 'none' }}
                  onClick={() => {
                    setNameDraft(playerName);
                    setEditingName(true);
                  }}
                  title="Editar nome"
                  aria-label="Editar nome do perfil"
                >
                  <Edit3 size={14} />
                </button>
              </div>
            )}
          </div>
        </div>
      </aside>

      {/* Main Content Area */}
      <div className="main-area">
        {/* Mobile Header */}
        <header className="mobile-header">
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <div className="brand-logo" style={{ width: 34, height: 34 }}>
              <Sparkles size={17} />
            </div>
            <span className="brand-title">Quiz Interativo</span>
          </div>
          <button
            className="btn btn-secondary"
            style={{ padding: '7px 10px' }}
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label="Abrir menu"
          >
            {mobileMenuOpen ? <X size={18} /> : <Menu size={18} />}
          </button>
        </header>

        {mobileMenuOpen && (
          <nav className="mobile-nav-drawer">
            {NAV_ITEMS.map((item) => (
              <button
                key={item.id}
                className={`nav-item ${currentPage === item.id ? 'active' : ''}`}
                onClick={() => handleNavClick(item.id)}
              >
                {item.icon}
                <span>{item.label}</span>
              </button>
            ))}
          </nav>
        )}

        {/* Auto-saved In-Progress Quiz Banner */}
        {activeSession && currentPage !== 'quiz' && (
          <div className="resume-banner" role="region" aria-label="Quiz em andamento">
            <div>
              <div style={{ fontWeight: 700, fontSize: '0.95rem' }}>
                Progresso salvo automaticamente
              </div>
              <div style={{ color: 'var(--text-secondary)', fontSize: '0.85rem' }}>
                {activeCategory?.name ?? 'Quiz'} • Nível{' '}
                {DIFFICULTY_CONFIG[activeSession.difficulty].label} • Questão{' '}
                {Math.min(activeSession.currentIndex + 1, activeSession.questionIds.length)} de{' '}
                {activeSession.questionIds.length}
              </div>
            </div>
            <div style={{ display: 'flex', gap: 10 }}>
              <button className="btn btn-secondary" onClick={onDiscardSession}>
                Descartar
              </button>
              <button className="btn btn-primary" onClick={onResumeSession}>
                <Play size={15} />
                Continuar Quiz
              </button>
            </div>
          </div>
        )}

        <main className="page-container">{children}</main>
      </div>
    </div>
  );
}
