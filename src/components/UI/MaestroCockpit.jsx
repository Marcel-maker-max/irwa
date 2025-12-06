import { 
  Gavel, Pause, Play, AlertOctagon, CheckCircle2, 
  Edit3, XCircle, TrendingUp, TrendingDown, AlertTriangle 
} from 'lucide-react';
import Badge from './Badge';

export default function MaestroCockpit({ 
  pendingActions, 
  onValidate, 
  onReject, 
  onMomentum, 
  matchStatus, 
  onStatusChange 
}) {
  return (
    <div className="bg-slate-950 border border-red-900/30 rounded-xl p-4 mb-4 shadow-2xl animate-in slide-in-from-top-4 duration-500">
      <div className="flex justify-between items-center mb-4 border-b border-slate-800 pb-2">
        <h3 className="text-red-500 font-black uppercase flex items-center gap-2 text-sm tracking-widest">
          <Gavel size={16} /> Cockpit Maestro
        </h3>
        <div className="flex gap-2">
          <button 
            onClick={() => onStatusChange('paused')}
            className={`px-3 py-1 rounded text-xs font-bold flex items-center gap-1 ${
              matchStatus === 'paused' 
                ? 'bg-yellow-500 text-black' 
                : 'bg-slate-800 text-slate-400 border border-slate-700'
            }`}
          >
            <Pause size={12} /> PAUSE
          </button>
          <button 
            onClick={() => onStatusChange('live')}
            className={`px-3 py-1 rounded text-xs font-bold flex items-center gap-1 ${
              matchStatus === 'live' 
                ? 'bg-green-600 text-white' 
                : 'bg-slate-800 text-slate-400 border border-slate-700'
            }`}
          >
            <Play size={12} /> LIVE
          </button>
          <button 
            onClick={() => onStatusChange('finished')}
            className="px-3 py-1 bg-red-600 hover:bg-red-500 text-white rounded text-xs font-bold flex items-center gap-1"
          >
            <AlertOctagon size={12} /> FIN
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-slate-900/50 p-3 rounded-lg border border-slate-800">
          <h4 className="text-xs font-bold text-slate-400 uppercase mb-3 flex justify-between">
            File d'Attente Actions 
            <span className="bg-violet-600 text-white px-1.5 rounded-full">
              {pendingActions.length}
            </span>
          </h4>
          <div className="space-y-2 max-h-48 overflow-y-auto scrollbar-thin scrollbar-thumb-slate-700">
            {pendingActions.length === 0 ? (
              <div className="text-center text-slate-600 text-xs italic py-4">
                En attente des joueurs...
              </div>
            ) : (
              pendingActions.map(action => (
                <div 
                  key={action.id} 
                  className="bg-slate-800 p-3 rounded border border-slate-700 animate-in slide-in-from-left-2"
                >
                  <div className="flex justify-between items-start mb-1">
                    <span className="text-xs font-bold text-violet-400 uppercase">
                      {action.user}
                    </span>
                    <span className="text-[10px] text-slate-500 font-mono">
                      {action.time}
                    </span>
                  </div>
                  <p className="text-sm text-slate-300 mb-2 bg-slate-900 p-2 rounded border border-slate-800/50 italic">
                    "{action.text}"
                  </p>
                  <div className="flex gap-2">
                    <button 
                      onClick={() => onValidate(action)}
                      className="flex-1 py-1 bg-green-600/20 text-green-400 hover:bg-green-600/40 rounded text-xs font-bold flex items-center justify-center gap-1 border border-green-600/30"
                    >
                      <CheckCircle2 size={12} /> Valider
                    </button>
                    <button className="flex-1 py-1 bg-yellow-500/20 text-yellow-500 hover:bg-yellow-500/40 rounded text-xs font-bold flex items-center justify-center gap-1 border border-yellow-500/30">
                      <Edit3 size={12} /> Réécrire
                    </button>
                    <button 
                      onClick={() => onReject(action.id)}
                      className="flex-1 py-1 bg-red-500/20 text-red-500 hover:bg-red-500/40 rounded text-xs font-bold flex items-center justify-center gap-1 border border-red-500/30"
                    >
                      <XCircle size={12} /> Rejeter
                    </button>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>

        <div className="space-y-4">
          <div className="bg-slate-900/50 p-3 rounded-lg border border-slate-800">
            <h4 className="text-xs font-bold text-slate-400 uppercase mb-2">
              Gestion du Momentum
            </h4>
            <div className="flex items-center justify-between gap-4">
              <button 
                onClick={() => onMomentum('P1', -10)}
                className="text-red-400 hover:bg-red-900/20 p-1 rounded"
              >
                <TrendingDown size={16} />
              </button>
              <div className="flex-1 h-2 bg-slate-800 rounded-full overflow-hidden flex">
                <div className="h-full bg-violet-500 w-1/2" />
                <div className="h-full bg-red-500 w-1/2" />
              </div>
              <button 
                onClick={() => onMomentum('P1', 10)}
                className="text-green-400 hover:bg-green-900/20 p-1 rounded"
              >
                <TrendingUp size={16} />
              </button>
            </div>
            <div className="flex justify-between text-[10px] text-slate-500 mt-1 font-mono">
              <span>SHADOWVIPER (50%)</span>
              <span>LYRA (50%)</span>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-2">
            <button className="py-2 bg-yellow-500/10 text-yellow-500 border border-yellow-500/30 rounded text-xs font-bold hover:bg-yellow-500/20 flex items-center justify-center gap-2">
              <AlertTriangle size={14} /> Carton Jaune
            </button>
            <button className="py-2 bg-red-500/10 text-red-500 border border-red-500/30 rounded text-xs font-bold hover:bg-red-500/20 flex items-center justify-center gap-2">
              <AlertOctagon size={14} /> Carton Rouge
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
