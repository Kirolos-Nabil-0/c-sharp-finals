import { useEffect, useState } from 'react';

function NumericTypesBars({ data }) {
  const [animate, setAnimate] = useState(false);

  useEffect(() => {
    setTimeout(() => setAnimate(true), 100);
  }, []);

  return (
    <div className="interactive-diagram">
      <h3 className="text-xl font-bold text-white mb-4 text-center flex items-center justify-center gap-3">
        <span className="w-8 h-8 rounded-lg bg-gradient-to-br from-cyan-500 to-blue-500 flex items-center justify-center text-sm">
          #
        </span>
        Numeric Types Overview
      </h3>
      <div className="space-y-4">
        {data.map((type, idx) => (
          <div key={idx} className="animate-fade-in" style={{ animationDelay: `${idx * 0.1}s` }}>
            <div className="flex justify-between mb-2">
              <div className="font-bold text-white">
                {type.name} <span className="text-sm text-slate-400">({type.bits}-bit)</span>
              </div>
              <div className="text-sm text-slate-400">{type.range}</div>
            </div>
            <div className="numeric-bar">
              <div
                className="numeric-bar-fill"
                style={{ width: animate ? `${type.usage}%` : '0%' }}
              >
                {type.usage}%
              </div>
            </div>
          </div>
        ))}
      </div>
      <div className="mt-4 p-4 bg-emerald-500/10 rounded-xl border border-emerald-500/20">
        <p className="text-sm text-slate-300">
          <strong className="text-emerald-400">💰 For Money:</strong> Always use{' '}
          <code className="bg-emerald-500/20 px-2 py-1 rounded text-emerald-400">decimal</code>{' '}
          (128-bit) - most precise for financial calculations!
        </p>
      </div>
    </div>
  );
}
export default NumericTypesBars;
