export default function TerminalWindow({ title = 'terminal', children, className = '' }) {
  return (
    <div className={`relative rounded-lg overflow-hidden border border-cyber-line ${className}`}>
      {/* Title Bar */}
      <div className="flex items-center justify-between px-4 py-2.5 bg-cyber-card border-b border-cyber-line">
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 rounded-full bg-red-500/80 hover:bg-red-500 transition-colors cursor-pointer" />
          <div className="w-3 h-3 rounded-full bg-yellow-500/80 hover:bg-yellow-500 transition-colors cursor-pointer" />
          <div className="w-3 h-3 rounded-full bg-green-500/80 hover:bg-green-500 transition-colors cursor-pointer" />
        </div>
        <span className="text-xs text-cyber-dim font-mono tracking-wider uppercase">
          {title}
        </span>
        <div className="w-16" />
      </div>

      {/* Content */}
      <div className="bg-cyber-bg/90 p-5 md:p-6 font-mono text-sm leading-relaxed">
        {children}
      </div>
    </div>
  );
}
