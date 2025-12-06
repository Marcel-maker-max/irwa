import { useState, useEffect } from 'react';
import { Trophy } from 'lucide-react';
import { LEAGUES } from '../data/appData';
import { generateLeagueData } from '../utils/ranking';

export default function ClubsView() {
  const [activeLeague, setActiveLeague] = useState(LEAGUES[0]);
  const [clubsData, setClubsData] = useState([]);

  useEffect(() => {
    setClubsData(generateLeagueData(activeLeague.id, activeLeague.country));
  }, [activeLeague]);

  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      {/* League Selector */}
      <div className="flex overflow-x-auto pb-2 gap-2 scrollbar-hide">
        {LEAGUES.map(league => (
          <button
            key={league.id}
            onClick={() => setActiveLeague(league)}
            className={`flex items-center gap-2 px-4 py-3 rounded-xl border transition-all min-w-max ${
              activeLeague.id === league.id
                ? 'bg-slate-800 border-slate-600 text-white shadow-lg'
                : 'bg-slate-900 border-slate-800 text-slate-500 hover:border-slate-700 hover:text-slate-300'
            }`}
          >
            <span className="text-xl">{league.icon}</span>
            <div className="text-left">
              <div className={`text-xs font-bold uppercase ${activeLeague.id === league.id ? league.color : ''}`}>
                {league.country}
              </div>
              <div className="text-sm font-bold">{league.name}</div>
            </div>
          </button>
        ))}
      </div>

      {/* League Table */}
      <div className="bg-slate-900 rounded-2xl border border-slate-800 overflow-hidden shadow-xl">
        <div className="p-6 border-b border-slate-800 flex justify-between items-center bg-slate-950/30">
          <h2 className="text-xl font-black text-white flex items-center gap-3">
            <Trophy className={activeLeague.color} /> Classement {activeLeague.name}
          </h2>
          <div className="text-xs text-slate-500 font-mono">SAISON 2025 • J24</div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="bg-slate-950 text-slate-500 text-xs uppercase font-bold">
              <tr>
                <th className="p-4 text-center w-16">Rang</th>
                <th className="p-4">Club</th>
                <th className="p-4 text-center">J</th>
                <th className="p-4 text-center">G</th>
                <th className="p-4 text-center">N</th>
                <th className="p-4 text-center">P</th>
                <th className="p-4 text-center hidden md:table-cell">Forme</th>
                <th className="p-4 text-right">Pts</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800">
              {clubsData.map((club, idx) => (
                <tr key={club.id} className="hover:bg-slate-800/50 transition-colors group cursor-pointer">
                  <td className="p-4 text-center font-mono text-slate-400">
                    <div className={`w-6 h-6 rounded flex items-center justify-center mx-auto text-xs font-bold ${
                      idx < 3
                        ? 'bg-yellow-500/20 text-yellow-500 border border-yellow-500/50'
                        : 'bg-slate-800 border border-slate-700'
                    }`}>
                      {club.rank}
                    </div>
                  </td>
                  <td className="p-4">
                    <div className="flex items-center gap-3">
                      <img src={club.logo} className="w-8 h-8 rounded bg-slate-800 shadow-sm" alt={club.name} />
                      <span className="font-bold text-white group-hover:text-violet-400 transition-colors">
                        {club.name}
                      </span>
                    </div>
                  </td>
                  <td className="p-4 text-center text-slate-400">{club.played}</td>
                  <td className="p-4 text-center text-slate-300">{club.won}</td>
                  <td className="p-4 text-center text-slate-400">{club.drawn}</td>
                  <td className="p-4 text-center text-slate-400">{club.lost}</td>
                  <td className="p-4 text-center hidden md:table-cell">
                    <div className="flex gap-1 justify-center">
                      {club.form.map((f, i) => (
                        <div
                          key={i}
                          className={`w-1.5 h-1.5 rounded-full ${
                            f === 'W'
                              ? 'bg-green-500'
                              : f === 'D'
                              ? 'bg-slate-500'
                              : 'bg-red-500'
                          }`}
                        />
                      ))}
                    </div>
                  </td>
                  <td className="p-4 text-right font-black text-white text-lg">{club.points}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
