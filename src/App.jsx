import { useState, useEffect } from 'react';
import Sidebar from './components/Sidebar';
import ModuleContent from './components/ModuleContent';
import QuizSection from './components/QuizSection';
import { learningModules } from './data/learningModules';
import { quizQuestions } from './data/quizQuestions';

function App() {
  const [currentModule, setCurrentModule] = useState(2);
  const [completedModules, setCompletedModules] = useState([]);
  const [showQuiz, setShowQuiz] = useState(false);
  const [quizAnswers, setQuizAnswers] = useState({});
  const [showQuizResults, setShowQuizResults] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const module = learningModules.find((item) => item.id === currentModule);
  const progress = (completedModules.length / learningModules.length) * 100;

  // Close sidebar on resize to desktop
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth > 768) {
        setSidebarOpen(false);
      }
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  // Prevent body scroll when sidebar is open on mobile
  useEffect(() => {
    if (sidebarOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [sidebarOpen]);

  const markComplete = () => {
    if (!completedModules.includes(currentModule)) {
      setCompletedModules([...completedModules, currentModule]);
    }
  };

  const startQuiz = () => {
    setShowQuiz(true);
    setQuizAnswers({});
    setShowQuizResults(false);
  };

  const handleSelectModule = (moduleId) => {
    setCurrentModule(moduleId);
    setShowQuiz(false);
    setSidebarOpen(false); // Close sidebar on mobile after selection
  };

  const moduleQuestions = quizQuestions.filter(
    (question) => question.moduleId === currentModule,
  );

  return (
    <div className="min-h-screen flex">
      {/* Mobile Menu Button */}
      <button
        className="mobile-menu-btn"
        onClick={() => setSidebarOpen(!sidebarOpen)}
        aria-label="Toggle menu"
      >
        {sidebarOpen ? (
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
          </svg>
        ) : (
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
          </svg>
        )}
      </button>

      {/* Mobile Overlay */}
      <div
        className={`sidebar-overlay ${sidebarOpen ? 'active' : ''}`}
        onClick={() => setSidebarOpen(false)}
      />

      <Sidebar
        modules={learningModules}
        currentModule={currentModule}
        completedModules={completedModules}
        progress={progress}
        onSelectModule={handleSelectModule}
        isOpen={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
      />

      <main className="flex-1 overflow-y-auto bg-[#0a0f1a] main-content-mobile">
        <div className="max-w-5xl mx-auto p-8">
          {!showQuiz ? (
            <ModuleContent
              module={module}
              onComplete={markComplete}
              onStartQuiz={startQuiz}
              isCompleted={completedModules.includes(currentModule)}
            />
          ) : (
            <QuizSection
              questions={moduleQuestions}
              answers={quizAnswers}
              setAnswers={setQuizAnswers}
              showResults={showQuizResults}
              onSubmit={() => setShowQuizResults(true)}
              onBack={() => setShowQuiz(false)}
            />
          )}
        </div>
      </main>
    </div>
  );
}

export default App;
