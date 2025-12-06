import { DollarSign, TrendingUp, TrendingDown, Activity, Briefcase } from 'lucide-react';
import { PLAYERS_MARKET, MARKET_MOVERS } from '../data/appData';

export default function MarketView() {
  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      <div className="flex justify-between items-end">
        <div>
          <h2 className="text-2xl font-bold text-white flex items-center gap-2">
            <DollarSign className="text-emerald-400" /> Marché des Transferts
          </h2>
          <p className="text-slate-400 text-sm">
            Volume 24h: <span className="text-white font-bold">2.5 Mrd FCFA</span>
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        {MARKET_MOVERS.map((mover, idx) => (
          <div key={idx} className="bg-slate-900 p-4 rounded-xl border border-slate-800 flex flex-col justify-between relative overflow-hidden">
            <div className={`absolute right-0 top-0 p-2 opacity-10 ${mover.trend === 'up' ? 'text-green-500' : 'text-red-500'}`}>
              {mover.trend === 'up' ? <TrendingUp size={48} /> : <TrendingDown size={48} />}
            </div>
            <div className="flex justify-between items-start mb-2">
              <span className="font-bold text-white text-lg">{mover.name}</span>
              <span className={`text-xs font-bold px-2 py-1 rounded ${mover.trend === 'up' ? 'bg-green-900/20 text-green-400' : 'bg-red-900/20 text-red-400'}`}>
                {mover.change}
              </span>
            </div>
            <span className="text-white font-mono font-bold">{mover.value}</span>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {PLAYERS_MARKET.map((player) => (
          <div key={player.id} className="bg-slate-900 rounded-xl border border-slate-800 overflow-hidden hover:border-emerald-500/50 transition-all group relative flex flex-col">
            <div className="h-32 bg-slate-800 relative overflow-hidden">
              <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-slate-700/50 via-slate-900 to-slate-900" />
              <div className="absolute top-4 right-4 bg-slate-950/80 backdrop-blur border border-slate-700 px-2 py-1 rounded text-[10px] font-bold text-white uppercase">
                {player.status}
              </div>
              <div className="absolute -bottom-10 left-1/2 transform -translate-x-1/2">
                <div className="w-20 h-20 rounded-2xl bg-slate-900 border-4 border-slate-800 shadow-xl overflow-hidden">
                  <img src={player.avatar} className="w-full h-full object-cover" alt={player.name} />
                </div>
              </div>
            </div>

            <div className="pt-12 p-5 flex-1 flex flex-col text-center">
              <h3 className="text-lg font-black text-white uppercase tracking-wide">{player.name}</h3>
              <p className="text-xs text-slate-500 font-bold mb-4">{player.club}</p>

              <div className="grid grid-cols-2 gap-2 mb-4 text-left bg-slate-950/50 p-3 rounded-lg border border-slate-800/50">
                <div>
                  <div className="text-[10px] text-slate-500 uppercase">Volatilité</div>
                  <div className={`text-xs font-bold ${player.volatility === 'high' ? 'text-red-400' : 'text-blue-400'}`}>
                    {player.volatility === 'high' ? 'ÉLEVÉE ⚡' : 'FAIBLE 🛡️'}
                  </div>
                </div>
                <div>
                  <div className="text-[10px] text-slate-500 uppercase">Points ELO</div>
                  <div className="text-xs font-bold text-violet-400">{player.points}</div>
                </div>
              </div>

              <div className="mt-auto">
                <div className="flex justify-between items-center mb-3">
                  <span className="text-xs font-bold text-slate-400">COTE ACTUELLE</span>
                  <div className="text-right">
                    <div className="text-lg font-black text-white leading-none">{player.value} <span className="text-xs text-slate-500">{player.currency}</span></div>
                    <div className={`text-[10px] font-bold flex items-center justify-end gap-1 ${player.trend === 'up' ? 'text-green-500' : player.trend === 'down' ? 'text-red-500' : 'text-slate-500'}`}>
                      {player.trend === 'up' ? <TrendingUp size={10} /> : player.trend === 'down' ? <TrendingDown size={10} /> : <Activity size={10} />}
                      {player.trend === 'up' ? '+2.4%' : player.trend === 'down' ? '-1.1%' : '0.0%'}
                    </div>
                  </div>
                </div>
                <button className="w-full py-2.5 bg-emerald-600 hover:bg-emerald-500 text-white text-sm font-bold rounded-lg transition-colors shadow-lg shadow-emerald-900/20 flex items-center justify-center gap-2">
                  <Briefcase size={16} /> Négocier Contrat
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
