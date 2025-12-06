import { useState, useRef, useEffect } from 'react';
import { Activity, Send, Shield, Pause, Play, AlertOctagon, Gavel } from 'lucide-react';
import Badge from '../UI/Badge';
import MaestroCockpit from '../UI/MaestroCockpit';
import { CURRENT_USER } from '../../data/appData';

export default function RefereeControls({ isReferee }) {
  const [logs, setLogs] = useState([
    { id: 1, time: "20:00", user: "Système", text: "Initialisation de l'Arène v4.2...", type: "system" }
  ]);
  const [pendingActions, setPendingActions] = useState([]);
  const [input, setInput] = useState("");
  const [matchStatus, setMatchStatus] = useState('live');
  const [momentum, setMomentum] = useState(50);

  const scrollRef = useRef(null);

  useEffect(() => {
    if (scrollRef.current) scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
  }, [logs]);

  const submitAction = () => {
    if (!input) return;
    const time = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    const action = {
      id: `${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
      time,
      user: "ShadowViper",
      text: input,
      type: "rp"
    };
    addLog(action);
    setInput("");
  };

  const addLog = (action) => {
    setLogs(prev => [...prev, action]);
  };

  const simulateIncomingAction = () => {
    const time = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    const newAction = {
      id: `${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
      time,
      user: Math.random() > 0.5 ? "ShadowViper" : "Lyra",
      text: "Tente une approche furtive par le flanc gauche en incantant un sort mineur.",
      type: "rp"
    };
    setPendingActions(prev => [...prev, newAction]);
  };

  const validateAction = (action) => {
    addLog({ ...action, type: 'rp' });
    setPendingActions(prev => prev.filter(a => a.id !== action.id));
  };

  const rejectAction = (id) => {
    setPendingActions(prev => prev.filter(a => a.id !== id));
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 h-[calc(100vh-140px)] animate-in fade-in duration-500 relative">
      <div className="lg:col-span-2 flex flex-col gap-4 relative h-full">
        {isReferee && (
          <div className="mb-2">
            <MaestroCockpit
              pendingActions={pendingActions}
              onValidate={validateAction}
              onReject={rejectAction}
              onMomentum={(p, v) => setMomentum(m => Math.min(100, Math.max(0, m + v)))}
              matchStatus={matchStatus}
              onStatusChange={setMatchStatus}
            />
            <button
              onClick={simulateIncomingAction}
              className="text-xs text-slate-500 underline hover:text-white mb-2"
            >
              (Debug) Simuler une action joueur entrante
            </button>
          </div>
        )}

        <div
          className={`flex-1 bg-slate-950 rounded-2xl border ${
            isReferee ? 'border-red-900/50' : 'border-slate-700'
          } relative overflow-hidden group shadow-2xl flex flex-col justify-between min-h-[300px]`}
        >
          {matchStatus === 'paused' && (
            <div className="absolute inset-0 bg-black/80 z-50 flex items-center justify-center backdrop-blur-sm">
              <div className="text-center">
                <Pause size={64} className="mx-auto text-white mb-4 animate-pulse" />
                <h2 className="text-3xl font-black text-white tracking-widest">
                  MATCH SUSPENDU
                </h2>
                <p className="text-slate-400 mt-2 font-mono">
                  Décision arbitrale en cours...
                </p>
              </div>
            </div>
          )}

          <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&q=80')] bg-cover bg-center opacity-20" />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-transparent" />

          <div className="relative z-10 p-6 flex justify-between items-start">
            <div className="bg-black/60 backdrop-blur px-3 py-1.5 rounded-lg text-xs text-slate-200 border border-white/10 font-bold flex items-center gap-2">
              📍 Ruines Oubliées
            </div>

            <div className="absolute top-6 left-1/2 transform -translate-x-1/2 w-1/3 h-2 bg-slate-800 rounded-full overflow-hidden border border-slate-600 shadow-lg">
              <div
                className="h-full bg-gradient-to-r from-violet-600 via-white to-red-600 opacity-80"
                style={{
                  width: '100%',
                  maskImage: `linear-gradient(to right, transparent ${momentum - 5}%, black ${momentum}%, transparent ${momentum + 5}%)`
                }}
              />
              <div className="absolute top-0 bottom-0 w-1 bg-white left-1/2 transform -translate-x-1/2" />
              <div
                className="absolute top-0 bottom-0 w-2 bg-yellow-400 transition-all duration-500"
                style={{ left: `${momentum}%` }}
              />
            </div>

            <div className="bg-red-600/20 border border-red-500/50 px-3 py-1 rounded text-[10px] text-red-400 font-bold animate-pulse flex items-center gap-2">
              <div className="w-2 h-2 bg-red-500 rounded-full" /> EN DIRECT
            </div>
          </div>

          <div className="relative z-10 p-6 mt-auto">
            <div className="flex justify-between items-end">
              <div>
                <div className="flex items-end gap-3 mb-2">
                  <img
                    src={CURRENT_USER.avatar}
                    className="w-16 h-16 rounded-xl border-2 border-violet-500 bg-slate-900"
                    alt="ShadowViper"
                  />
                  <div>
                    <div className="text-3xl font-black text-white tracking-tighter leading-none">
                      SHADOWVIPER
                    </div>
                    <span className="text-xs font-bold text-violet-400">
                      Lions Indomptables
                    </span>
                  </div>
                </div>
                <div className="w-64 h-4 bg-slate-900 rounded-full border border-slate-700 overflow-hidden relative shadow-inner">
                  <div className="h-full bg-green-500 w-[80%] shadow-[0_0_15px_rgba(34,197,94,0.6)]" />
                  <span className="absolute inset-0 flex items-center justify-center text-[10px] font-bold text-white/80">
                    80 / 100
                  </span>
                </div>
              </div>

              <div className="text-4xl font-black text-slate-700 italic opacity-50 mb-4">
                VS
              </div>

              <div className="text-right">
                <div className="flex flex-row-reverse items-end gap-3 mb-2">
                  <img
                    src="https://api.dicebear.com/7.x/avataaars/svg?seed=Lyra"
                    className="w-16 h-16 rounded-xl border-2 border-red-500 bg-slate-900"
                    alt="Lyra"
                  />
                  <div>
                    <div className="text-3xl font-black text-white tracking-tighter leading-none">
                      LYRA
                    </div>
                    <span className="text-xs font-bold text-red-400">
                      Éléphants de Fer
                    </span>
                  </div>
                </div>
                <div className="w-64 h-4 bg-slate-900 rounded-full border border-slate-700 overflow-hidden ml-auto relative shadow-inner">
                  <div className="h-full bg-red-500 w-[60%] shadow-[0_0_15px_rgba(239,68,68,0.6)]" />
                  <span className="absolute inset-0 flex items-center justify-center text-[10px] font-bold text-white/80">
                    60 / 100
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {!isReferee && (
          <div className="h-24 bg-slate-900 rounded-xl border border-slate-800 p-4 grid grid-cols-4 gap-4">
            {CURRENT_USER.spells.map((spell) => (
              <button
                key={spell.id}
                onClick={() => setInput(spell.name)}
                className="bg-slate-800 hover:bg-slate-750 rounded-lg border border-slate-700 hover:border-violet-500 transition-all flex flex-col items-center justify-center group relative overflow-hidden"
              >
                <div className="absolute inset-0 bg-violet-500/10 translate-y-full group-hover:translate-y-0 transition-transform" />
                <span className="text-2xl relative z-10 mb-1">✨</span>
                <span className="text-xs font-bold text-slate-400 group-hover:text-white relative z-10">
                  {spell.name}
                </span>
                <span className="absolute top-1 right-1 text-[9px] text-slate-600 font-mono">
                  {spell.cost} MP
                </span>
              </button>
            ))}
            <button className="bg-slate-800/50 border border-slate-700/50 rounded-lg flex flex-col items-center justify-center text-slate-500 cursor-not-allowed">
              <span className="text-xl mb-1">🔒</span>
              <span className="text-[10px] uppercase font-bold">Ultimate</span>
            </button>
          </div>
        )}
      </div>

      <div className="bg-slate-900 rounded-2xl border border-slate-800 flex flex-col shadow-2xl overflow-hidden h-full">
        <div className="p-4 border-b border-slate-800 bg-slate-950/50 flex justify-between items-center">
          <h3 className="font-bold text-white text-sm uppercase tracking-wider flex items-center gap-2">
            <Activity size={16} className="text-blue-500" /> Flux de Combat
          </h3>
          {isReferee && (
            <span className="bg-red-900/50 text-red-200 border border-red-500/50 text-[10px] font-bold px-2 py-0.5 rounded">
              MODE MAESTRO
            </span>
          )}
        </div>

        <div
          className="flex-1 overflow-y-auto p-4 space-y-4 font-mono text-sm scrollbar-thin scrollbar-thumb-slate-700 scrollbar-track-slate-900 min-h-0"
          ref={scrollRef}
        >
          {logs.map((log) => (
            <div
              key={log.id}
              className={`animate-in fade-in slide-in-from-bottom-2 duration-300 ${
                log.type === 'system' ? 'text-center my-6 text-xs text-slate-500' : ''
              }`}
            >
              {log.type === 'system' && (
                <span className="text-[10px] text-slate-500 uppercase tracking-widest border-b border-slate-800 pb-1">
                  {log.text}
                </span>
              )}

              {log.type === 'referee' && (
                <div className="bg-red-950/20 border-l-2 border-red-500 p-3 rounded-r text-red-200 text-xs">
                  <div className="flex items-center gap-2 font-bold mb-1 uppercase">
                    <Gavel size={12} /> Décision Arbitrale
                  </div>
                  {log.text}
                </div>
              )}

              {log.type === 'rp' && (
                <div className={`group`}>
                  <div className="flex gap-2 mb-1 items-baseline">
                    <span className="text-[10px] text-slate-600">[{log.time}]</span>
                    <span
                      className={`font-bold text-xs uppercase ${
                        log.user === 'ShadowViper' ? 'text-violet-400' : 'text-orange-400'
                      }`}
                    >
                      {log.user}
                    </span>
                  </div>
                  <div className="text-slate-300 bg-slate-800/40 p-3 rounded-xl border border-slate-700/50 leading-relaxed text-sm shadow-sm group-hover:border-slate-600 transition-colors">
                    {log.text}
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>

        <div className="p-4 border-t border-slate-800 bg-slate-900 relative z-20">
          <div className="relative">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder={
                isReferee ? "Annonce officielle..." : "Décrivez votre action RP..."
              }
              className={`w-full bg-slate-950 border rounded-xl py-3 px-4 pr-10 text-white focus:outline-none transition-colors ${
                isReferee
                  ? 'border-red-900 focus:border-red-500 placeholder-red-900/50'
                  : 'border-slate-700 focus:border-violet-500'
              }`}
              onKeyDown={(e) => e.key === 'Enter' && !isReferee && submitAction()}
            />
            <button
              onClick={!isReferee ? submitAction : undefined}
              className="absolute right-2 top-2 p-1.5 bg-slate-800 rounded-lg text-slate-400 hover:text-white hover:bg-slate-700 transition-colors"
            >
              <Send size={16} />
            </button>
          </div>
          <div className="text-[10px] text-slate-600 mt-2 text-center flex justify-center items-center gap-1">
            <Shield size={10} /> Zone RP sécurisée et enregistrée par IRWA.
          </div>
        </div>
      </div>
    </div>
  );
}
