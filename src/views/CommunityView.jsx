import Badge from '../components/UI/Badge';

export default function CommunityView() {
  return (
    <div className="flex flex-col items-center justify-center h-[60vh] text-center">
      <div className="bg-slate-900 p-8 rounded-full mb-4 border border-slate-800 shadow-xl">
        💬
      </div>
      <h2 className="text-2xl font-bold text-white mb-2">
        Le Hub Social arrive.
      </h2>
      <p className="text-slate-500 max-w-md mx-auto">
        La prochaine mise à jour activera les Fédérations, les Défis directs et le flux d'actualité mondial.
      </p>
      <button className="mt-6 px-6 py-2 bg-slate-800 text-white rounded-lg font-bold border border-slate-700 hover:bg-slate-700 transition-colors">
        Être notifié
      </button>
    </div>
  );
}
