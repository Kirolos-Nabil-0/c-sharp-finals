import { useState } from 'react';

function ExceptionFlowVisualization() {
  const [inputValue, setInputValue] = useState('');
  const [flowState, setFlowState] = useState('idle'); // idle, trying, success, caught
  const [currentStep, setCurrentStep] = useState(0);
  const [resultMessage, setResultMessage] = useState('');
  const [isAnimating, setIsAnimating] = useState(false);

  const runDemo = async () => {
    if (isAnimating) return;
    setIsAnimating(true);
    setFlowState('trying');
    setCurrentStep(1);
    setResultMessage('');

    await new Promise(r => setTimeout(r, 800));

    const isValidNumber = !isNaN(parseFloat(inputValue)) && inputValue.trim() !== '';

    if (isValidNumber) {
      setCurrentStep(2);
      await new Promise(r => setTimeout(r, 600));
      setCurrentStep(3);
      setFlowState('success');
      setResultMessage(`Parsed successfully! Value: ${parseFloat(inputValue)}`);
    } else {
      setCurrentStep(4);
      setFlowState('caught');
      await new Promise(r => setTimeout(r, 600));
      setResultMessage('FormatException caught! Invalid input.');
    }

    setIsAnimating(false);
  };

  const reset = () => {
    setInputValue('');
    setFlowState('idle');
    setCurrentStep(0);
    setResultMessage('');
    setIsAnimating(false);
  };

  return (
    <div className="interactive-diagram">
      <h3 className="text-xl font-bold text-white mb-6 text-center flex items-center justify-center gap-3">
        <span className="w-10 h-10 rounded-xl bg-gradient-to-br from-rose-500 to-orange-600 flex items-center justify-center text-lg shadow-lg shadow-rose-500/30">
          ⚠️
        </span>
        Exception Handling Flow
      </h3>

      <div className="grid lg:grid-cols-2 gap-8">
        {/* Flow Diagram */}
        <div className="space-y-4">
          {/* Input Section */}
          <div className="p-4 bg-white/5 rounded-xl border border-white/20">
            <div className="text-sm text-slate-400 mb-2">Enter a value to parse:</div>
            <div className="flex gap-3">
              <input
                type="text"
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                placeholder="Try '123' or 'abc'"
                className="flex-1 px-4 py-3 bg-white/5 border border-white/20 rounded-xl text-white placeholder-slate-500 focus:border-cyan-500 focus:outline-none transition-all"
              />
              <button
                onClick={runDemo}
                disabled={isAnimating}
                className={`px-6 py-3 rounded-xl font-semibold transition-all ${
                  isAnimating
                    ? 'bg-white/10 text-slate-500 cursor-not-allowed'
                    : 'bg-gradient-to-r from-cyan-500 to-blue-500 text-white hover:shadow-lg'
                }`}
              >
                Parse
              </button>
            </div>
          </div>

          {/* Flow Visualization */}
          <div className="relative p-6 bg-gradient-to-br from-slate-900/50 to-slate-800/50 rounded-2xl border border-white/10">
            {/* TRY Block */}
            <div className={`
              p-4 rounded-xl border-2 mb-4 transition-all duration-500
              ${currentStep === 1 || currentStep === 2
                ? 'bg-cyan-500/10 border-cyan-500/50 shadow-lg shadow-cyan-500/20'
                : 'bg-white/5 border-white/10'}
            `}>
              <div className="text-cyan-400 font-bold mb-2 flex items-center gap-2">
                <span className="w-6 h-6 rounded-full bg-cyan-500/20 flex items-center justify-center text-xs">1</span>
                try
              </div>
              <div className={`p-3 rounded-lg ${currentStep === 2 ? 'bg-white/10' : ''}`}>
                <code className="text-sm text-slate-300">
                  double.Parse(input)
                </code>
                {currentStep === 2 && (
                  <div className="mt-2 text-emerald-400 text-sm animate-pulse">
                    ✓ Parsing...
                  </div>
                )}
              </div>
            </div>

            {/* Flow Arrow */}
            <div className="flex justify-center my-2">
              <div className={`text-2xl transition-colors duration-300 ${
                flowState === 'success' ? 'text-emerald-400' :
                flowState === 'caught' ? 'text-rose-400' : 'text-slate-500'
              }`}>
                ↓
              </div>
            </div>

            {/* Branch */}
            <div className="grid grid-cols-2 gap-4">
              {/* Success Path */}
              <div className={`
                p-4 rounded-xl border-2 transition-all duration-500
                ${flowState === 'success'
                  ? 'bg-emerald-500/10 border-emerald-500/50 shadow-lg shadow-emerald-500/20'
                  : 'bg-white/5 border-white/10 opacity-50'}
              `}>
                <div className="text-emerald-400 font-bold mb-2 text-sm">SUCCESS</div>
                <div className="text-sm text-slate-300">
                  Continue after try block
                </div>
                {flowState === 'success' && (
                  <div className="mt-2 text-emerald-400 text-xs">
                    ✓ No exception!
                  </div>
                )}
              </div>

              {/* Catch Path */}
              <div className={`
                p-4 rounded-xl border-2 transition-all duration-500
                ${flowState === 'caught' || currentStep === 4
                  ? 'bg-rose-500/10 border-rose-500/50 shadow-lg shadow-rose-500/20'
                  : 'bg-white/5 border-white/10 opacity-50'}
              `}>
                <div className="text-rose-400 font-bold mb-2 flex items-center gap-2">
                  <span className="w-6 h-6 rounded-full bg-rose-500/20 flex items-center justify-center text-xs">2</span>
                  catch
                </div>
                <code className="text-xs text-slate-300 block">
                  FormatException
                </code>
                {flowState === 'caught' && (
                  <div className="mt-2 text-rose-400 text-xs animate-pulse">
                    ⚡ Exception caught!
                  </div>
                )}
              </div>
            </div>

            {/* Result Message */}
            {resultMessage && (
              <div className={`
                mt-4 p-4 rounded-xl border animate-fade-in
                ${flowState === 'success'
                  ? 'bg-emerald-500/10 border-emerald-500/30 text-emerald-300'
                  : 'bg-rose-500/10 border-rose-500/30 text-rose-300'}
              `}>
                {resultMessage}
              </div>
            )}
          </div>

          <button
            onClick={reset}
            className="w-full py-2 rounded-lg bg-white/10 text-slate-400 hover:bg-white/20 transition-all text-sm"
          >
            Reset
          </button>
        </div>

        {/* Code & Info Section */}
        <div className="space-y-4">
          <div className="text-sm text-slate-400 font-semibold uppercase tracking-wider">
            Exam Pattern (Salary Problem)
          </div>

          <div className="code-block text-sm">
            <pre>{`try
{
    double hours = double.Parse(
        Console.ReadLine()
    );
    // Process valid input...
}
catch (FormatException)
{
    Console.WriteLine(
        "Invalid input! Please enter numeric values."
    );
}`}</pre>
          </div>

          {/* Exception Types */}
          <div className="space-y-3">
            <div className="text-sm text-slate-400 font-semibold">Common Exception Types</div>
            <div className="grid gap-2">
              <div className="p-3 bg-rose-500/10 rounded-lg border border-rose-500/20">
                <code className="text-rose-400 text-sm">FormatException</code>
                <p className="text-xs text-slate-400 mt-1">String cannot be parsed to number</p>
              </div>
              <div className="p-3 bg-amber-500/10 rounded-lg border border-amber-500/20">
                <code className="text-amber-400 text-sm">InvalidOperationException</code>
                <p className="text-xs text-slate-400 mt-1">Operation not valid for current state</p>
              </div>
              <div className="p-3 bg-purple-500/10 rounded-lg border border-purple-500/20">
                <code className="text-purple-400 text-sm">ArgumentException</code>
                <p className="text-xs text-slate-400 mt-1">Invalid argument passed to method</p>
              </div>
            </div>
          </div>

          {/* Throwing Exceptions */}
          <div className="p-4 bg-amber-500/10 rounded-xl border border-amber-500/20">
            <div className="flex items-center gap-2 text-amber-400 font-semibold mb-3">
              <span>🎯</span> LibraryBook Pattern
            </div>
            <div className="code-block text-sm bg-slate-900/50">
              <pre>{`// Throw for invalid operations
if (IsCheckedOut)
    throw new InvalidOperationException(
        "Book is already checked out."
    );`}</pre>
            </div>
          </div>

          {/* Key Points */}
          <div className="p-4 bg-white/5 rounded-xl border border-white/10">
            <div className="text-slate-300 font-semibold mb-2">Key Points</div>
            <ul className="text-sm text-slate-400 space-y-2">
              <li className="flex items-start gap-2">
                <span className="text-cyan-400">•</span>
                <span><code className="text-cyan-300">try</code> wraps code that might throw</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-rose-400">•</span>
                <span><code className="text-rose-300">catch</code> handles specific exception types</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-amber-400">•</span>
                <span><code className="text-amber-300">throw</code> creates a new exception</span>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ExceptionFlowVisualization;
