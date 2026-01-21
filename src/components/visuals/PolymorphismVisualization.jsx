import { useState } from 'react';

function PolymorphismVisualization() {
  const [selectedType, setSelectedType] = useState('Dog');
  const [isAnimating, setIsAnimating] = useState(false);
  const [output, setOutput] = useState(null);
  const [highlightedPart, setHighlightedPart] = useState(null);

  const animals = {
    Animal: { speak: 'Animal sound', color: 'from-slate-500 to-slate-600', icon: '🐾' },
    Dog: { speak: 'Bark', color: 'from-amber-500 to-orange-600', icon: '🐕' },
    Cat: { speak: 'Meow', color: 'from-purple-500 to-pink-600', icon: '🐱' }
  };

  const runDemo = async () => {
    if (isAnimating) return;
    setIsAnimating(true);
    setOutput(null);

    // Highlight variable declaration
    setHighlightedPart('declaration');
    await new Promise(r => setTimeout(r, 1000));

    // Highlight object creation
    setHighlightedPart('creation');
    await new Promise(r => setTimeout(r, 1000));

    // Highlight method call
    setHighlightedPart('call');
    await new Promise(r => setTimeout(r, 800));

    // Show output based on actual type
    setHighlightedPart('output');
    setOutput(animals[selectedType].speak);

    await new Promise(r => setTimeout(r, 500));
    setIsAnimating(false);
  };

  const reset = () => {
    setOutput(null);
    setHighlightedPart(null);
    setIsAnimating(false);
  };

  return (
    <div className="interactive-diagram">
      <h3 className="text-xl font-bold text-white mb-6 text-center flex items-center justify-center gap-3">
        <span className="w-10 h-10 rounded-xl bg-gradient-to-br from-violet-500 to-fuchsia-600 flex items-center justify-center text-lg shadow-lg shadow-violet-500/30">
          🔀
        </span>
        Polymorphism: virtual / override
      </h3>

      <div className="grid lg:grid-cols-2 gap-8">
        {/* Visual Section */}
        <div className="space-y-6">
          {/* Type Selector */}
          <div className="text-center">
            <div className="text-sm text-slate-400 mb-3">Select the actual object type:</div>
            <div className="flex justify-center gap-3">
              {Object.entries(animals).map(([type, data]) => (
                <button
                  key={type}
                  onClick={() => { setSelectedType(type); reset(); }}
                  className={`
                    px-5 py-3 rounded-xl font-semibold transition-all duration-300 border-2
                    ${selectedType === type
                      ? `bg-gradient-to-r ${data.color} text-white border-transparent shadow-lg`
                      : 'bg-white/5 text-slate-400 border-white/20 hover:border-white/40'}
                  `}
                >
                  <span className="mr-2">{data.icon}</span>
                  {type}
                </button>
              ))}
            </div>
          </div>

          {/* Inheritance Diagram */}
          <div className="relative p-6 bg-gradient-to-br from-slate-900/50 to-slate-800/50 rounded-2xl border border-white/10">
            {/* Base Class */}
            <div className={`
              mx-auto w-48 p-4 rounded-xl border-2 transition-all duration-500
              ${highlightedPart === 'declaration'
                ? 'bg-slate-500/20 border-slate-400 shadow-lg shadow-slate-500/20'
                : 'bg-white/5 border-white/20'}
            `}>
              <div className="text-center">
                <div className="text-2xl mb-2">🐾</div>
                <div className="text-slate-300 font-bold">Animal</div>
                <div className="text-xs text-slate-500 mt-1">(Base Class)</div>
                <div className="mt-3 p-2 bg-white/5 rounded-lg">
                  <span className="text-purple-400 text-xs font-mono">virtual</span>
                  <div className="text-sm text-slate-400">Speak()</div>
                </div>
              </div>
            </div>

            {/* Inheritance Arrow */}
            <div className="flex justify-center my-4">
              <div className="text-slate-500 text-2xl">↑ inherits</div>
            </div>

            {/* Derived Classes */}
            <div className="flex justify-center gap-4">
              <div className={`
                w-40 p-4 rounded-xl border-2 transition-all duration-500
                ${selectedType === 'Dog' && highlightedPart === 'creation'
                  ? 'bg-amber-500/20 border-amber-400 shadow-lg shadow-amber-500/20 scale-110'
                  : selectedType === 'Dog'
                  ? 'bg-amber-500/10 border-amber-500/30'
                  : 'bg-white/5 border-white/10 opacity-50'}
              `}>
                <div className="text-center">
                  <div className="text-2xl mb-2">🐕</div>
                  <div className="text-amber-400 font-bold">Dog</div>
                  <div className="mt-3 p-2 bg-white/5 rounded-lg">
                    <span className="text-emerald-400 text-xs font-mono">override</span>
                    <div className="text-sm text-slate-400">→ "Bark"</div>
                  </div>
                </div>
              </div>

              <div className={`
                w-40 p-4 rounded-xl border-2 transition-all duration-500
                ${selectedType === 'Cat' && highlightedPart === 'creation'
                  ? 'bg-purple-500/20 border-purple-400 shadow-lg shadow-purple-500/20 scale-110'
                  : selectedType === 'Cat'
                  ? 'bg-purple-500/10 border-purple-500/30'
                  : 'bg-white/5 border-white/10 opacity-50'}
              `}>
                <div className="text-center">
                  <div className="text-2xl mb-2">🐱</div>
                  <div className="text-purple-400 font-bold">Cat</div>
                  <div className="mt-3 p-2 bg-white/5 rounded-lg">
                    <span className="text-emerald-400 text-xs font-mono">override</span>
                    <div className="text-sm text-slate-400">→ "Meow"</div>
                  </div>
                </div>
              </div>
            </div>

            {/* Output Display */}
            {output && (
              <div className={`
                mt-6 p-4 rounded-xl border-2 animate-fade-in text-center
                bg-gradient-to-r ${animals[selectedType].color} border-transparent
              `}>
                <div className="text-white/80 text-sm mb-1">Output:</div>
                <div className="text-white text-2xl font-bold">{output}</div>
              </div>
            )}
          </div>

          {/* Run Button */}
          <button
            onClick={runDemo}
            disabled={isAnimating}
            className={`
              w-full py-4 rounded-xl font-bold text-lg transition-all duration-300
              ${isAnimating
                ? 'bg-white/10 text-slate-500 cursor-not-allowed'
                : 'bg-gradient-to-r from-violet-500 to-fuchsia-500 text-white hover:shadow-lg hover:shadow-violet-500/30'}
            `}
          >
            {isAnimating ? 'Running...' : `myPet.Speak() → ?`}
          </button>
        </div>

        {/* Code Section */}
        <div className="space-y-4">
          <div className="text-sm text-slate-400 font-semibold uppercase tracking-wider">
            Exam Code Pattern
          </div>

          <div className="code-block text-sm">
            <pre>
              <code>
                <span className="text-slate-500">// Base class with virtual method</span>
                {'\n'}
                <span className="text-purple-400">public class</span> <span className="text-cyan-400">Animal</span>
                {'\n'}{'{\n'}
                {'    '}<span className="text-purple-400">public</span> <span className="text-pink-400">virtual</span> <span className="text-purple-400">void</span> <span className="text-cyan-300">Speak</span>()
                {'\n'}{'        => Console.WriteLine("Animal sound");\n}\n\n'}
                <span className="text-slate-500">// Derived class overrides</span>
                {'\n'}
                <span className="text-purple-400">public class</span> <span className="text-amber-400">Dog</span> : Animal
                {'\n'}{'{\n'}
                {'    '}<span className="text-purple-400">public</span> <span className="text-emerald-400">override</span> <span className="text-purple-400">void</span> <span className="text-cyan-300">Speak</span>()
                {'\n'}{'        => Console.WriteLine("Bark");\n}\n\n'}
                <span className={`block px-2 -mx-2 rounded transition-all duration-300 ${highlightedPart === 'declaration' ? 'bg-cyan-500/20 border-l-2 border-cyan-400' : ''}`}>
                  <span className="text-cyan-400">Animal</span> myPet = <span className={`${highlightedPart === 'creation' ? 'text-amber-400 font-bold' : ''}`}>new {selectedType}()</span>;
                </span>
                <span className={`block px-2 -mx-2 rounded transition-all duration-300 ${highlightedPart === 'call' || highlightedPart === 'output' ? 'bg-purple-500/20 border-l-2 border-purple-400' : ''}`}>
                  myPet.Speak(); <span className="text-slate-500">// Output: {output || '?'}</span>
                </span>
              </code>
            </pre>
          </div>

          {/* Key Concept */}
          <div className="p-4 bg-gradient-to-r from-violet-500/10 to-fuchsia-500/10 rounded-xl border border-violet-500/30">
            <div className="flex items-center gap-2 text-violet-400 font-semibold mb-3">
              <span>💡</span> Dynamic Dispatch (Key Concept!)
            </div>
            <p className="text-sm text-slate-300 mb-3">
              Even though the variable type is <code className="text-cyan-400 bg-cyan-500/10 px-1 rounded">Animal</code>,
              the <span className="text-violet-400 font-semibold">actual object type</span> determines which method runs.
            </p>
            <p className="text-sm text-slate-400">
              This is because <code className="text-pink-400 bg-pink-500/10 px-1 rounded">virtual</code> methods use
              runtime dispatch to find the correct <code className="text-emerald-400 bg-emerald-500/10 px-1 rounded">override</code>.
            </p>
          </div>

          {/* Exam Answer */}
          <div className="p-4 bg-amber-500/10 rounded-xl border border-amber-500/20">
            <div className="flex items-center gap-2 text-amber-400 font-semibold mb-2">
              <span>🎯</span> Exam Question
            </div>
            <p className="text-sm text-slate-300 mb-2">
              "What is the output when <code className="text-cyan-300">myPet.Speak()</code> is called?"
            </p>
            <p className="text-sm text-emerald-400 font-bold">
              Answer: <span className="text-white">{animals[selectedType].speak}</span>
            </p>
            <p className="text-xs text-slate-500 mt-2">
              Because myPet refers to a {selectedType} object, the {selectedType}'s override runs.
            </p>
          </div>

          {/* Keywords Summary */}
          <div className="grid grid-cols-2 gap-3">
            <div className="p-3 bg-pink-500/10 rounded-lg border border-pink-500/20">
              <code className="text-pink-400 font-bold">virtual</code>
              <p className="text-xs text-slate-400 mt-1">Base class: "Can be overridden"</p>
            </div>
            <div className="p-3 bg-emerald-500/10 rounded-lg border border-emerald-500/20">
              <code className="text-emerald-400 font-bold">override</code>
              <p className="text-xs text-slate-400 mt-1">Derived: "I'm replacing it"</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default PolymorphismVisualization;
