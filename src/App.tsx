import { useEffect, useState } from 'react';
import {
  ActiveQuizSession,
  Difficulty,
  PageRoute,
  QuizAttempt,
} from './types/quiz';
import { getQuestionsForQuiz } from './data/questions';
import { calculateAccuracy } from './utils/scoring';
import {
  clearActiveSession,
  clearQuizHistory,
  loadActiveSession,
  loadPlayerName,
  loadQuizHistory,
  saveActiveSession,
  savePlayerName,
  saveQuizAttempt,
} from './utils/storage';
import { ErrorBoundary } from './components/ErrorBoundary';
import { Layout } from './components/Layout';
import { DashboardPage } from './pages/DashboardPage';
import { CategoriesPage } from './pages/CategoriesPage';
import { QuizPage } from './pages/QuizPage';
import { ResultsPage } from './pages/ResultsPage';
import { HistoryPage } from './pages/HistoryPage';
import { RankingPage } from './pages/RankingPage';

export function App() {
  const [currentPage, setCurrentPage] = useState<PageRoute>('dashboard');
  const [playerName, setPlayerName] = useState<string>(() => loadPlayerName());
  const [attempts, setAttempts] = useState<QuizAttempt[]>(() => loadQuizHistory());
  const [activeSession, setActiveSession] = useState<ActiveQuizSession | null>(
    () => loadActiveSession()
  );
  const [inspectedAttempt, setInspectedAttempt] = useState<QuizAttempt | null>(
    null
  );

  // Sync activeSession automatically to LocalStorage whenever it changes
  useEffect(() => {
    if (activeSession) {
      saveActiveSession(activeSession);
    }
  }, [activeSession]);

  const handleUpdatePlayerName = (name: string) => {
    const clean = name.trim() || 'Você (Estudante)';
    setPlayerName(clean);
    savePlayerName(clean);
  };

  const handleStartQuiz = (categoryId: string, difficulty: Difficulty) => {
    const questions = getQuestionsForQuiz(categoryId, difficulty);
    if (questions.length === 0) return;

    const now = new Date().toISOString();
    const newSession: ActiveQuizSession = {
      id: `quiz-${Date.now()}`,
      categoryId,
      difficulty,
      questionIds: questions.map((q) => q.id),
      currentIndex: 0,
      answers: [],
      streak: 0,
      maxStreak: 0,
      startedAt: now,
      lastUpdatedAt: now,
    };

    setActiveSession(newSession);
    saveActiveSession(newSession);
    setCurrentPage('quiz');
  };

  const handleUpdateSession = (updated: ActiveQuizSession) => {
    setActiveSession(updated);
    saveActiveSession(updated);
  };

  const handleFinishQuiz = (completedSession: ActiveQuizSession) => {
    const correctCount = completedSession.answers.filter(
      (a) => a.isCorrect
    ).length;
    const totalQuestions = completedSession.questionIds.length;
    const wrongCount = totalQuestions - correctCount;
    const score = completedSession.answers.reduce(
      (sum, a) => sum + a.pointsEarned,
      0
    );
    const durationSeconds = completedSession.answers.reduce(
      (sum, a) => sum + a.timeSpentSeconds,
      0
    );

    const attempt: QuizAttempt = {
      id: completedSession.id,
      playerName,
      categoryId: completedSession.categoryId,
      difficulty: completedSession.difficulty,
      totalQuestions,
      correctCount,
      wrongCount,
      accuracy: calculateAccuracy(correctCount, totalQuestions),
      score,
      maxStreak: completedSession.maxStreak,
      durationSeconds,
      completedAt: new Date().toISOString(),
      answers: completedSession.answers,
      questionIds: completedSession.questionIds,
    };

    const updatedHistory = saveQuizAttempt(attempt);
    setAttempts(updatedHistory);
    clearActiveSession();
    setActiveSession(null);
    setInspectedAttempt(attempt);
    setCurrentPage('results');
  };

  const handleDiscardSession = () => {
    clearActiveSession();
    setActiveSession(null);
    if (currentPage === 'quiz') {
      setCurrentPage('categories');
    }
  };

  const handleInspectAttempt = (attempt: QuizAttempt) => {
    setInspectedAttempt(attempt);
    setCurrentPage('results');
  };

  const handleClearHistory = () => {
    clearQuizHistory();
    setAttempts([]);
    setInspectedAttempt(null);
  };

  return (
    <ErrorBoundary>
      <Layout
        currentPage={currentPage}
        onNavigate={setCurrentPage}
        playerName={playerName}
        onUpdatePlayerName={handleUpdatePlayerName}
        activeSession={activeSession}
        onResumeSession={() => setCurrentPage('quiz')}
        onDiscardSession={handleDiscardSession}
      >
        {currentPage === 'dashboard' && (
          <DashboardPage
            attempts={attempts}
            playerName={playerName}
            onNavigate={setCurrentPage}
            onInspectAttempt={handleInspectAttempt}
          />
        )}

        {currentPage === 'categories' && (
          <CategoriesPage
            attempts={attempts}
            onStartQuiz={handleStartQuiz}
          />
        )}

        {currentPage === 'quiz' && activeSession && (
          <QuizPage
            session={activeSession}
            onUpdateSession={handleUpdateSession}
            onFinishQuiz={handleFinishQuiz}
            onPauseAndExit={() => setCurrentPage('categories')}
          />
        )}

        {currentPage === 'quiz' && !activeSession && (
          <CategoriesPage
            attempts={attempts}
            onStartQuiz={handleStartQuiz}
          />
        )}

        {currentPage === 'results' && (
          <ResultsPage
            attempt={inspectedAttempt}
            onRetry={handleStartQuiz}
            onNavigate={setCurrentPage}
          />
        )}

        {currentPage === 'history' && (
          <HistoryPage
            attempts={attempts}
            onInspectAttempt={handleInspectAttempt}
            onClearHistory={handleClearHistory}
            onNavigate={setCurrentPage}
          />
        )}

        {currentPage === 'ranking' && (
          <RankingPage attempts={attempts} playerName={playerName} />
        )}
      </Layout>
    </ErrorBoundary>
  );
}

export default App;
