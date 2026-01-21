import { useState, useEffect } from 'react';

function JaggedArrayVisualization() {
  const [jaggedArray] = useState([
    [1, 2, 3, 99],
    [5, 6, 7],
    [8, 9, 10, 11, 12]
  ]);
  const [activeRow, setActiveRow] = useState(null);
  const [calculatingSum, setCalculatingSum] = useState(false);
  const [currentIndex, setCurrentIndex] = useState(-1);
  const [runningSum, setRunningSum] = useState(0);
  const [rowSums, setRowSums] = useState([null, null, null]);
  const [showAllSums, setShowAllSums] = useState(false);

  const calculateRowSum = async (rowIndex) => {
    if (calculatingSum) return;

    setCalculatingSum(true);
    setActiveRow(rowIndex);
    setCurrentIndex(-1);
    setRunningSum(0);
    setRowSums([null, null, null]);
    setShowAllSums(false);

    const row = jaggedArray[rowIndex];
    let sum = 0;

    for (let i = 0; i < row.length; i++) {
      setCurrentIndex(i);
      sum += row[i];
      setRunningSum(sum);
      await new Promise(r => setTimeout(r, 400));
    }

    const newSums = [...rowSums];
    newSums[rowIndex] = sum;
    setRowSums(newSums);

    await new Promise(r => setTimeout(r, 500));
    setCalculatingSum(false);
    setCurrentIndex(-1);
  };

  const calculateAllSums = async () => {
    if (calculatingSum) return;

    setCalculatingSum(true);
    setShowAllSums(false);
    const allSums = [];

    for (let rowIndex = 0; rowIndex < jaggedArray.length; rowIndex++) {
      setActiveRow(rowIndex);
      const row = jaggedArray[rowIndex];
      let sum = 0;

      for (let i = 0; i < row.length; i++) {
        setCurrentIndex(i);
        sum += row[i];
        setRunningSum(sum);
        await new Promise(r => setTimeout(r, 200));
      }

      allSums.push(sum);
      setRowSums([...allSums, ...Array(2 - rowIndex).fill(null)]);
      await new Promise(r => setTimeout(r, 300));
    }

    setShowAllSums(true);
    setCalculatingSum(false);
    setActiveRow(null);
    setCurrentIndex(-1);
  };

  const reset = () => {
    setActiveRow(null);
    setCurrentIndex(-1);
    setRunningSum(0);
    setRowSums([null, null, null]);
    setShowAllSums(false);
    setCalculatingSum(false);
  };

  const rowColors = [
    { bg: 'from-cyan-500/20 to-blue-500/20', border: 'border-cyan-500/30', text: 'text-cyan-400', glow: 'shadow-cyan-500/20' },
    { bg: 'from-purple-500/20 to-pink-500/20', border: 'border-purple-500/30', text: 'text-purple-400', glow: 'shadow-purple-500/20' },
    { bg: 'from-emerald-500/20 to-teal-500/20', border: 'border-emerald-500/30', text: 'text-emerald-400', glow: 'shadow-emerald-500/20' }
  ];

  return (
    <div className="interactive-diagram">
      <h3 className="text-xl font-bold text-white mb-6 text-center flex items-center justify-center gap-3">
        <span className="w-10 h-10 rounded-xl bg-gradient-to-br from-purple-500 to-pink-600 flex items-center justify-center text-lg shadow-lg shadow-purple-500/30">
          📊
        </span>
        Jagged Array Visualization
      </h3>

      <div className="mb-6 p-4 bg-white/5 rounded-xl border border-white/10">
        <p className="text-slate-300 text-center">
          A <span className="text-cyan-400 font-semibold">jagged array</span> is an array of arrays — each row can have a <span className="text-purple-400 font-semibold">different length</span>!
        </p>
      </div>

      <div className="grid lg:grid-cols-2 gap-8">
        {/* Visual Array */}
        <div className="space-y-6">
          {/* Jagged Array Rows */}
          <div className="space-y-4">
            {jaggedArray.map((row, rowIndex) => (
              <div key={rowIndex} className="flex items-center gap-4">
                {/* Row Label */}
                <div className={`w-20 text-right font-mono text-sm ${rowColors[rowIndex].text}`}>
                  Row {rowIndex}
                </div>

                {/* Array Cells */}
                <div className="flex gap-2 flex-wrap">
                  {row.map((value, colIndex) => (
                    <div
                      key={colIndex}
                      className={`
                        w-14 h-14 rounded-xl flex items-center justify-center font-bold text-lg
                        transition-all duration-300 border-2
                        ${activeRow === rowIndex && currentIndex === colIndex
                          ? `bg-gradient-to-br ${rowColors[rowIndex].bg} ${rowColors[rowIndex].border} ${rowColors[rowIndex].text} scale-110 shadow-lg ${rowColors[rowIndex].glow}`
                          : activeRow === rowIndex && currentIndex > colIndex
                          ? `bg-gradient-to-br ${rowColors[rowIndex].bg} ${rowColors[rowIndex].border} ${rowColors[rowIndex].text} opacity-60`
                          : 'bg-white/5 border-white/20 text-slate-300'
                        }
                      `}
                    >
                      {value}
                    </div>
                  ))}

                  {/* Row Sum Display */}
                  <div className={`
                    ml-2 px-4 h-14 rounded-xl flex items-center justify-center font-bold
                    transition-all duration-500 border-2
                    ${rowSums[rowIndex] !== null
                      ? `bg-gradient-to-r ${rowColors[rowIndex].bg} ${rowColors[rowIndex].border} ${rowColors[rowIndex].text} shadow-lg`
                      : 'bg-white/5 border-dashed border-white/20 text-slate-500'
                    }
                  `}>
                    {activeRow === rowIndex && calculatingSum ? (
                      <span className="animate-pulse">= {runningSum}</span>
                    ) : rowSums[rowIndex] !== null ? (
                      <span>= {rowSums[rowIndex]}</span>
                    ) : (
                      <span className="text-xs">sum?</span>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Control Buttons */}
          <div className="flex flex-wrap gap-3 justify-center">
            {jaggedArray.map((_, rowIndex) => (
              <button
                key={rowIndex}
                onClick={() => calculateRowSum(rowIndex)}
                disabled={calculatingSum}
                className={`
                  px-4 py-2 rounded-lg font-semibold text-sm
                  transition-all duration-300
                  ${calculatingSum
                    ? 'opacity-50 cursor-not-allowed bg-white/10 text-slate-500'
                    : `bg-gradient-to-r ${rowColors[rowIndex].bg} ${rowColors[rowIndex].border} ${rowColors[rowIndex].text} hover:scale-105 border`
                  }
                `}
              >
                Sum Row {rowIndex}
              </button>
            ))}
            <button
              onClick={calculateAllSums}
              disabled={calculatingSum}
              className={`
                px-4 py-2 rounded-lg font-semibold text-sm
                transition-all duration-300 border
                ${calculatingSum
                  ? 'opacity-50 cursor-not-allowed bg-white/10 text-slate-500'
                  : 'bg-gradient-to-r from-amber-500/20 to-orange-500/20 border-amber-500/30 text-amber-400 hover:scale-105'
                }
              `}
            >
              Sum All Rows
            </button>
            <button
              onClick={reset}
              className="px-4 py-2 rounded-lg font-semibold text-sm bg-white/10 text-slate-400 hover:bg-white/20 transition-all"
            >
              Reset
            </button>
          </div>

          {/* Final Result */}
          {showAllSums && (
            <div className="p-4 bg-gradient-to-r from-emerald-500/10 to-cyan-500/10 rounded-xl border border-emerald-500/30 animate-fade-in">
              <div className="text-center">
                <span className="text-emerald-400 font-bold">Row sums: </span>
                <span className="text-white font-mono">
                  {rowSums.filter(s => s !== null).join(', ')}
                </span>
              </div>
            </div>
          )}
        </div>

        {/* Code Section */}
        <div className="space-y-4">
          <div className="text-sm text-slate-400 font-semibold uppercase tracking-wider">
            C# Exam Template
          </div>
          <div className="code-block text-sm">
            <pre>{`int[][] jaggedArray = new int[][]
{
    new int[] {1, 2, 3, 99},
    new int[] {5, 6, 7},
    new int[] {8, 9, 10, 11, 12}
};

// Sum each row
for (int i = 0; i < jaggedArray.Length; i++)
{
    int rowSum = 0;
    for (int j = 0; j < jaggedArray[i].Length; j++)
        rowSum += jaggedArray[i][j];

    Console.Write(rowSum);
    if (i < jaggedArray.Length - 1)
        Console.Write(", ");
}`}</pre>
          </div>

          {/* Key Points */}
          <div className="space-y-3">
            <div className="p-3 bg-cyan-500/10 rounded-lg border border-cyan-500/20">
              <div className="text-cyan-400 font-semibold text-sm mb-1">Outer Loop</div>
              <p className="text-slate-300 text-sm">
                <code className="text-cyan-300 bg-cyan-500/10 px-1 rounded">jaggedArray.Length</code> = number of rows (3)
              </p>
            </div>
            <div className="p-3 bg-purple-500/10 rounded-lg border border-purple-500/20">
              <div className="text-purple-400 font-semibold text-sm mb-1">Inner Loop</div>
              <p className="text-slate-300 text-sm">
                <code className="text-purple-300 bg-purple-500/10 px-1 rounded">jaggedArray[i].Length</code> = columns in row i (varies!)
              </p>
            </div>
          </div>

          {/* Exam Tip */}
          <div className="mt-4 p-4 bg-amber-500/10 rounded-xl border border-amber-500/20">
            <div className="flex items-center gap-2 text-amber-400 font-semibold mb-2">
              <span>🎯</span> 15-Mark Question
            </div>
            <p className="text-sm text-slate-300">
              This exact pattern appears in Part 3! Remember: each row has its <span className="text-amber-300">own Length</span> — that's why it's "jagged"!
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default JaggedArrayVisualization;
