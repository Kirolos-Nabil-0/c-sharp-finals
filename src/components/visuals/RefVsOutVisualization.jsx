import { useState } from 'react';

function RefVsOutVisualization() {
  const [activeDemo, setActiveDemo] = useState('ref');
  const [refValue, setRefValue] = useState(5);
  const [outValue, setOutValue] = useState(null);
  const [step, setStep] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);

  const runRefDemo = async () => {
    if (isAnimating) return;
    setIsAnimating(true);
    setRefValue(5);
    setStep(0);

    await new Promise(r => setTimeout(r, 500));
    setStep(1); // Variable initialized

    await new Promise(r => setTimeout(r, 1000));
    setStep(2); // Passing to method

    await new Promise(r => setTimeout(r, 1000));
    setStep(3); // Inside method
    setRefValue(6);

    await new Promise(r => setTimeout(r, 1000));
    setStep(4); // After method

    setIsAnimating(false);
  };

  const runOutDemo = async () => {
    if (isAnimating) return;
    setIsAnimating(true);
    setOutValue(null);
    setStep(0);

    await new Promise(r => setTimeout(r, 500));
    setStep(1); // Variable declared (not initialized)

    await new Promise(r => setTimeout(r, 1000));
    setStep(2); // Passing to method

    await new Promise(r => setTimeout(r, 1000));
    setStep(3); // Method MUST assign
    setOutValue(10);

    await new Promise(r => setTimeout(r, 1000));
    setStep(4); // After method

    setIsAnimating(false);
  };

  const reset = () => {
    setRefValue(5);
    setOutValue(null);
    setStep(0);
    setIsAnimating(false);
  };

  return (
    <div className="interactive-diagram">
      <h3 className="text-xl font-bold text-white mb-6 text-center flex items-center justify-center gap-3">
        <span className="w-10 h-10 rounded-xl bg-gradient-to-br from-pink-500 to-rose-600 flex items-center justify-center text-lg shadow-lg shadow-pink-500/30">
          🔗
        </span>
        ref vs out Parameters
      </h3>

      {/* Tab Selector */}
      <div className="flex justify-center gap-4 mb-8">
        <button
          onClick={() => { setActiveDemo('ref'); reset(); }}
          className={`px-8 py-3 rounded-xl font-bold text-lg transition-all duration-300 ${
            activeDemo === 'ref'
              ? 'bg-gradient-to-r from-cyan-500 to-blue-500 text-white shadow-lg shadow-cyan-500/30'
              : 'bg-white/5 text-slate-400 border border-white/20 hover:border-cyan-500/50'
          }`}
        >
          ref
        </button>
        <button
          onClick={() => { setActiveDemo('out'); reset(); }}
          className={`px-8 py-3 rounded-xl font-bold text-lg transition-all duration-300 ${
            activeDemo === 'out'
              ? 'bg-gradient-to-r from-purple-500 to-pink-500 text-white shadow-lg shadow-purple-500/30'
              : 'bg-white/5 text-slate-400 border border-white/20 hover:border-purple-500/50'
          }`}
        >
          out
        </button>
      </div>

      <div className="grid lg:grid-cols-2 gap-8">
        {/* Visual Section */}
        <div className="space-y-6">
          {activeDemo === 'ref' ? (
            <>
              {/* REF Demo */}
              <div className="space-y-4">
                {/* Caller Side */}
                <div className={`p-4 rounded-xl border-2 transition-all duration-500 ${
                  step >= 1 ? 'bg-cyan-500/10 border-cyan-500/30' : 'bg-white/5 border-white/10'
                }`}>
                  <div className="text-sm text-slate-400 mb-2">Caller (Main)</div>
                  <div className="flex items-center gap-4">
                    <div className={`
                      w-20 h-20 rounded-xl flex flex-col items-center justify-center border-2
                      transition-all duration-500
                      ${step >= 1 ? 'bg-cyan-500/20 border-cyan-400 shadow-lg shadow-cyan-500/20' : 'bg-white/10 border-white/20'}
                    `}>
                      <span className="text-xs text-slate-400 font-mono">int a</span>
                      <span className={`text-2xl font-bold ${step >= 1 ? 'text-cyan-300' : 'text-slate-500'}`}>
                        {step >= 1 ? refValue : '?'}
                      </span>
                    </div>
                    {step >= 1 && (
                      <span className="text-emerald-400 text-sm font-semibold animate-fade-in">
                        ✓ Initialized
                      </span>
                    )}
                  </div>
                </div>

                {/* Arrow */}
                {step >= 2 && (
                  <div className="flex justify-center animate-fade-in">
                    <div className="flex flex-col items-center">
                      <div className="text-2xl text-cyan-400">↓</div>
                      <div className="text-xs text-cyan-400 font-mono">ref a</div>
                      <div className="text-2xl text-cyan-400">↓</div>
                    </div>
                  </div>
                )}

                {/* Method Side */}
                <div className={`p-4 rounded-xl border-2 transition-all duration-500 ${
                  step >= 3 ? 'bg-purple-500/10 border-purple-500/30' : 'bg-white/5 border-white/10 opacity-50'
                }`}>
                  <div className="text-sm text-slate-400 mb-2">Method (AddOne)</div>
                  <div className="flex items-center gap-4">
                    <div className={`
                      w-20 h-20 rounded-xl flex flex-col items-center justify-center border-2
                      transition-all duration-500
                      ${step >= 3 ? 'bg-purple-500/20 border-purple-400 shadow-lg shadow-purple-500/20' : 'bg-white/10 border-white/20'}
                    `}>
                      <span className="text-xs text-slate-400 font-mono">ref x</span>
                      <span className={`text-2xl font-bold ${step >= 3 ? 'text-purple-300' : 'text-slate-500'}`}>
                        {step >= 3 ? refValue : '?'}
                      </span>
                    </div>
                    {step >= 3 && (
                      <span className="text-purple-400 text-sm font-semibold animate-fade-in">
                        x = x + 1 → {refValue}
                      </span>
                    )}
                  </div>
                </div>
              </div>

              {/* Status Message */}
              <div className={`p-4 rounded-xl border ${
                step === 4 ? 'bg-emerald-500/10 border-emerald-500/30' : 'bg-white/5 border-white/10'
              }`}>
                <p className="text-center text-slate-300">
                  {step === 0 && 'Click "Run ref Demo" to start'}
                  {step === 1 && 'Step 1: Variable a is initialized to 5'}
                  {step === 2 && 'Step 2: Passing a by reference to AddOne(ref a)'}
                  {step === 3 && 'Step 3: Method modifies x (which IS a) → x + 1 = 6'}
                  {step === 4 && <span className="text-emerald-400 font-semibold">After method: a = {refValue} (modified!)</span>}
                </p>
              </div>

              <button
                onClick={runRefDemo}
                disabled={isAnimating}
                className={`w-full py-3 rounded-xl font-semibold transition-all duration-300 ${
                  isAnimating
                    ? 'bg-white/10 text-slate-500 cursor-not-allowed'
                    : 'bg-gradient-to-r from-cyan-500 to-blue-500 text-white hover:shadow-lg hover:shadow-cyan-500/30'
                }`}
              >
                {isAnimating ? 'Running...' : 'Run ref Demo'}
              </button>
            </>
          ) : (
            <>
              {/* OUT Demo */}
              <div className="space-y-4">
                {/* Caller Side */}
                <div className={`p-4 rounded-xl border-2 transition-all duration-500 ${
                  step >= 1 ? 'bg-purple-500/10 border-purple-500/30' : 'bg-white/5 border-white/10'
                }`}>
                  <div className="text-sm text-slate-400 mb-2">Caller (Main)</div>
                  <div className="flex items-center gap-4">
                    <div className={`
                      w-20 h-20 rounded-xl flex flex-col items-center justify-center border-2 border-dashed
                      transition-all duration-500
                      ${step >= 4 ? 'bg-emerald-500/20 border-emerald-400 border-solid shadow-lg shadow-emerald-500/20' :
                        step >= 1 ? 'bg-amber-500/10 border-amber-400' : 'bg-white/10 border-white/20'}
                    `}>
                      <span className="text-xs text-slate-400 font-mono">int b</span>
                      <span className={`text-2xl font-bold ${
                        step >= 4 ? 'text-emerald-300' : step >= 1 ? 'text-amber-400' : 'text-slate-500'
                      }`}>
                        {step >= 4 ? outValue : '?'}
                      </span>
                    </div>
                    {step >= 1 && step < 4 && (
                      <span className="text-amber-400 text-sm font-semibold animate-fade-in">
                        ⚠️ Uninitialized (OK!)
                      </span>
                    )}
                    {step >= 4 && (
                      <span className="text-emerald-400 text-sm font-semibold animate-fade-in">
                        ✓ Now has value!
                      </span>
                    )}
                  </div>
                </div>

                {/* Arrow */}
                {step >= 2 && (
                  <div className="flex justify-center animate-fade-in">
                    <div className="flex flex-col items-center">
                      <div className="text-2xl text-purple-400">↓</div>
                      <div className="text-xs text-purple-400 font-mono">out b</div>
                      <div className="text-2xl text-purple-400">↓</div>
                    </div>
                  </div>
                )}

                {/* Method Side */}
                <div className={`p-4 rounded-xl border-2 transition-all duration-500 ${
                  step >= 3 ? 'bg-pink-500/10 border-pink-500/30' : 'bg-white/5 border-white/10 opacity-50'
                }`}>
                  <div className="text-sm text-slate-400 mb-2">Method (GetValues)</div>
                  <div className="flex items-center gap-4">
                    <div className={`
                      w-20 h-20 rounded-xl flex flex-col items-center justify-center border-2
                      transition-all duration-500
                      ${step >= 3 ? 'bg-pink-500/20 border-pink-400 shadow-lg shadow-pink-500/20' : 'bg-white/10 border-white/20'}
                    `}>
                      <span className="text-xs text-slate-400 font-mono">out x</span>
                      <span className={`text-2xl font-bold ${step >= 3 ? 'text-pink-300' : 'text-slate-500'}`}>
                        {step >= 3 ? outValue : '?'}
                      </span>
                    </div>
                    {step >= 3 && (
                      <span className="text-pink-400 text-sm font-semibold animate-fade-in">
                        ⚡ MUST assign: x = 10
                      </span>
                    )}
                  </div>
                </div>
              </div>

              {/* Status Message */}
              <div className={`p-4 rounded-xl border ${
                step === 4 ? 'bg-emerald-500/10 border-emerald-500/30' : 'bg-white/5 border-white/10'
              }`}>
                <p className="text-center text-slate-300">
                  {step === 0 && 'Click "Run out Demo" to start'}
                  {step === 1 && 'Step 1: Variable b declared but NOT initialized (allowed with out!)'}
                  {step === 2 && 'Step 2: Passing b by out to GetValues(out b)'}
                  {step === 3 && 'Step 3: Method MUST assign x before returning → x = 10'}
                  {step === 4 && <span className="text-emerald-400 font-semibold">After method: b = {outValue} (received value!)</span>}
                </p>
              </div>

              <button
                onClick={runOutDemo}
                disabled={isAnimating}
                className={`w-full py-3 rounded-xl font-semibold transition-all duration-300 ${
                  isAnimating
                    ? 'bg-white/10 text-slate-500 cursor-not-allowed'
                    : 'bg-gradient-to-r from-purple-500 to-pink-500 text-white hover:shadow-lg hover:shadow-purple-500/30'
                }`}
              >
                {isAnimating ? 'Running...' : 'Run out Demo'}
              </button>
            </>
          )}
        </div>

        {/* Code & Info Section */}
        <div className="space-y-4">
          <div className="text-sm text-slate-400 font-semibold uppercase tracking-wider">
            Code Examples
          </div>

          {activeDemo === 'ref' ? (
            <div className="code-block text-sm">
              <pre>{`// ref - variable MUST be initialized
static void AddOne(ref int x)
{
    x = x + 1;  // May modify
}

int a = 5;        // ✓ Initialized
AddOne(ref a);    // a is now 6`}</pre>
            </div>
          ) : (
            <div className="code-block text-sm">
              <pre>{`// out - variable does NOT need initialization
static void GetValues(out int x)
{
    x = 10;  // MUST assign before return
}

int b;            // Uninitialized OK!
GetValues(out b); // b is now 10`}</pre>
            </div>
          )}

          {/* Key Differences */}
          <div className="p-4 bg-amber-500/10 rounded-xl border border-amber-500/20">
            <div className="flex items-center gap-2 text-amber-400 font-semibold mb-3">
              <span>🎯</span> Exam Differences (MEMORIZE!)
            </div>
            <div className="space-y-3">
              <div className="flex items-start gap-3 p-3 bg-cyan-500/10 rounded-lg border border-cyan-500/20">
                <span className="text-cyan-400 font-bold">ref</span>
                <div className="text-sm text-slate-300">
                  Variable must be <span className="text-cyan-400 font-semibold">initialized BEFORE</span> passing
                </div>
              </div>
              <div className="flex items-start gap-3 p-3 bg-purple-500/10 rounded-lg border border-purple-500/20">
                <span className="text-purple-400 font-bold">out</span>
                <div className="text-sm text-slate-300">
                  Method must <span className="text-purple-400 font-semibold">ASSIGN value BEFORE</span> returning
                </div>
              </div>
            </div>
          </div>

          {/* Quick Memory Trick */}
          <div className="p-4 bg-white/5 rounded-xl border border-white/10">
            <div className="text-slate-300 font-semibold mb-2">Memory Trick 🧠</div>
            <p className="text-sm text-slate-400">
              <span className="text-cyan-400 font-bold">ref</span> = "I'm <span className="text-cyan-400">ref</span>erencing something that already exists"<br/>
              <span className="text-purple-400 font-bold">out</span> = "Method will give me <span className="text-purple-400">out</span>put"
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default RefVsOutVisualization;
