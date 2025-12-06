import { Trophy } from 'lucide-react';
import { PLAYERS } from '../data/appData';
import { getTierBadge } from '../utils/ranking';

export default function RankingsView() {
  return (
    <div className="max-w-6xl mx-auto animate-in fade-in duration-500 space-y-8">
      <div className="bg-gradient-to-r from-violet-900 to-indigo-900 rounded-2xl p-8 text-white shadow-2xl shadow-violet-900/20 relative overflow-hidden border border-violet-500/20">
        <div className="relative z-10">
          <h2 className="text-3xl font-black italic uppercase tracking-tight mb-2">
            Classement Officiel
          </h2>
          <p className="text-violet-200 text-sm">
            Basé sur le système de points ELO. Pas de titres, juste la performance.
          </p>
        </div>
        <Trophy className="absolute right-[-20px] bottom-[-40px] text-white/5 w-64 h-64 rotate-12" />
      </div>

      <div className="bg-slate-900 rounded-xl border border-slate-800 overflow-hidden">
        <table className="w-full text-left border-collapse">
          <thead className="bg-slate-950/50 border-b border-slate-800">
            <tr>
              <th className="p-4 text-slate-500 font-bold text-[10px] uppercase w-16 text-center">
                Rang
              </th>
              <th className="p-4 text-slate-500 font-bold text-[10px] uppercase">
                Joueur
              </th>
              <th className="p-4 text-slate-500 font-bold text-[10px] uppercase hidden md:table-cell">
                Tier
              </th>
              <th className="p-4 text-slate-500 font-bold text-[10px] uppercase text-right">
                Points
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-800/50">
            {PLAYERS.sort((a, b) => b.points - a.points).map((player, index) => {
              const tier = getTierBadge(player.points);
              return (
                <tr key={player.id} className="hover:bg-slate-800/30 transition-colors group cursor-pointer">
                  <td className="p-4 text-center font-mono text-slate-400">
                    #{index + 1}
                  </td>
                  <td className="p-4">
                    <div className="flex items-center gap-3">
                      <img
                        src={player.avatar}
                        className="w-8 h-8 rounded-full bg-slate-800"
                        alt={player.name}
                      />
                      <div>
                        <div className="font-bold text-white">{player.name}</div>
                        <div className="text-xs text-slate-500">{player.club}</div>
                      </div>
                    </div>
                  </td>
                  <td className="p-4 hidden md:table-cell">
                    <span
                      className={`text-[10px] font-bold px-2 py-1 rounded border ${tier.color}`}
                    >
                      {tier.icon} {tier.label}
                    </span>
                  </td>
                  <td className="p-4 text-right">
                    <div className="font-mono font-black text-violet-400 text-lg">
                      {player.points}
                    </div>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
