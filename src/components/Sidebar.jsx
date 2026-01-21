function Sidebar({ modules, currentModule, completedModules, progress, onSelectModule, isOpen, onClose }) {
  const completedCount = completedModules.length;
  const totalCount = modules.length;

  return (
    <aside className={`w-80 bg-[#0f172a] text-white p-6 overflow-y-auto border-r border-white/5 relative sidebar-mobile ${isOpen ? 'open' : ''}`}>
      {/* Subtle gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-cyan-500/5 via-purple-500/5 to-transparent pointer-events-none" />

      <div className="relative z-10">
        {/* Mobile Close Button */}
        <button
          className="absolute top-0 right-0 w-10 h-10 flex items-center justify-center text-slate-400 hover:text-white transition-colors md:hidden"
          onClick={onClose}
          aria-label="Close menu"
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>

        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center gap-3 mb-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-cyan-400 to-purple-500 flex items-center justify-center shadow-lg shadow-cyan-500/25">
              <span className="text-lg font-bold">#</span>
            </div>
            <div>
              <h1 className="text-xl font-bold bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent">
                C# / .NET
              </h1>
              <p className="text-xs text-slate-400">Exam Prep Platform</p>
            </div>
          </div>

          {/* Progress Section */}
          <div className="mt-6 p-4 rounded-2xl bg-white/[0.03] border border-white/5 progress-container-mobile">
            <div className="flex justify-between text-xs mb-3">
              <span className="text-slate-400 font-medium">Your Progress</span>
              <span className="text-cyan-400 font-bold">{Math.round(progress)}%</span>
            </div>
            <div className="progress-bar">
              <div className="progress-fill" style={{ width: `${progress}%` }}></div>
            </div>
            <p className="text-xs text-slate-500 mt-3">
              <span className="text-emerald-400 font-semibold">{completedCount}</span> of {totalCount} modules mastered
            </p>
          </div>
        </div>

        {/* Navigation */}
        <nav className="space-y-1.5">
          <p className="text-[10px] uppercase tracking-widest text-slate-500 font-semibold mb-3 px-1">
            Learning Modules
          </p>
          {modules.map((mod, index) => (
            <div
              key={mod.id}
              className={`sidebar-link group ${currentModule === mod.id ? 'active' : ''}`}
              onClick={() => onSelectModule(mod.id)}
              style={{ animationDelay: `${index * 50}ms` }}
            >
              <span className="text-xl transition-transform group-hover:scale-110">{mod.icon}</span>
              <div className="flex-1 min-w-0">
                <div className="font-medium text-sm truncate">{mod.title}</div>
              </div>
              {completedModules.includes(mod.id) && (
                <div className="w-5 h-5 rounded-full bg-emerald-500/20 flex items-center justify-center flex-shrink-0">
                  <svg className="w-3 h-3 text-emerald-400" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                  </svg>
                </div>
              )}
            </div>
          ))}
        </nav>

        {/* Footer */}
        <div className="mt-8 pt-6 border-t border-white/5">
          <div className="flex items-center gap-3 px-1">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-amber-400 to-orange-500 flex items-center justify-center text-sm">
              🎯
            </div>
            <div>
              <p className="text-xs font-medium text-slate-300">Ready for the exam?</p>
              <p className="text-[10px] text-slate-500">Complete all modules first</p>
            </div>
          </div>
        </div>
      </div>
    </aside>
  );
}
export default Sidebar;
