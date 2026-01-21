import { useState } from 'react';

function ListOperationsVisualization() {
  const [list, setList] = useState([5, 1, 4, 2]);
  const [operation, setOperation] = useState(null);
  const [highlightIndex, setHighlightIndex] = useState(null);
  const [message, setMessage] = useState('Click an operation to see it in action!');
  const [isAnimating, setIsAnimating] = useState(false);

  const reset = () => {
    setList([5, 1, 4, 2]);
    setOperation(null);
    setHighlightIndex(null);
    setMessage('Click an operation to see it in action!');
    setIsAnimating(false);
  };

  const handleAdd = async () => {
    if (isAnimating) return;
    setIsAnimating(true);
    setOperation('add');

    setMessage('Adding element 3 to the list...');
    await new Promise(r => setTimeout(r, 500));

    setList(prev => [...prev, 3]);
    setHighlightIndex(list.length);
    setMessage(`list.Add(3) → Count is now ${list.length + 1}`);

    await new Promise(r => setTimeout(r, 1000));
    setHighlightIndex(null);
    setIsAnimating(false);
  };

  const handleSort = async () => {
    if (isAnimating) return;
    setIsAnimating(true);
    setOperation('sort');

    setMessage('Sorting the list...');

    // Animate sorting
    const sorted = [...list].sort((a, b) => a - b);

    for (let i = 0; i < sorted.length; i++) {
      await new Promise(r => setTimeout(r, 300));
      setHighlightIndex(i);
      const partial = [...sorted.slice(0, i + 1), ...list.slice(i + 1)];
      setList(sorted);
    }

    setMessage('list.Sort() → Elements sorted in ascending order!');
    await new Promise(r => setTimeout(r, 500));
    setHighlightIndex(null);
    setIsAnimating(false);
  };

  const handleIndex = async (index) => {
    if (isAnimating) return;
    setIsAnimating(true);
    setOperation('index');

    setHighlightIndex(index);
    setMessage(`list[${index}] → Returns ${list[index]}`);

    await new Promise(r => setTimeout(r, 1500));
    setIsAnimating(false);
  };

  const handleCount = async () => {
    if (isAnimating) return;
    setIsAnimating(true);
    setOperation('count');

    setMessage(`list.Count → ${list.length} elements in the list`);

    // Flash all elements
    for (let i = 0; i < list.length; i++) {
      setHighlightIndex(i);
      await new Promise(r => setTimeout(r, 200));
    }

    setHighlightIndex(null);
    await new Promise(r => setTimeout(r, 500));
    setIsAnimating(false);
  };

  return (
    <div className="interactive-diagram">
      <h3 className="text-xl font-bold text-white mb-6 text-center flex items-center justify-center gap-3">
        <span className="w-10 h-10 rounded-xl bg-gradient-to-br from-emerald-500 to-teal-600 flex items-center justify-center text-lg shadow-lg shadow-emerald-500/30">
          📋
        </span>
        List&lt;T&gt; Operations
      </h3>

      <div className="grid lg:grid-cols-2 gap-8">
        {/* Visual Section */}
        <div className="space-y-6">
          {/* List Visual */}
          <div className="flex flex-col items-center gap-4">
            <div className="text-sm text-slate-400 font-mono">List&lt;int&gt;</div>
            <div className="flex gap-3 flex-wrap justify-center">
              {list.map((value, index) => (
                <div
                  key={`${index}-${value}`}
                  onClick={() => handleIndex(index)}
                  className={`
                    relative w-16 h-16 rounded-xl flex flex-col items-center justify-center
                    cursor-pointer transition-all duration-300 border-2
                    ${highlightIndex === index
                      ? 'bg-gradient-to-br from-cyan-500/30 to-blue-500/30 border-cyan-400 scale-110 shadow-lg shadow-cyan-500/30'
                      : 'bg-white/5 border-white/20 hover:border-cyan-500/50 hover:scale-105'
                    }
                  `}
                >
                  <span className="text-xl font-bold text-white">{value}</span>
                  <span className="text-xs text-slate-500 font-mono">[{index}]</span>
                </div>
              ))}
            </div>
          </div>

          {/* Count Badge */}
          <div className="flex justify-center">
            <div className="px-6 py-3 bg-emerald-500/10 rounded-xl border border-emerald-500/30">
              <span className="text-emerald-400 font-semibold">Count: </span>
              <span className="text-white font-bold text-xl">{list.length}</span>
            </div>
          </div>

          {/* Message */}
          <div className="p-4 bg-white/5 rounded-xl border border-white/10 text-center">
            <p className="text-slate-300">{message}</p>
          </div>

          {/* Operation Buttons */}
          <div className="flex flex-wrap gap-3 justify-center">
            <button
              onClick={handleAdd}
              disabled={isAnimating}
              className={`
                px-5 py-3 rounded-xl font-semibold transition-all duration-300 border
                ${isAnimating
                  ? 'opacity-50 cursor-not-allowed bg-white/10 text-slate-500'
                  : 'bg-gradient-to-r from-emerald-500/20 to-teal-500/20 border-emerald-500/30 text-emerald-400 hover:scale-105 hover:shadow-lg hover:shadow-emerald-500/20'
                }
              `}
            >
              Add(3)
            </button>
            <button
              onClick={handleSort}
              disabled={isAnimating}
              className={`
                px-5 py-3 rounded-xl font-semibold transition-all duration-300 border
                ${isAnimating
                  ? 'opacity-50 cursor-not-allowed bg-white/10 text-slate-500'
                  : 'bg-gradient-to-r from-purple-500/20 to-pink-500/20 border-purple-500/30 text-purple-400 hover:scale-105 hover:shadow-lg hover:shadow-purple-500/20'
                }
              `}
            >
              Sort()
            </button>
            <button
              onClick={handleCount}
              disabled={isAnimating}
              className={`
                px-5 py-3 rounded-xl font-semibold transition-all duration-300 border
                ${isAnimating
                  ? 'opacity-50 cursor-not-allowed bg-white/10 text-slate-500'
                  : 'bg-gradient-to-r from-cyan-500/20 to-blue-500/20 border-cyan-500/30 text-cyan-400 hover:scale-105 hover:shadow-lg hover:shadow-cyan-500/20'
                }
              `}
            >
              Count
            </button>
            <button
              onClick={reset}
              className="px-5 py-3 rounded-xl font-semibold bg-white/10 text-slate-400 hover:bg-white/20 transition-all"
            >
              Reset
            </button>
          </div>
        </div>

        {/* Code & Info Section */}
        <div className="space-y-4">
          <div className="text-sm text-slate-400 font-semibold uppercase tracking-wider">
            Exam Question Pattern
          </div>

          <div className="code-block text-sm">
            <pre>{`var list = new List<int> { 5, 1, 4, 2 };
list.Sort();                // [1, 2, 4, 5]
Console.WriteLine(list[2]); // Output: 4`}</pre>
          </div>

          <div className="p-4 bg-amber-500/10 rounded-xl border border-amber-500/20">
            <div className="flex items-center gap-2 text-amber-400 font-semibold mb-2">
              <span>🎯</span> This Exact Question Appears!
            </div>
            <p className="text-sm text-slate-300 mb-3">
              After <code className="text-cyan-300 bg-cyan-500/10 px-1 rounded">Sort()</code>, the list becomes [1, 2, 4, 5].
            </p>
            <p className="text-sm text-slate-300">
              <code className="text-cyan-300 bg-cyan-500/10 px-1 rounded">list[2]</code> = <span className="text-emerald-400 font-bold">4</span> (0-based indexing!)
            </p>
          </div>

          {/* Quick Reference */}
          <div className="space-y-3">
            <div className="text-sm text-slate-400 font-semibold">Quick Reference</div>
            <div className="grid grid-cols-2 gap-3">
              <div className="p-3 bg-emerald-500/10 rounded-lg border border-emerald-500/20">
                <code className="text-emerald-400 text-sm">Add(item)</code>
                <p className="text-xs text-slate-400 mt-1">Adds to end</p>
              </div>
              <div className="p-3 bg-purple-500/10 rounded-lg border border-purple-500/20">
                <code className="text-purple-400 text-sm">Sort()</code>
                <p className="text-xs text-slate-400 mt-1">Sorts ascending</p>
              </div>
              <div className="p-3 bg-cyan-500/10 rounded-lg border border-cyan-500/20">
                <code className="text-cyan-400 text-sm">Count</code>
                <p className="text-xs text-slate-400 mt-1">Element count</p>
              </div>
              <div className="p-3 bg-pink-500/10 rounded-lg border border-pink-500/20">
                <code className="text-pink-400 text-sm">list[i]</code>
                <p className="text-xs text-slate-400 mt-1">Access by index</p>
              </div>
            </div>
          </div>

          {/* vs Array */}
          <div className="p-4 bg-white/5 rounded-xl border border-white/10">
            <div className="text-slate-300 font-semibold mb-2">List vs Array</div>
            <div className="text-sm space-y-2">
              <div className="flex items-center gap-2">
                <span className="text-emerald-400">✓</span>
                <span className="text-slate-400">List: Dynamic size (Add/Remove)</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-rose-400">✗</span>
                <span className="text-slate-400">Array: Fixed size at creation</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ListOperationsVisualization;
