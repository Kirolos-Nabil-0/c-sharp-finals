import { useState } from 'react';

function OOPClassVisualization() {
  const [book, setBook] = useState({
    isbn: '978-0-13-468599-1',
    title: 'C# Programming',
    isCheckedOut: false
  });
  const [log, setLog] = useState([]);
  const [error, setError] = useState(null);
  const [highlightedSection, setHighlightedSection] = useState(null);

  const addLog = (message, type = 'info') => {
    setLog(prev => [...prev.slice(-4), { message, type, id: Date.now() }]);
  };

  const handleCheckOut = () => {
    setError(null);
    if (book.isCheckedOut) {
      setError('InvalidOperationException: Book is already checked out.');
      addLog('CheckOut() threw InvalidOperationException!', 'error');
      setHighlightedSection('checkout-guard');
    } else {
      setBook(prev => ({ ...prev, isCheckedOut: true }));
      addLog('CheckOut() called - Book checked out!', 'success');
      setHighlightedSection('checkout-action');
    }
    setTimeout(() => setHighlightedSection(null), 2000);
  };

  const handleReturnBook = () => {
    setError(null);
    if (!book.isCheckedOut) {
      setError('InvalidOperationException: Book is not checked out.');
      addLog('ReturnBook() threw InvalidOperationException!', 'error');
      setHighlightedSection('return-guard');
    } else {
      setBook(prev => ({ ...prev, isCheckedOut: false }));
      addLog('ReturnBook() called - Book returned!', 'success');
      setHighlightedSection('return-action');
    }
    setTimeout(() => setHighlightedSection(null), 2000);
  };

  const handleDisplayStatus = () => {
    setError(null);
    const status = book.isCheckedOut ? 'Checked Out' : 'Available';
    addLog(`DisplayStatus() → ISBN: ${book.isbn}, Title: ${book.title}, Status: ${status}`, 'info');
    setHighlightedSection('display');
    setTimeout(() => setHighlightedSection(null), 2000);
  };

  const reset = () => {
    setBook({
      isbn: '978-0-13-468599-1',
      title: 'C# Programming',
      isCheckedOut: false
    });
    setLog([]);
    setError(null);
    setHighlightedSection(null);
  };

  return (
    <div className="interactive-diagram">
      <h3 className="text-xl font-bold text-white mb-6 text-center flex items-center justify-center gap-3">
        <span className="w-10 h-10 rounded-xl bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center text-lg shadow-lg shadow-indigo-500/30">
          📚
        </span>
        OOP Class: LibraryBook (30 marks)
      </h3>

      <div className="grid lg:grid-cols-2 gap-8">
        {/* Interactive Object */}
        <div className="space-y-6">
          {/* Class Diagram Style Card */}
          <div className="bg-gradient-to-br from-indigo-900/30 to-purple-900/30 rounded-2xl border-2 border-indigo-500/30 overflow-hidden">
            {/* Class Name Header */}
            <div className="px-6 py-4 bg-indigo-500/20 border-b border-indigo-500/30">
              <div className="text-center">
                <span className="text-indigo-300 text-sm font-mono">class</span>
                <h4 className="text-2xl font-bold text-white">LibraryBook</h4>
              </div>
            </div>

            {/* Properties Section */}
            <div className="px-6 py-4 border-b border-indigo-500/20">
              <div className="text-xs text-indigo-400 font-semibold uppercase tracking-wider mb-3">Properties</div>
              <div className="space-y-3">
                <div className="flex items-center justify-between p-3 bg-white/5 rounded-lg">
                  <div>
                    <span className="text-purple-400 font-mono text-sm">ISBN</span>
                    <span className="text-slate-500 text-xs ml-2">{"{ get; }"}</span>
                  </div>
                  <span className="text-slate-300 font-mono text-sm">{book.isbn}</span>
                </div>
                <div className="flex items-center justify-between p-3 bg-white/5 rounded-lg">
                  <div>
                    <span className="text-cyan-400 font-mono text-sm">Title</span>
                    <span className="text-slate-500 text-xs ml-2">{"{ get; set; }"}</span>
                  </div>
                  <span className="text-slate-300 font-mono text-sm">{book.title}</span>
                </div>
                <div className={`
                  flex items-center justify-between p-3 rounded-lg transition-all duration-300
                  ${book.isCheckedOut ? 'bg-rose-500/10 border border-rose-500/30' : 'bg-emerald-500/10 border border-emerald-500/30'}
                `}>
                  <div>
                    <span className="text-pink-400 font-mono text-sm">IsCheckedOut</span>
                    <span className="text-slate-500 text-xs ml-2">{"{ get; private set; }"}</span>
                  </div>
                  <span className={`font-bold ${book.isCheckedOut ? 'text-rose-400' : 'text-emerald-400'}`}>
                    {book.isCheckedOut ? 'true' : 'false'}
                  </span>
                </div>
              </div>
            </div>

            {/* Methods Section */}
            <div className="px-6 py-4">
              <div className="text-xs text-indigo-400 font-semibold uppercase tracking-wider mb-3">Methods</div>
              <div className="space-y-2">
                <button
                  onClick={handleCheckOut}
                  className={`
                    w-full p-3 rounded-lg text-left transition-all duration-300 border
                    ${highlightedSection?.startsWith('checkout')
                      ? 'bg-amber-500/20 border-amber-500/50 shadow-lg shadow-amber-500/20'
                      : 'bg-white/5 border-white/10 hover:bg-cyan-500/10 hover:border-cyan-500/30'}
                  `}
                >
                  <span className="text-cyan-400 font-mono">CheckOut()</span>
                </button>
                <button
                  onClick={handleReturnBook}
                  className={`
                    w-full p-3 rounded-lg text-left transition-all duration-300 border
                    ${highlightedSection?.startsWith('return')
                      ? 'bg-amber-500/20 border-amber-500/50 shadow-lg shadow-amber-500/20'
                      : 'bg-white/5 border-white/10 hover:bg-purple-500/10 hover:border-purple-500/30'}
                  `}
                >
                  <span className="text-purple-400 font-mono">ReturnBook()</span>
                </button>
                <button
                  onClick={handleDisplayStatus}
                  className={`
                    w-full p-3 rounded-lg text-left transition-all duration-300 border
                    ${highlightedSection === 'display'
                      ? 'bg-emerald-500/20 border-emerald-500/50 shadow-lg shadow-emerald-500/20'
                      : 'bg-white/5 border-white/10 hover:bg-emerald-500/10 hover:border-emerald-500/30'}
                  `}
                >
                  <span className="text-emerald-400 font-mono">DisplayStatus()</span>
                </button>
              </div>
            </div>
          </div>

          {/* Error Display */}
          {error && (
            <div className="p-4 bg-rose-500/10 rounded-xl border border-rose-500/30 animate-shake">
              <div className="flex items-center gap-2 text-rose-400 font-semibold mb-1">
                <span>❌</span> Exception Thrown
              </div>
              <p className="text-sm text-rose-300 font-mono">{error}</p>
            </div>
          )}

          {/* Console Log */}
          <div className="bg-slate-900/80 rounded-xl border border-white/10 overflow-hidden">
            <div className="px-4 py-2 bg-white/5 border-b border-white/10 flex items-center justify-between">
              <span className="text-xs text-slate-400 font-mono">Console Output</span>
              <button onClick={reset} className="text-xs text-slate-500 hover:text-slate-300">Clear</button>
            </div>
            <div className="p-4 h-32 overflow-y-auto space-y-2">
              {log.length === 0 ? (
                <p className="text-slate-500 text-sm">Click methods to see output...</p>
              ) : (
                log.map((entry) => (
                  <div
                    key={entry.id}
                    className={`text-sm font-mono animate-fade-in ${entry.type === 'error' ? 'text-rose-400' :
                        entry.type === 'success' ? 'text-emerald-400' : 'text-slate-300'
                      }`}
                  >
                    &gt; {entry.message}
                  </div>
                ))
              )}
            </div>
          </div>
        </div>

        {/* Code Section */}
        <div className="space-y-4">
          <div className="text-sm text-slate-400 font-semibold uppercase tracking-wider">
            Full Implementation (30 marks)
          </div>

          <div className="code-block text-xs overflow-x-auto">
            <pre>{`public class LibraryBook
{
    // Properties
    public string ISBN { get; }
    public string Title { get; set; }
    public bool IsCheckedOut { get; private set; }

    // Constructor
    public LibraryBook(string isbn, string title)
    {
        ISBN = isbn;
        Title = title;
        IsCheckedOut = false;
    }

    // Methods with validation
    public void CheckOut()
    {
        if (IsCheckedOut)
            throw new InvalidOperationException(
                "Book is already checked out.");
        IsCheckedOut = true;
    }

    public void ReturnBook()
    {
        if (!IsCheckedOut)
            throw new InvalidOperationException(
                "Book is not checked out.");
        IsCheckedOut = false;
    }

    public string DisplayStatus()
    {
        string status = IsCheckedOut
            ? "Checked Out" : "Available";
        return $"ISBN: {ISBN}, Title: {Title}, " +
               $"Status: {status}";
    }
}`}</pre>
          </div>

          {/* Property Access Levels */}
          <div className="p-4 bg-amber-500/10 rounded-xl border border-amber-500/20">
            <div className="flex items-center gap-2 text-amber-400 font-semibold mb-3">
              <span>🎯</span> Property Access (MCQ Topic)
            </div>
            <div className="space-y-2 text-sm">
              <div className="flex items-center gap-3 p-2 bg-purple-500/10 rounded-lg">
                <code className="text-purple-400">{"{ get; }"}</code>
                <span className="text-slate-300">Read-only (set in constructor only)</span>
              </div>
              <div className="flex items-center gap-3 p-2 bg-cyan-500/10 rounded-lg">
                <code className="text-cyan-400">{"{ get; set; }"}</code>
                <span className="text-slate-300">Read/write from anywhere</span>
              </div>
              <div className="flex items-center gap-3 p-2 bg-pink-500/10 rounded-lg">
                <code className="text-pink-400">{"{ get; private set; }"}</code>
                <span className="text-slate-300">Read anywhere, write only inside class</span>
              </div>
            </div>
          </div>

          {/* Default Access */}
          <div className="p-4 bg-white/5 rounded-xl border border-white/10">
            <div className="text-slate-300 font-semibold mb-2">Default Access Modifier</div>
            <p className="text-sm text-slate-400">
              If no access modifier specified on a class member, it defaults to <span className="text-rose-400 font-bold">private</span>.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default OOPClassVisualization;
