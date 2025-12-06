export default function Badge({ children, color = "slate", className = '' }) {
  const colors = {
    slate: "bg-slate-800 text-slate-300 border-slate-700",
    violet: "bg-violet-900/30 text-violet-400 border-violet-700/50",
    emerald: "bg-emerald-900/30 text-emerald-400 border-emerald-700/50",
    amber: "bg-amber-900/30 text-amber-400 border-amber-700/50",
    red: "bg-red-900/30 text-red-400 border-red-700/50",
    green: "bg-green-900/20 text-green-400 border-green-600/30",
    yellow: "bg-yellow-500/20 text-yellow-500 border-yellow-500/30",
  };

  return (
    <span className={`px-2 py-0.5 rounded text-xs font-bold border ${colors[color]} ${className}`}>
      {children}
    </span>
  );
}
