function ExpressionTreeVisualization() {
  return (
    <div className="interactive-diagram">
      <h3 className="text-xl font-bold text-white mb-4 text-center flex items-center justify-center gap-3">
        <span className="w-8 h-8 rounded-lg bg-gradient-to-br from-blue-500 to-purple-500 flex items-center justify-center text-sm">
          🌳
        </span>
        Operator Precedence Tree
      </h3>
      <div className="text-center mb-6">
        <div className="code-block inline-block">
          <pre>int x = 7 + 3 * 4 / 2;</pre>
        </div>
      </div>

      <div className="operator-tree py-6">
        <div className="tree-node animate-fade-in">+ (Addition - Last)</div>
        <div className="arrow-down">↓</div>
        <div className="flex gap-12 justify-center">
          <div className="tree-leaf animate-fade-in stagger-1">7</div>
          <div className="flex flex-col items-center">
            <div className="tree-node animate-fade-in stagger-1">/ (Division - Second)</div>
            <div className="arrow-down">↓</div>
            <div className="flex gap-12 justify-center">
              <div className="flex flex-col items-center">
                <div className="tree-node animate-fade-in stagger-2">* (Multiply - First)</div>
                <div className="arrow-down">↓</div>
                <div className="flex gap-8 justify-center">
                  <div className="tree-leaf animate-fade-in stagger-3">3</div>
                  <div className="tree-leaf animate-fade-in stagger-3">4</div>
                </div>
                <div className="text-sm text-slate-400 mt-2">= 12</div>
              </div>
              <div className="tree-leaf animate-fade-in stagger-2">2</div>
            </div>
            <div className="text-sm text-slate-400 mt-2">= 6</div>
          </div>
        </div>
      </div>

      <div className="mt-6 text-center text-2xl font-bold text-emerald-400">
        Result: 7 + 6 = 13
      </div>

      <div className="mt-6 p-4 bg-amber-500/10 rounded-xl border-l-4 border-amber-500">
        <p className="text-sm text-slate-300">
          <strong className="text-amber-400">Remember:</strong> Multiplication and Division happen
          BEFORE Addition and Subtraction. Always evaluate from left to right within the same
          precedence level!
        </p>
      </div>
    </div>
  );
}
export default ExpressionTreeVisualization;
