import { useState } from 'react';
import DotNetFlowDiagram from './visuals/DotNetFlowDiagram';
import MemoryVisualization from './visuals/MemoryVisualization';
import NumericTypesBars from './visuals/NumericTypesBars';
import ExpressionTreeVisualization from './visuals/ExpressionTreeVisualization';
import StringConcatenationVisualizer from './visuals/StringConcatenationVisualizer';
import LoopFlowDiagram from './visuals/LoopFlowDiagram';
import ArraySwapVisualization from './visuals/ArraySwapVisualization';
import JaggedArrayVisualization from './visuals/JaggedArrayVisualization';
import ListOperationsVisualization from './visuals/ListOperationsVisualization';
import RefVsOutVisualization from './visuals/RefVsOutVisualization';
import ExceptionFlowVisualization from './visuals/ExceptionFlowVisualization';
import OOPClassVisualization from './visuals/OOPClassVisualization';
import PolymorphismVisualization from './visuals/PolymorphismVisualization';

function ModuleContent({ module, onComplete, onStartQuiz, isCompleted }) {
  const [flippedCards, setFlippedCards] = useState([]);

  const toggleCard = (index) => {
    setFlippedCards((prev) =>
      prev.includes(index) ? prev.filter((i) => i !== index) : [...prev, index]
    );
  };

  return (
    <div className="animate-slide-in">
      {/* Header Card */}
      <div className="mb-6 md:mb-8 bg-gradient-to-br from-[#0f172a] to-[#1e293b] rounded-2xl border border-white/5 shadow-2xl shadow-black/20 p-5 md:p-8 relative overflow-hidden module-header-mobile">
        {/* Decorative gradient orb */}
        <div className="absolute -top-20 -right-20 w-40 md:w-60 h-40 md:h-60 bg-gradient-to-br from-cyan-500/20 to-purple-500/20 rounded-full blur-3xl" />

        <div className="relative z-10 flex flex-col md:flex-row items-start md:items-center gap-4 md:gap-6 mb-4 header-flex">
          <div className="text-4xl md:text-6xl animate-float module-icon">{module.icon}</div>
          <div>
            <h1 className="text-2xl md:text-4xl font-bold text-white mb-2">{module.title}</h1>
            {isCompleted && <span className="badge badge-completed">Completed</span>}
          </div>
        </div>
        <p className="relative z-10 text-base md:text-xl text-slate-300 leading-relaxed overview-text">
          {module.content.overview}
        </p>
      </div>

      {/* Visual Diagrams */}
      {module.visualType === 'flow-diagram' && module.content.dotnetNodes && (
        <DotNetFlowDiagram
          nodes={module.content.dotnetNodes}
          comparisons={module.content.comparisons}
        />
      )}
      {module.visualType === 'memory-diagram' && <MemoryVisualization />}
      {module.visualType === 'expression-tree' && (
        <>
          <ExpressionTreeVisualization />
          <StringConcatenationVisualizer />
        </>
      )}
      {module.visualType === 'loop-flow' && <LoopFlowDiagram />}
      {module.visualType === 'array-swap' && <ArraySwapVisualization />}
      {module.visualType === 'jagged-array' && <JaggedArrayVisualization />}
      {module.visualType === 'list-operations' && <ListOperationsVisualization />}
      {module.visualType === 'ref-vs-out' && <RefVsOutVisualization />}
      {module.visualType === 'exception-flow' && <ExceptionFlowVisualization />}
      {module.visualType === 'oop-class' && <OOPClassVisualization />}
      {module.visualType === 'polymorphism' && <PolymorphismVisualization />}
      {module.content.numericTypes && <NumericTypesBars data={module.content.numericTypes} />}

      {/* Code Example */}
      {module.content.codeExample && (
        <section className="mb-6 md:mb-8 animate-fade-in">
          <h2 className="text-xl md:text-2xl font-bold text-white mb-4 flex items-center gap-3 section-heading-mobile">
            <span className="w-7 h-7 md:w-8 md:h-8 rounded-lg bg-gradient-to-br from-cyan-400/20 to-purple-400/20 flex items-center justify-center text-cyan-400 text-sm md:text-base">
              {'</>'}
            </span>
            Code Example
          </h2>
          <div className="code-block">
            <pre className="whitespace-pre-wrap break-words md:whitespace-pre">{module.content.codeExample}</pre>
          </div>
        </section>
      )}

      {/* Key Points */}
      <section className="mb-6 md:mb-8 animate-fade-in">
        <h2 className="text-xl md:text-2xl font-bold text-white mb-4 md:mb-6 flex items-center gap-3 section-heading-mobile">
          <span className="w-7 h-7 md:w-8 md:h-8 rounded-lg bg-gradient-to-br from-cyan-400/20 to-purple-400/20 flex items-center justify-center">
            <svg className="w-3.5 h-3.5 md:w-4 md:h-4 text-cyan-400" fill="currentColor" viewBox="0 0 20 20">
              <path
                fillRule="evenodd"
                d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                clipRule="evenodd"
              />
            </svg>
          </span>
          Key Concepts
        </h2>
        <div className="space-y-3 md:space-y-4">
          {module.content.keyPoints.map((point, idx) => (
            <div
              key={idx}
              className={`concept-card animate-fade-in stagger-${Math.min(idx + 1, 4)}`}
            >
              <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-2 mb-3">
                <h3 className="font-bold text-base md:text-lg text-white">{point.term}</h3>
                {point.examFrequency && (
                  <span
                    className={`badge self-start ${point.examFrequency === 'Very High'
                        ? 'badge-exam'
                        : 'bg-cyan-500/10 text-cyan-400 border border-cyan-500/20'
                      }`}
                  >
                    {point.examFrequency}
                  </span>
                )}
              </div>
              <p className="text-slate-300 leading-relaxed text-sm md:text-base">{point.definition}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Exam Tips */}
      {module.content.examTips && (
        <section className="mb-6 md:mb-8 animate-fade-in">
          <h2 className="text-xl md:text-2xl font-bold text-white mb-4 flex items-center gap-3 section-heading-mobile">
            <span className="w-7 h-7 md:w-8 md:h-8 rounded-lg bg-gradient-to-br from-amber-400/20 to-orange-400/20 flex items-center justify-center">
              <svg className="w-3.5 h-3.5 md:w-4 md:h-4 text-amber-400" fill="currentColor" viewBox="0 0 20 20">
                <path d="M11 3a1 1 0 10-2 0v1a1 1 0 102 0V3zM15.657 5.757a1 1 0 00-1.414-1.414l-.707.707a1 1 0 001.414 1.414l.707-.707zM18 10a1 1 0 01-1 1h-1a1 1 0 110-2h1a1 1 0 011 1zM5.05 6.464A1 1 0 106.464 5.05l-.707-.707a1 1 0 00-1.414 1.414l.707.707zM5 10a1 1 0 01-1 1H3a1 1 0 110-2h1a1 1 0 011 1zM8 16v-1h4v1a2 2 0 11-4 0zM12 14c.015-.34.208-.646.477-.859a4 4 0 10-4.954 0c.27.213.462.519.476.859h4.002z" />
              </svg>
            </span>
            Exam Strategy
          </h2>
          <div className="exam-tip">
            <div className="flex items-center gap-3 mb-4">
              <span className="text-xl md:text-2xl">🎯</span>
              <h3 className="font-bold text-base md:text-lg text-amber-100">High-Yield Exam Points</h3>
            </div>
            <ul className="space-y-2 md:space-y-3">
              {module.content.examTips.map((tip, idx) => (
                <li key={idx} className="flex items-start gap-3">
                  <span className="text-amber-400 mt-1">▸</span>
                  <span className="text-slate-200 text-sm md:text-base">{tip}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      {/* Flashcards */}
      {module.content.flashcards && (
        <section className="mb-6 md:mb-8 animate-fade-in">
          <h2 className="text-xl md:text-2xl font-bold text-white mb-4 flex items-center gap-3 section-heading-mobile">
            <span className="w-7 h-7 md:w-8 md:h-8 rounded-lg bg-gradient-to-br from-emerald-400/20 to-cyan-400/20 flex items-center justify-center">
              <svg className="w-3.5 h-3.5 md:w-4 md:h-4 text-emerald-400" fill="currentColor" viewBox="0 0 20 20">
                <path d="M9 4.804A7.968 7.968 0 005.5 4c-1.255 0-2.443.29-3.5.804v10A7.969 7.969 0 015.5 14c1.669 0 3.218.51 4.5 1.385A7.962 7.962 0 0114.5 14c1.255 0 2.443.29 3.5.804v-10A7.968 7.968 0 0014.5 4c-1.255 0-2.443.29-3.5.804V12a1 1 0 11-2 0V4.804z" />
              </svg>
            </span>
            Flashcards
          </h2>
          <p className="text-slate-400 mb-4 md:mb-6 text-sm md:text-base">Click cards to flip and test your knowledge!</p>
          <div className="grid gap-4 md:gap-6 grid-cols-1 md:grid-cols-2 flashcards-grid-mobile">
            {module.content.flashcards.map((card, idx) => (
              <div
                key={idx}
                className={`flashcard ${flippedCards.includes(idx) ? 'flipped' : ''}`}
                onClick={() => toggleCard(idx)}
              >
                <div className="flashcard-inner">
                  <div className="flashcard-front">
                    <p className="text-center font-semibold text-slate-200 text-base md:text-lg px-3 md:px-4">
                      {card.front}
                    </p>
                  </div>
                  <div className="flashcard-back">
                    <p className="text-center font-semibold text-base md:text-lg px-3 md:px-4">{card.back}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Action Buttons */}
      <div className="flex flex-col sm:flex-row gap-3 md:gap-4 pt-6 md:pt-8 border-t border-white/5 action-buttons-mobile">
        <button
          onClick={onComplete}
          className="group px-6 md:px-8 py-3 md:py-4 bg-gradient-to-r from-emerald-500 to-cyan-500 text-white rounded-xl font-bold text-base md:text-lg shadow-lg shadow-emerald-500/25 hover:shadow-emerald-500/40 transition-all duration-300 hover:scale-[1.02] active:scale-[0.98]"
        >
          <span className="flex items-center justify-center gap-2">
            {isCompleted ? (
              <>
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                  <path
                    fillRule="evenodd"
                    d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                    clipRule="evenodd"
                  />
                </svg>
                Completed
              </>
            ) : (
              'Mark as Complete'
            )}
          </span>
        </button>
        <button
          onClick={onStartQuiz}
          className="group px-6 md:px-8 py-3 md:py-4 bg-gradient-to-r from-cyan-500 to-purple-500 text-white rounded-xl font-bold text-base md:text-lg shadow-lg shadow-cyan-500/25 hover:shadow-cyan-500/40 transition-all duration-300 hover:scale-[1.02] active:scale-[0.98]"
        >
          <span className="flex items-center justify-center gap-2">
            Take Quiz
            <svg
              className="w-5 h-5 transition-transform group-hover:translate-x-1"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M13 7l5 5m0 0l-5 5m5-5H6"
              />
            </svg>
          </span>
        </button>
      </div>
    </div>
  );
}
export default ModuleContent;
