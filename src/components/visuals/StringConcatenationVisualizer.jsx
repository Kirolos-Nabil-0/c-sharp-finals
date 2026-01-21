import { useState } from 'react';

function StringConcatenationVisualizer() {
  const [example, setExample] = useState(1);

  const examples = [
    {
      code: '2 + 2 + "WELCOME"',
      steps: [
        { expr: '2 + 2', result: '4', type: 'math' },
        { expr: '4 + "WELCOME"', result: '"4WELCOME"', type: 'concat' },
      ],
      final: '"4WELCOME"',
    },
    {
      code: '"WELCOME" + 2 + 2',
      steps: [
        { expr: '"WELCOME" + 2', result: '"WELCOME2"', type: 'concat' },
        { expr: '"WELCOME2" + 2', result: '"WELCOME22"', type: 'concat' },
      ],
      final: '"WELCOME22"',
    },
  ];

  const current = examples[example - 1];

  return (
    <div className="interactive-diagram">
      <h3 className="text-xl font-bold text-white mb-4 text-center flex items-center justify-center gap-3">
        <span className="w-8 h-8 rounded-lg bg-gradient-to-br from-rose-500 to-orange-500 flex items-center justify-center text-sm">
          ⚠️
        </span>
        String Concatenation: The #1 Trap!
      </h3>

      <div className="flex gap-4 mb-6 justify-center">
        <button
          onClick={() => setExample(1)}
          className={`px-6 py-2 rounded-lg font-semibold transition-all duration-300 ${
            example === 1
              ? 'bg-gradient-to-r from-cyan-500 to-blue-500 text-white shadow-lg shadow-cyan-500/25'
              : 'bg-white/5 text-slate-400 border border-white/10 hover:border-cyan-500/50'
          }`}
        >
          Example 1
        </button>
        <button
          onClick={() => setExample(2)}
          className={`px-6 py-2 rounded-lg font-semibold transition-all duration-300 ${
            example === 2
              ? 'bg-gradient-to-r from-cyan-500 to-blue-500 text-white shadow-lg shadow-cyan-500/25'
              : 'bg-white/5 text-slate-400 border border-white/10 hover:border-cyan-500/50'
          }`}
        >
          Example 2
        </button>
      </div>

      <div className="code-block mb-6 text-center">
        <pre>string result = {current.code};</pre>
      </div>

      <div className="space-y-4">
        {current.steps.map((step, idx) => (
          <div key={idx} className="animate-fade-in" style={{ animationDelay: `${idx * 0.2}s` }}>
            <div className="flex items-center gap-4">
              <div className="flex-1">
                <div
                  className={`p-4 rounded-xl border ${
                    step.type === 'math'
                      ? 'bg-emerald-500/10 border-emerald-500/30'
                      : 'bg-orange-500/10 border-orange-500/30'
                  }`}
                >
                  <div
                    className={`font-mono font-semibold ${
                      step.type === 'math' ? 'text-emerald-400' : 'text-orange-400'
                    }`}
                  >
                    {step.expr}
                  </div>
                  <div
                    className={`text-xs mt-1 uppercase font-bold ${
                      step.type === 'math' ? 'text-emerald-500/70' : 'text-orange-500/70'
                    }`}
                  >
                    {step.type === 'math' ? '🧮 Math Operation' : '🔗 String Concatenation'}
                  </div>
                </div>
              </div>
              <div className="text-3xl text-slate-600">→</div>
              <div className="flex-1">
                <div className="p-4 bg-cyan-500/10 border border-cyan-500/30 rounded-xl font-mono font-bold text-center text-cyan-400">
                  {step.result}
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-8 text-center">
        <div className="inline-block p-6 bg-gradient-to-br from-purple-500 to-pink-500 text-white rounded-2xl shadow-xl shadow-purple-500/25">
          <div className="text-sm uppercase font-bold mb-2 opacity-80">Final Result</div>
          <div className="text-3xl font-bold">{current.final}</div>
        </div>
      </div>

      <div className="mt-6 p-4 bg-rose-500/10 rounded-xl border-l-4 border-rose-500">
        <p className="text-sm text-slate-300">
          <strong className="text-rose-400">🎯 Exam Trap:</strong> Once a string appears in the
          expression, EVERYTHING after it becomes string concatenation! Math only happens BEFORE
          the first string.
        </p>
      </div>
    </div>
  );
}
export default StringConcatenationVisualizer;
