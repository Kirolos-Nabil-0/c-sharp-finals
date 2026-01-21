import { useState } from 'react';

function LoopFlowDiagram() {
  const [loopType, setLoopType] = useState('do-while');

  return (
    <div className="interactive-diagram">
      <h3 className="text-xl font-bold text-white mb-4 text-center flex items-center justify-center gap-3">
        <span className="w-8 h-8 rounded-lg bg-gradient-to-br from-amber-500 to-orange-500 flex items-center justify-center text-sm">
          🔄
        </span>
        Loop Flow Comparison
      </h3>

      <div className="flex gap-4 mb-6 justify-center flex-wrap">
        <button
          onClick={() => setLoopType('while')}
          className={`px-6 py-2 rounded-lg font-semibold transition-all duration-300 ${
            loopType === 'while'
              ? 'bg-gradient-to-r from-cyan-500 to-blue-500 text-white shadow-lg shadow-cyan-500/25'
              : 'bg-white/5 text-slate-400 border border-white/10 hover:border-cyan-500/50'
          }`}
        >
          while Loop
        </button>
        <button
          onClick={() => setLoopType('do-while')}
          className={`px-6 py-2 rounded-lg font-semibold transition-all duration-300 ${
            loopType === 'do-while'
              ? 'bg-gradient-to-r from-cyan-500 to-blue-500 text-white shadow-lg shadow-cyan-500/25'
              : 'bg-white/5 text-slate-400 border border-white/10 hover:border-cyan-500/50'
          }`}
        >
          do-while Loop
        </button>
      </div>

      {loopType === 'while' ? (
        <div className="loop-flow-diagram animate-fade-in">
          <div className="flow-box flow-start">START</div>
          <div className="arrow-down">↓</div>
          <div className="flow-box flow-condition">Check Condition</div>
          <div className="grid grid-cols-2 gap-8 mt-4">
            <div>
              <div className="text-center font-bold text-emerald-400 mb-2">TRUE ✓</div>
              <div className="arrow-down">↓</div>
              <div className="flow-box flow-action">Execute Code Block</div>
              <div className="arrow-down">↓</div>
              <div className="text-center text-slate-500">↻ Back to Condition</div>
            </div>
            <div>
              <div className="text-center font-bold text-rose-400 mb-2">FALSE ✗</div>
              <div className="arrow-down">↓</div>
              <div className="flow-box flow-end">END (Skip Loop)</div>
            </div>
          </div>
          <div className="mt-6 p-4 bg-cyan-500/10 rounded-xl border border-cyan-500/20 text-center">
            <strong className="text-cyan-400">while loop:</strong>{' '}
            <span className="text-slate-300">Checks condition BEFORE execution. May run 0 or more times.</span>
          </div>
        </div>
      ) : (
        <div className="loop-flow-diagram animate-fade-in">
          <div className="flow-box flow-start">START</div>
          <div className="arrow-down">↓</div>
          <div className="flow-box flow-action">Execute Code Block</div>
          <div className="text-center my-4 text-lg font-bold text-amber-400">
            ⚠️ ALWAYS RUNS AT LEAST ONCE
          </div>
          <div className="arrow-down">↓</div>
          <div className="flow-box flow-condition">Check Condition</div>
          <div className="grid grid-cols-2 gap-8 mt-4">
            <div>
              <div className="text-center font-bold text-emerald-400 mb-2">TRUE ✓</div>
              <div className="arrow-down">↓</div>
              <div className="text-center text-slate-500">↻ Back to Code Block</div>
            </div>
            <div>
              <div className="text-center font-bold text-rose-400 mb-2">FALSE ✗</div>
              <div className="arrow-down">↓</div>
              <div className="flow-box flow-end">END</div>
            </div>
          </div>
          <div className="mt-6 p-4 bg-amber-500/10 rounded-xl border-2 border-amber-500/30 text-center">
            <strong className="text-amber-400">🎯 EXAM ANSWER:</strong>{' '}
            <span className="text-slate-300">do-while loop checks condition AFTER execution. Always runs at least once!</span>
          </div>
        </div>
      )}
    </div>
  );
}
export default LoopFlowDiagram;
