import { useState } from 'react';

function DotNetFlowDiagram({ nodes, comparisons }) {
  const [activeNode, setActiveNode] = useState(null);
  const [showComparison, setShowComparison] = useState(false);

  return (
    <div className="interactive-diagram">
      <h3 className="text-2xl font-bold text-white mb-2 text-center flex items-center justify-center gap-3">
        <span className="w-10 h-10 rounded-xl bg-gradient-to-br from-cyan-500 to-purple-500 flex items-center justify-center text-lg">
          🚀
        </span>
        The .NET Execution Journey
      </h3>
      <p className="text-center text-slate-400 mb-6">Click on each component to explore!</p>

      <div className="flex flex-col items-center gap-4 py-4">
        {nodes.map((node, index) => (
          <div key={node.id} className="w-full max-w-2xl">
            <div
              className={`dotnet-node bg-gradient-to-r ${node.color} text-white clickable ${activeNode === node.id ? 'active' : ''}`}
              onClick={() => setActiveNode(activeNode === node.id ? null : node.id)}
            >
              <div className="text-center">
                <div className="text-xl font-bold mb-1">{node.name}</div>
                <div className="text-sm opacity-90">{node.subtitle}</div>
                {node.subComponents && (
                  <div className="flex gap-2 mt-3 justify-center flex-wrap">
                    {node.subComponents.map((sub, idx) => (
                      <div key={idx} className="bg-white/20 px-2 py-1 rounded text-xs">
                        {sub}
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>

            {activeNode === node.id && (
              <div className="node-detail animate-fade-in">
                <p className="text-slate-300 mb-3">{node.details}</p>
                <div className="p-3 bg-amber-500/10 rounded-lg border-l-4 border-amber-500">
                  <p className="text-sm font-semibold text-amber-400">🎯 Exam Tip:</p>
                  <p className="text-sm text-slate-300">{node.examTip}</p>
                </div>
              </div>
            )}

            {index < nodes.length - 1 && (
              <div className="connection-line animate-pulse">↓</div>
            )}
          </div>
        ))}
      </div>

      <div className="mt-8 p-6 bg-gradient-to-r from-cyan-500/10 to-purple-500/10 rounded-xl border border-cyan-500/20">
        <h4 className="font-bold text-lg text-white mb-2 flex items-center gap-2">
          <svg className="w-5 h-5 text-cyan-400" fill="currentColor" viewBox="0 0 20 20">
            <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd" />
          </svg>
          Key Insight
        </h4>
        <p className="text-slate-300 leading-relaxed">
          C# code is compiled <strong className="text-cyan-400">twice</strong>! First to IL (portable bytecode), then JIT compiles IL to native machine code at runtime for your specific CPU. This two-step process gives you both <strong className="text-emerald-400">portability</strong> (IL works anywhere) and <strong className="text-purple-400">performance</strong> (optimized machine code).
        </p>
      </div>

      {/* CTS vs CLS Comparison */}
      <div className="mt-8">
        <button
          onClick={() => setShowComparison(!showComparison)}
          className="w-full px-6 py-4 bg-gradient-to-r from-purple-500 to-pink-500 text-white rounded-xl font-bold text-lg shadow-lg shadow-purple-500/25 hover:shadow-purple-500/40 transition-all duration-300 hover:scale-[1.02]"
        >
          {showComparison ? '▼' : '▶'} CTS vs CLS - The Most Asked Question!
        </button>

        {showComparison && (
          <div className="comparison-grid mt-6 animate-fade-in">
            {comparisons.map((comp, idx) => (
              <div key={idx} className="comparison-card">
                <div className="text-3xl font-bold mb-2 text-white">{comp.term}</div>
                <div className="text-lg font-semibold mb-3 text-slate-300">{comp.fullName}</div>
                <div className="mb-4 text-slate-400">{comp.description}</div>
                <div className="p-3 bg-white/5 rounded-lg mb-3 border border-white/10">
                  <div className="text-sm font-semibold mb-1 text-cyan-400">Example:</div>
                  <div className="text-sm text-slate-300">{comp.example}</div>
                </div>
                <div className="flex items-center gap-2">
                  <div className="flex-1 bg-white/10 h-2 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-gradient-to-r from-amber-400 to-orange-500 transition-all duration-1000"
                      style={{ width: `${comp.examFrequency}%` }}
                    ></div>
                  </div>
                  <span className="text-sm font-bold text-amber-400">{comp.examFrequency}%</span>
                </div>
                <div className="text-xs mt-1 text-slate-500">Exam Frequency</div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
export default DotNetFlowDiagram;
