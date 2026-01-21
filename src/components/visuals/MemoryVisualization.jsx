import { useState } from 'react';

function MemoryVisualization() {
  const [activeExample, setActiveExample] = useState('value');

  return (
    <div className="interactive-diagram">
      <h3 className="text-xl font-bold text-white mb-4 text-center flex items-center justify-center gap-3">
        <span className="w-8 h-8 rounded-lg bg-gradient-to-br from-pink-500 to-purple-500 flex items-center justify-center text-sm">
          💾
        </span>
        Stack vs Heap Memory
      </h3>

      <div className="flex gap-4 mb-6 justify-center">
        <button
          onClick={() => setActiveExample('value')}
          className={`px-6 py-2 rounded-lg font-semibold transition-all duration-300 ${
            activeExample === 'value'
              ? 'bg-gradient-to-r from-cyan-500 to-blue-500 text-white shadow-lg shadow-cyan-500/25'
              : 'bg-white/5 text-slate-400 border border-white/10 hover:border-cyan-500/50'
          }`}
        >
          Value Type Example
        </button>
        <button
          onClick={() => setActiveExample('reference')}
          className={`px-6 py-2 rounded-lg font-semibold transition-all duration-300 ${
            activeExample === 'reference'
              ? 'bg-gradient-to-r from-cyan-500 to-blue-500 text-white shadow-lg shadow-cyan-500/25'
              : 'bg-white/5 text-slate-400 border border-white/10 hover:border-cyan-500/50'
          }`}
        >
          Reference Type Example
        </button>
      </div>

      {activeExample === 'value' ? (
        <div className="grid md:grid-cols-2 gap-6">
          <div className="space-y-4">
            <div className="code-block text-sm">
              <pre>{`int x = 5;
int y = x;
y = 10;

// x is still 5!
// y is now 10`}</pre>
            </div>
          </div>
          <div className="space-y-4">
            <div className="font-semibold text-slate-300 mb-2">Stack Memory</div>
            <div className="memory-block stack-block animate-fade-in">
              <div>Variable: x</div>
              <div className="text-2xl mt-2">Value: 5</div>
            </div>
            <div className="memory-block stack-block animate-fade-in stagger-1">
              <div>Variable: y</div>
              <div className="text-2xl mt-2">Value: 10</div>
              <div className="text-xs mt-2 opacity-75">(Independent copy)</div>
            </div>
          </div>
        </div>
      ) : (
        <div className="grid md:grid-cols-2 gap-6">
          <div className="space-y-4">
            <div className="code-block text-sm">
              <pre>{`int[] arr1 = {1, 2, 3};
int[] arr2 = arr1;
arr2[0] = 99;

// arr1[0] is now 99!
// Both point to same array`}</pre>
            </div>
          </div>
          <div className="space-y-4">
            <div className="font-semibold text-slate-300 mb-2">Stack Memory</div>
            <div className="memory-block stack-block animate-fade-in">
              <div>Variable: arr1</div>
              <div className="text-sm mt-2 opacity-75">→ Points to Heap</div>
            </div>
            <div className="memory-block stack-block animate-fade-in stagger-1">
              <div>Variable: arr2</div>
              <div className="text-sm mt-2 opacity-75">→ Points to Heap</div>
            </div>
            <div className="font-semibold text-slate-300 mb-2 mt-6">Heap Memory</div>
            <div className="memory-block heap-block animate-fade-in stagger-2">
              <div>Array Object</div>
              <div className="text-2xl mt-2">[99, 2, 3]</div>
              <div className="text-xs mt-2 opacity-75">(Both variables share this)</div>
            </div>
          </div>
        </div>
      )}

      <div className="mt-6 grid md:grid-cols-2 gap-4">
        <div className="p-4 bg-pink-500/10 rounded-xl border border-pink-500/20">
          <div className="font-semibold text-pink-400 mb-2 flex items-center gap-2">
            <div className="w-3 h-3 rounded-full bg-pink-500"></div>
            Stack
          </div>
          <ul className="text-sm text-slate-300 space-y-1">
            <li>• Fast allocation/deallocation</li>
            <li>• Value types stored here</li>
            <li>• Fixed size, limited space</li>
            <li>• Automatic memory management</li>
          </ul>
        </div>
        <div className="p-4 bg-purple-500/10 rounded-xl border border-purple-500/20">
          <div className="font-semibold text-purple-400 mb-2 flex items-center gap-2">
            <div className="w-3 h-3 rounded-full bg-purple-500"></div>
            Heap
          </div>
          <ul className="text-sm text-slate-300 space-y-1">
            <li>• Slower allocation</li>
            <li>• Objects/reference types here</li>
            <li>• Dynamic size, larger space</li>
            <li>• Garbage Collector manages</li>
          </ul>
        </div>
      </div>
    </div>
  );
}
export default MemoryVisualization;
