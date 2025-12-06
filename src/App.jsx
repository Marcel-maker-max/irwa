import { useState } from 'react';
import GlobalNavbar from './components/UI/GlobalNavbar';
import DashboardView from './views/DashboardView';
import ArenaView from './views/ArenaView';
import RankingsView from './views/RankingsView';
import MarketView from './views/MarketView';
import ClubsView from './views/ClubsView';
import CommunityView from './views/CommunityView';
import ProfileView from './views/ProfileView';
import { Activity, Sword, Menu } from 'lucide-react';
import './index.css';

export default function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(true);
  const [activeTab, setActiveTab] = useState('dashboard');
  const [userType, setUserType] = useState('player');
  const [sidebarOpen, setSidebarOpen] = useState(false);

  if (!isLoggedIn) {
    return (
      <div className="flex items-center justify-center h-screen bg-slate-950 text-white">
        <button
          onClick={() => setIsLoggedIn(true)}
          className="px-6 py-3 bg-violet-600 rounded-xl font-bold hover:bg-violet-500"
        >
          Entrer dans IRWA
        </button>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-950 text-slate-300 font-sans selection:bg-violet-500/30 flex">
      <GlobalNavbar
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        onLogout={() => setIsLoggedIn(false)}
        userType={userType}
        setUserType={setUserType}
        isOpen={sidebarOpen}
        toggleSidebar={() => setSidebarOpen(!sidebarOpen)}
      />

      <main className="md:ml-64 flex-1 min-h-screen transition-all duration-300 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-slate-900 via-slate-950 to-slate-950">
        {/* Header */}
        <header className="h-16 border-b border-slate-800 bg-slate-950/80 backdrop-blur sticky top-0 z-30 px-8 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <button
              onClick={() => setSidebarOpen(true)}
              className="md:hidden text-white hover:text-slate-300"
            >
              <Menu />
            </button>
            <h1 className="text-lg font-bold text-white capitalize tracking-wide flex items-center gap-2">
              {activeTab === 'arena' && <Sword size={18} className="text-red-500" />}
              {activeTab === 'dashboard' && <Activity size={18} className="text-violet-500" />}
              {activeTab.replace('-', ' ')}
            </h1>
          </div>
          <div className="flex items-center gap-4">
            <div className="hidden md:flex items-center gap-2 bg-slate-900 px-3 py-1.5 rounded-full border border-slate-800">
              <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse shadow-[0_0_5px_rgba(34,197,94,0.8)]" />
              <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">
                Serveur: En Ligne
              </span>
            </div>
          </div>
        </header>

        {/* Content */}
        <div className="p-8 max-w-7xl mx-auto">
          {activeTab === 'dashboard' && <DashboardView userType={userType} />}
          {activeTab === 'arena' && <ArenaView isReferee={userType === 'admin'} />}
          {activeTab === 'rankings' && <RankingsView />}
          {activeTab === 'market' && <MarketView />}
          {activeTab === 'clubs' && <ClubsView />}
          {activeTab === 'community' && <CommunityView />}
          {activeTab === 'profile' && <ProfileView />}
        </div>
      </main>
    </div>
  );
}
