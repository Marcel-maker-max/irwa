import { Activity } from 'lucide-react';
import LiveTimeline from '../components/UI/LiveTimeline';

export default function DashboardView({ userType }) {
  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      <LiveTimeline isMod={userType === 'admin'} />
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-slate-900 border border-slate-800 p-6 rounded-2xl">
          <h3 className="text-slate-500 text-xs font-bold uppercase tracking-wider">
            Matchs Joués
          </h3>
          <p className="text-3xl font-black text-white mt-2">14</p>
        </div>
        <div className="bg-slate-900 border border-slate-800 p-6 rounded-2xl">
          <h3 className="text-slate-500 text-xs font-bold uppercase tracking-wider">
            Points ELO
          </h3>
          <p className="text-3xl font-black text-amber-400 mt-2">1950</p>
        </div>
        <div className="bg-slate-900 border border-slate-800 p-6 rounded-2xl">
          <h3 className="text-slate-500 text-xs font-bold uppercase tracking-wider">
            Portefeuille
          </h3>
          <p className="text-3xl font-black text-emerald-400 mt-2">
            850k <span className="text-sm text-emerald-600">FCFA</span>
          </p>
        </div>
      </div>
      <div className="bg-slate-900 rounded-2xl border border-slate-800 p-8 text-center">
        <h2 className="text-2xl font-bold text-white mb-2">
          Bienvenue sur IRWA OS
        </h2>
        <p className="text-slate-400 max-w-lg mx-auto">
          La plateforme centrale pour gérer votre carrière, vos combats et votre économie.
        </p>
      </div>
    </div>
  );
}
