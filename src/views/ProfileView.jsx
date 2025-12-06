import { Globe, QrCode, TrendingUp, History } from 'lucide-react';
import { CURRENT_USER } from '../data/appData';
import { getTierBadge } from '../utils/ranking';

export default function ProfileView() {
  const userRank = getTierBadge(CURRENT_USER.rank_points);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 animate-in fade-in duration-500">
      {/* License Card */}
      <div className="bg-gradient-to-br from-slate-900 to-slate-950 rounded-2xl border border-slate-700 overflow-hidden relative group shadow-2xl">
        <div className="p-6 border-b border-slate-800 flex justify-between items-center bg-slate-900/50">
          <div className="flex items-center gap-2">
            <Globe size={16} className="text-violet-400" />
            <span className="text-xs font-bold text-slate-400 tracking-widest uppercase">
              Licence IRWA
            </span>
          </div>
          <QrCode size={24} className="text-white opacity-50" />
        </div>

        <div className="p-8 flex flex-col items-center">
          {/* Avatar */}
          <div className="relative mb-6">
            <div className="w-32 h-32 rounded-2xl border-4 border-slate-800 bg-slate-900 overflow-hidden shadow-lg relative z-10">
              <img src={CURRENT_USER.avatar} className="w-full h-full" alt={CURRENT_USER.name} />
            </div>
            <div className={`absolute -top-4 -right-4 z-20 px-3 py-1 rounded-lg shadow-lg border font-bold text-xs flex items-center gap-1 ${userRank.color}`}>
              {userRank.icon} {userRank.label}
            </div>
          </div>

          {/* User Info */}
          <h2 className="text-3xl font-black text-white mb-1 tracking-tight">
            {CURRENT_USER.rp_name}
          </h2>
          <p className="text-slate-500 font-medium mb-6">{CURRENT_USER.name}</p>

          {/* License Details */}
          <div className="w-full bg-slate-800/50 rounded-xl p-4 border border-slate-700/50 font-mono text-sm space-y-3 mb-6">
            <div className="flex justify-between border-b border-slate-700 pb-2">
              <span className="text-slate-500">ID Licence</span>
              <span className="text-violet-400 font-bold">{CURRENT_USER.license_id}</span>
            </div>
            <div className="flex justify-between border-b border-slate-700 pb-2">
              <span className="text-slate-500">Club</span>
              <span className="text-white">{CURRENT_USER.club}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-500">Points RP</span>
              <span className="text-white font-bold">{CURRENT_USER.rank_points} pts</span>
            </div>
          </div>

          {/* Market Value */}
          <div className="w-full">
            <div className="text-xs text-slate-500 uppercase font-bold mb-2 flex justify-between">
              <span>Valeur Marchande</span>
              <TrendingUp size={14} className="text-green-500" />
            </div>
            <div className="text-3xl font-black text-emerald-400 mb-2 flex items-end gap-2">
              {CURRENT_USER.market_value}
              <span className="text-sm text-green-500 font-medium mb-1">+5%</span>
            </div>
            <div className="h-16 w-full flex items-end gap-1 mb-2">
              {CURRENT_USER.value_history.map((val, i) => (
                <div
                  key={i}
                  className="flex-1 bg-emerald-500/20 hover:bg-emerald-500 rounded-t transition-all relative group"
                  style={{ height: `${(val / 800) * 100}%` }}
                />
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Right Column */}
      <div className="lg:col-span-2 space-y-6">
        {/* Badges */}
        <div className="bg-slate-900 rounded-2xl border border-slate-800 p-6">
          <h3 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
            🏅 Badges & Distinctions
          </h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {CURRENT_USER.badges.map(badge => (
              <div
                key={badge.id}
                className="bg-slate-800 p-3 rounded-xl border border-slate-700 flex flex-col items-center text-center group hover:border-violet-500 transition-colors"
              >
                <div className={`p-2 rounded-full bg-slate-900 mb-2 ${badge.color}`}>
                  ⭐
                </div>
                <div className="text-xs font-bold text-white mb-1">{badge.name}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Match History */}
        <div className="bg-slate-900 rounded-2xl border border-slate-800 p-6">
          <div className="flex justify-between items-center mb-4">
            <h3 className="text-lg font-bold text-white flex items-center gap-2">
              <History className="text-blue-400" /> Historique de Combat
            </h3>
          </div>
          <div className="overflow-hidden rounded-xl border border-slate-800">
            <table className="w-full text-left text-sm">
              <thead className="bg-slate-950 text-slate-500 text-xs uppercase font-bold">
                <tr>
                  <th className="p-3">Résultat</th>
                  <th className="p-3">Adversaire</th>
                  <th className="p-3">Score</th>
                  <th className="p-3">Points</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800 bg-slate-900/50">
                {CURRENT_USER.match_history.map(match => (
                  <tr key={match.id} className="hover:bg-slate-800 transition-colors">
                    <td className="p-3">
                      <span
                        className={`text-xs font-bold px-2 py-1 rounded ${
                          match.result === 'Victoire'
                            ? 'bg-green-900/20 text-green-400'
                            : 'bg-red-900/20 text-red-400'
                        }`}
                      >
                        {match.result}
                      </span>
                    </td>
                    <td className="p-3 font-bold text-slate-300">{match.opponent}</td>
                    <td className="p-3 font-mono text-slate-400">{match.score}</td>
                    <td
                      className={`p-3 font-bold ${
                        match.points.startsWith('+')
                          ? 'text-green-400'
                          : 'text-red-400'
                      }`}
                    >
                      {match.points}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}
