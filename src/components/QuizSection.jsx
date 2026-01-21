function QuizSection({ questions, answers, setAnswers, showResults, onSubmit, onBack }) {
  if (questions.length === 0) {
    return (
      <div className="text-center py-8 md:py-12 bg-gradient-to-br from-[#0f172a] to-[#1e293b] rounded-2xl border border-white/5 shadow-2xl shadow-black/20 p-6 md:p-8">
        <div className="w-14 h-14 md:w-16 md:h-16 mx-auto mb-4 md:mb-6 rounded-2xl bg-slate-800/50 flex items-center justify-center">
          <svg className="w-7 h-7 md:w-8 md:h-8 text-slate-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
          </svg>
        </div>
        <p className="text-slate-400 mb-4 md:mb-6 text-base md:text-lg">No quiz questions available for this module yet.</p>
        <button
          onClick={onBack}
          className="px-6 md:px-8 py-3 md:py-4 bg-gradient-to-r from-slate-700 to-slate-600 text-white rounded-xl font-bold text-base md:text-lg shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-[1.02]"
        >
          Back to Content
        </button>
      </div>
    );
  }

  const handleAnswer = (questionIdx, optionIdx) => {
    if (!showResults) {
      setAnswers({ ...answers, [questionIdx]: optionIdx });
    }
  };

  const score = showResults
    ? questions.filter((q, idx) => answers[idx] === q.correct).length
    : 0;

  const percentage = showResults ? (score / questions.length) * 100 : 0;

  return (
    <div className="animate-slide-in">
      {/* Header */}
      <div className="mb-6 md:mb-8 bg-gradient-to-br from-[#0f172a] to-[#1e293b] rounded-2xl border border-white/5 shadow-2xl shadow-black/20 p-5 md:p-8 relative overflow-hidden quiz-header-mobile">
        <div className="absolute -top-20 -right-20 w-40 md:w-60 h-40 md:h-60 bg-gradient-to-br from-purple-500/20 to-cyan-500/20 rounded-full blur-3xl" />

        <div className="relative z-10">
          <button
            onClick={onBack}
            className="text-cyan-400 hover:text-cyan-300 mb-3 md:mb-4 font-semibold text-sm flex items-center gap-2 transition-colors"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
            Back to Content
          </button>
          <h1 className="text-2xl md:text-4xl font-bold text-white mb-2 flex items-center gap-3">
            Quiz Time
            <span className="w-8 h-8 md:w-10 md:h-10 rounded-xl bg-gradient-to-br from-purple-500 to-cyan-500 flex items-center justify-center text-base md:text-lg">
              📝
            </span>
          </h1>
          <p className="text-base md:text-xl text-slate-300">Test your knowledge with these exam-style questions</p>
        </div>
      </div>

      {/* Results Banner */}
      {showResults && (
        <div
          className={`p-5 md:p-8 rounded-2xl mb-6 md:mb-8 border relative overflow-hidden results-banner-mobile ${percentage >= 70
              ? 'bg-emerald-500/10 border-emerald-500/30'
              : percentage >= 50
                ? 'bg-amber-500/10 border-amber-500/30'
                : 'bg-rose-500/10 border-rose-500/30'
            }`}
        >
          <div
            className={`absolute inset-0 ${percentage >= 70
                ? 'bg-gradient-to-r from-emerald-500/5 to-cyan-500/5'
                : percentage >= 50
                  ? 'bg-gradient-to-r from-amber-500/5 to-orange-500/5'
                  : 'bg-gradient-to-r from-rose-500/5 to-pink-500/5'
              }`}
          />
          <div className="relative z-10">
            <h3
              className={`text-xl md:text-3xl font-bold mb-2 md:mb-3 ${percentage >= 70
                  ? 'text-emerald-400'
                  : percentage >= 50
                    ? 'text-amber-400'
                    : 'text-rose-400'
                }`}
            >
              Your Score: {score} / {questions.length} ({Math.round(percentage)}%)
            </h3>
            <p className="text-base md:text-xl text-slate-300">
              {percentage >= 70
                ? "🎉 Excellent! You're mastering this topic!"
                : percentage >= 50
                  ? "👍 Good effort! Review the material and try again."
                  : "💪 Keep practicing! Go back and review the content carefully."}
            </p>
          </div>
        </div>
      )}

      {/* Questions */}
      <div className="space-y-4 md:space-y-6">
        {questions.map((question, qIdx) => {
          const userAnswer = answers[qIdx];
          const isCorrect = showResults && userAnswer === question.correct;
          const isIncorrect = showResults && userAnswer !== undefined && userAnswer !== question.correct;

          return (
            <div
              key={qIdx}
              className="bg-gradient-to-br from-[#0f172a] to-[#1e293b] p-5 md:p-8 rounded-2xl border border-white/5 shadow-xl quiz-question-mobile"
            >
              <h3 className="font-bold text-lg md:text-xl text-white mb-4 md:mb-6">
                <span className="text-cyan-400 mr-2">{qIdx + 1}.</span>
                {question.question}
              </h3>
              <div className="space-y-2 md:space-y-3">
                {question.options.map((option, oIdx) => {
                  const isSelected = userAnswer === oIdx;
                  const isCorrectOption = oIdx === question.correct;

                  let className = 'quiz-option';
                  if (showResults) {
                    if (isCorrectOption) className += ' correct';
                    else if (isSelected && !isCorrectOption) className += ' incorrect';
                  }

                  return (
                    <div
                      key={oIdx}
                      className={className}
                      onClick={() => handleAnswer(qIdx, oIdx)}
                    >
                      <div className="flex items-center gap-3 md:gap-4">
                        <div
                          className={`w-5 h-5 md:w-6 md:h-6 rounded-full border-2 flex items-center justify-center transition-all flex-shrink-0 ${isSelected
                              ? 'bg-cyan-500 border-cyan-500'
                              : 'border-slate-600 hover:border-cyan-500/50'
                            }`}
                        >
                          {isSelected && (
                            <svg className="w-2.5 h-2.5 md:w-3 md:h-3 text-white" fill="currentColor" viewBox="0 0 20 20">
                              <path
                                fillRule="evenodd"
                                d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                                clipRule="evenodd"
                              />
                            </svg>
                          )}
                        </div>
                        <span className="flex-1 text-base md:text-lg text-slate-200 option-text">{option}</span>
                        {showResults && isCorrectOption && (
                          <span className="text-emerald-400 font-bold text-xs md:text-sm flex items-center gap-1 flex-shrink-0">
                            <svg className="w-3.5 h-3.5 md:w-4 md:h-4" fill="currentColor" viewBox="0 0 20 20">
                              <path
                                fillRule="evenodd"
                                d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                                clipRule="evenodd"
                              />
                            </svg>
                            <span className="hidden sm:inline">Correct</span>
                          </span>
                        )}
                        {showResults && isSelected && !isCorrectOption && (
                          <span className="text-rose-400 font-bold text-xs md:text-sm flex items-center gap-1 flex-shrink-0">
                            <svg className="w-3.5 h-3.5 md:w-4 md:h-4" fill="currentColor" viewBox="0 0 20 20">
                              <path
                                fillRule="evenodd"
                                d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z"
                                clipRule="evenodd"
                              />
                            </svg>
                            <span className="hidden sm:inline">Wrong</span>
                          </span>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
              {showResults && (
                <div className="mt-4 md:mt-6 p-4 md:p-5 bg-cyan-500/5 rounded-xl border border-cyan-500/20">
                  <p className="text-sm font-bold text-cyan-400 mb-2 flex items-center gap-2">
                    <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                      <path d="M11 3a1 1 0 10-2 0v1a1 1 0 102 0V3zM15.657 5.757a1 1 0 00-1.414-1.414l-.707.707a1 1 0 001.414 1.414l.707-.707zM18 10a1 1 0 01-1 1h-1a1 1 0 110-2h1a1 1 0 011 1zM5.05 6.464A1 1 0 106.464 5.05l-.707-.707a1 1 0 00-1.414 1.414l.707.707zM5 10a1 1 0 01-1 1H3a1 1 0 110-2h1a1 1 0 011 1zM8 16v-1h4v1a2 2 0 11-4 0zM12 14c.015-.34.208-.646.477-.859a4 4 0 10-4.954 0c.27.213.462.519.476.859h4.002z" />
                    </svg>
                    Explanation
                  </p>
                  <p className="text-slate-300 leading-relaxed text-sm md:text-base">{question.explanation}</p>
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Action Buttons */}
      <div className="mt-6 md:mt-8 flex flex-col sm:flex-row gap-3 md:gap-4 action-buttons-mobile">
        {!showResults ? (
          <button
            onClick={onSubmit}
            disabled={Object.keys(answers).length < questions.length}
            className="w-full sm:w-auto px-6 md:px-8 py-3 md:py-4 bg-gradient-to-r from-cyan-500 to-purple-500 text-white rounded-xl font-bold text-base md:text-lg shadow-lg shadow-cyan-500/25 hover:shadow-cyan-500/40 transition-all duration-300 hover:scale-[1.02] disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100 disabled:shadow-none"
          >
            Submit Quiz
          </button>
        ) : (
          <button
            onClick={onBack}
            className="w-full sm:w-auto px-6 md:px-8 py-3 md:py-4 bg-gradient-to-r from-emerald-500 to-cyan-500 text-white rounded-xl font-bold text-base md:text-lg shadow-lg shadow-emerald-500/25 hover:shadow-emerald-500/40 transition-all duration-300 hover:scale-[1.02]"
          >
            Back to Learning
          </button>
        )}
      </div>
    </div>
  );
}
export default QuizSection;
