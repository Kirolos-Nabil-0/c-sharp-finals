import { useState, useEffect } from 'react';

function ArraySwapVisualization() {
  const [array, setArray] = useState([5, 10, 15, 20]);
  const [selectedIndices, setSelectedIndices] = useState([]);
  const [swapPhase, setSwapPhase] = useState('idle'); // idle, selecting, step1, step2, step3, complete
  const [tempValue, setTempValue] = useState(null);
  const [highlightedLine, setHighlightedLine] = useState(null);
  const [message, setMessage] = useState('Click two array boxes to swap them');

  const resetDemo = () => {
    setArray([5, 10, 15, 20]);
    setSelectedIndices([]);
    setSwapPhase('idle');
    setTempValue(null);
    setHighlightedLine(null);
    setMessage('Click two array boxes to swap them');
  };

  const handleBoxClick = (index) => {
    if (swapPhase !== 'idle' && swapPhase !== 'selecting') return;

    if (selectedIndices.includes(index)) {
      setSelectedIndices(selectedIndices.filter(i => i !== index));
      return;
    }

    const newSelected = [...selectedIndices, index];
    setSelectedIndices(newSelected);
    setSwapPhase('selecting');

    if (newSelected.length === 2) {
      startSwapAnimation(newSelected[0], newSelected[1]);
    }
  };

  const startSwapAnimation = async (idx1, idx2) => {
    const val1 = array[idx1];
    const val2 = array[idx2];

    // Step 1: temp = arr[index1]
    setSwapPhase('step1');
    setHighlightedLine(1);
    setTempValue(val1);
    setMessage(`Step 1: temp = arr[${idx1}] → temp stores ${val1}`);

    await new Promise(r => setTimeout(r, 1500));

    // Step 2: arr[index1] = arr[index2]
    setSwapPhase('step2');
    setHighlightedLine(2);
    const newArray1 = [...array];
    newArray1[idx1] = val2;
    setArray(newArray1);
    setMessage(`Step 2: arr[${idx1}] = arr[${idx2}] → arr[${idx1}] becomes ${val2}`);

    await new Promise(r => setTimeout(r, 1500));

    // Step 3: arr[index2] = temp
    setSwapPhase('step3');
    setHighlightedLine(3);
    const newArray2 = [...newArray1];
    newArray2[idx2] = val1;
    setArray(newArray2);
    setMessage(`Step 3: arr[${idx2}] = temp → arr[${idx2}] becomes ${val1}`);

    await new Promise(r => setTimeout(r, 1500));

    // Complete
    setSwapPhase('complete');
    setHighlightedLine(null);
    setTempValue(null);
    setMessage('Swap complete! Click "Reset" to try again');
  };

  const getBoxStyle = (index) => {
    const isSelected = selectedIndices.includes(index);
    const isSource = selectedIndices[0] === index;
    const isTarget = selectedIndices[1] === index;

    let baseStyle = 'relative w-20 h-20 rounded-2xl flex items-center justify-center text-2xl font-bold transition-all duration-500 cursor-pointer border-2 ';

    if (swapPhase === 'step1' && isSource) {
      baseStyle += 'bg-amber-500/30 border-amber-400 text-amber-300 scale-110 shadow-lg shadow-amber-500/30 ';
    } else if (swapPhase === 'step2' && isSource) {
      baseStyle += 'bg-emerald-500/30 border-emerald-400 text-emerald-300 animate-pulse ';
    } else if (swapPhase === 'step2' && isTarget) {
      baseStyle += 'bg-cyan-500/30 border-cyan-400 text-cyan-300 scale-110 shadow-lg shadow-cyan-500/30 ';
    } else if (swapPhase === 'step3' && isTarget) {
      baseStyle += 'bg-purple-500/30 border-purple-400 text-purple-300 scale-110 shadow-lg shadow-purple-500/30 ';
    } else if (isSelected) {
      baseStyle += 'bg-cyan-500/20 border-cyan-400 text-cyan-300 scale-105 shadow-lg shadow-cyan-500/20 ';
    } else {
      baseStyle += 'bg-white/5 border-white/20 text-slate-200 hover:border-cyan-500/50 hover:bg-cyan-500/10 hover:scale-105 ';
    }

    return baseStyle;
  };

  return (
    <div className="interactive-diagram">
      <h3 className="text-xl font-bold text-white mb-6 text-center flex items-center justify-center gap-3">
        <span className="w-10 h-10 rounded-xl bg-gradient-to-br from-cyan-500 to-blue-600 flex items-center justify-center text-lg shadow-lg shadow-cyan-500/30">
          🔄
        </span>
        Interactive Array Swap
      </h3>

      <div className="grid lg:grid-cols-2 gap-8">
        {/* Visual Array Section */}
        <div className="space-y-6">
          {/* Array Boxes */}
          <div className="flex justify-center gap-4">
            {array.map((value, index) => (
              <div key={index} className="flex flex-col items-center gap-2">
                <div className="text-xs text-slate-500 font-mono">[{index}]</div>
                <div
                  onClick={() => handleBoxClick(index)}
                  className={getBoxStyle(index)}
                >
                  <span className="relative z-10">{value}</span>
                  {/* Glow effect */}
                  {selectedIndices.includes(index) && (
                    <div className="absolute inset-0 rounded-2xl bg-cyan-400/20 blur-xl animate-pulse" />
                  )}
                </div>
              </div>
            ))}
          </div>

          {/* Temp Variable Box */}
          <div className="flex justify-center">
            <div className={`
              relative px-6 py-4 rounded-2xl border-2 border-dashed transition-all duration-500
              ${tempValue !== null
                ? 'bg-amber-500/20 border-amber-400 shadow-lg shadow-amber-500/20'
                : 'bg-white/5 border-white/20 opacity-50'}
            `}>
              <div className="text-xs text-slate-400 mb-1 font-mono">temp</div>
              <div className={`text-2xl font-bold transition-all duration-300 ${tempValue !== null ? 'text-amber-300' : 'text-slate-600'}`}>
                {tempValue !== null ? tempValue : '?'}
              </div>
              {tempValue !== null && (
                <div className="absolute -top-1 -right-1 w-3 h-3 rounded-full bg-amber-400 animate-ping" />
              )}
            </div>
          </div>

          {/* Message Display */}
          <div className={`
            text-center p-4 rounded-xl border transition-all duration-300
            ${swapPhase === 'complete'
              ? 'bg-emerald-500/10 border-emerald-500/30 text-emerald-300'
              : 'bg-white/5 border-white/10 text-slate-300'}
          `}>
            <p className="font-medium">{message}</p>
          </div>

          {/* Control Buttons */}
          <div className="flex justify-center gap-4">
            <button
              onClick={resetDemo}
              className="px-6 py-3 rounded-xl bg-gradient-to-r from-slate-600 to-slate-700 text-white font-semibold hover:from-slate-500 hover:to-slate-600 transition-all duration-300 shadow-lg hover:shadow-xl hover:scale-105"
            >
              Reset
            </button>
          </div>
        </div>

        {/* Code Section */}
        <div className="space-y-4">
          <div className="text-sm text-slate-400 font-semibold uppercase tracking-wider">
            C# Swap Pattern
          </div>
          <div className="code-block relative overflow-hidden">
            <pre className="text-sm leading-relaxed">
              <code>
                <span className="text-slate-500">// The classic swap pattern</span>
                {'\n'}
                <span className={`block px-2 -mx-2 rounded transition-all duration-300 ${highlightedLine === 1 ? 'bg-amber-500/20 border-l-2 border-amber-400' : ''}`}>
                  <span className="text-purple-400">int</span> <span className="text-cyan-300">temp</span> = arr[index1];
                </span>
                <span className={`block px-2 -mx-2 rounded transition-all duration-300 ${highlightedLine === 2 ? 'bg-emerald-500/20 border-l-2 border-emerald-400' : ''}`}>
                  arr[index1] = arr[index2];
                </span>
                <span className={`block px-2 -mx-2 rounded transition-all duration-300 ${highlightedLine === 3 ? 'bg-purple-500/20 border-l-2 border-purple-400' : ''}`}>
                  arr[index2] = <span className="text-cyan-300">temp</span>;
                </span>
              </code>
            </pre>
          </div>

          {/* Step Indicators */}
          <div className="space-y-3">
            <div className={`flex items-center gap-3 p-3 rounded-lg transition-all duration-300 ${swapPhase === 'step1' ? 'bg-amber-500/10 border border-amber-500/30' : 'opacity-50'}`}>
              <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold ${swapPhase === 'step1' ? 'bg-amber-500 text-white' : 'bg-white/10 text-slate-500'}`}>1</div>
              <span className="text-sm text-slate-300">Save first value to temp</span>
            </div>
            <div className={`flex items-center gap-3 p-3 rounded-lg transition-all duration-300 ${swapPhase === 'step2' ? 'bg-emerald-500/10 border border-emerald-500/30' : 'opacity-50'}`}>
              <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold ${swapPhase === 'step2' ? 'bg-emerald-500 text-white' : 'bg-white/10 text-slate-500'}`}>2</div>
              <span className="text-sm text-slate-300">Copy second to first position</span>
            </div>
            <div className={`flex items-center gap-3 p-3 rounded-lg transition-all duration-300 ${swapPhase === 'step3' ? 'bg-purple-500/10 border border-purple-500/30' : 'opacity-50'}`}>
              <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold ${swapPhase === 'step3' ? 'bg-purple-500 text-white' : 'bg-white/10 text-slate-500'}`}>3</div>
              <span className="text-sm text-slate-300">Put temp into second position</span>
            </div>
          </div>

          {/* Exam Tip */}
          <div className="mt-4 p-4 bg-amber-500/10 rounded-xl border border-amber-500/20">
            <div className="flex items-center gap-2 text-amber-400 font-semibold mb-2">
              <span>🎯</span> Exam Pattern
            </div>
            <p className="text-sm text-slate-300">
              Without <code className="text-cyan-400 bg-cyan-500/10 px-1 rounded">temp</code>, you'd lose the first value when overwriting it. This 3-step pattern is the standard swap!
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ArraySwapVisualization;
