import { Menu, X, LogOut } from 'lucide-react';
import { CURRENT_USER } from '../../data/appData';
import Badge from './Badge';

const GlobalNavbar = ({ activeTab, setActiveTab, onLogout, userType, setUserType, isOpen, toggleSidebar }) => {
  const menuItems = [
    { id: 'dashboard', label: 'Dashboard', icon: 'activity' },
    { id: 'arena', label: 'Arène', icon: 'sword' },
    { id: 'market', label: 'Marché', icon: 'dollar' },
    { id: 'clubs', label: 'Clubs', icon: 'shield' },
    { id: 'rankings', label: 'Classement', icon: 'trophy' },
    { id: 'community', label: 'Communauté', icon: 'message' },
    { id: 'profile', label: 'Profil', icon: 'user' },
  ];

  const getIcon = (iconName) => {
    const icons = {
      activity: '⚡',
      sword: '⚔️',
      dollar: '💰',
      shield: '🛡️',
      trophy: '🏆',
      message: '💬',
      user: '👤',
    };
    return icons[iconName] || '📌';
  };

  return (
    <>
      <div 
        className={`fixed inset-0 bg-black/50 backdrop-blur-sm z-40 md:hidden transition-opacity duration-300 ${
          isOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'
        }`} 
        onClick={toggleSidebar}
      />
      
      <div 
        className={`fixed top-0 left-0 h-full w-64 bg-slate-950 border-r border-slate-800 z-50 flex flex-col transform transition-transform duration-300 ease-in-out ${
          isOpen ? 'translate-x-0' : '-translate-x-full md:translate-x-0'
        }`}
      >
        {/* Header */}
        <div className="p-6 border-b border-slate-800 flex justify-between items-center">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-gradient-to-br from-violet-600 to-indigo-600 rounded-lg flex items-center justify-center text-white font-black text-xl shadow-lg shadow-violet-900/20">
              I
            </div>
            <div>
              <h1 className="text-xl font-black text-white tracking-tighter leading-none">
                IRWA<span className="text-violet-500">.OS</span>
              </h1>
              <span className="text-[10px] text-slate-500 uppercase font-bold tracking-widest">
                Global Network
              </span>
            </div>
          </div>
          <button 
            onClick={toggleSidebar} 
            className="md:hidden text-slate-400 hover:text-white"
          >
            <X size={24} />
          </button>
        </div>

        {/* Navigation */}
        <nav className="flex-1 py-6 px-3 space-y-1 overflow-y-auto scrollbar-thin scrollbar-thumb-slate-700">
          {menuItems.map((item) => (
            <button
              key={item.id}
              onClick={() => {
                setActiveTab(item.id);
                if (window.innerWidth < 768) toggleSidebar();
              }}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 group ${
                activeTab === item.id
                  ? 'bg-violet-600 text-white shadow-lg shadow-violet-900/20 font-bold'
                  : 'text-slate-400 hover:bg-slate-900 hover:text-white font-medium'
              }`}
            >
              <span className="text-xl">{getIcon(item.icon)}</span>
              <span>{item.label}</span>
            </button>
          ))}
        </nav>

        {/* Footer */}
        <div className="p-4 border-t border-slate-800 bg-slate-900/50">
          {/* Mode Toggle */}
          <div className="mb-4 bg-slate-950 rounded-lg p-2 border border-slate-800">
            <label className="flex items-center justify-between cursor-pointer p-1 select-none">
              <span className="text-[10px] font-bold text-slate-500 uppercase">
                {userType === 'admin' ? 'Mode Arbitre' : 'Mode Joueur'}
              </span>
              <div
                className={`w-8 h-4 rounded-full relative transition-colors ${
                  userType === 'admin' ? 'bg-red-500' : 'bg-slate-700'
                }`}
                onClick={() => setUserType(userType === 'player' ? 'admin' : 'player')}
              >
                <div
                  className={`w-2 h-2 bg-white rounded-full absolute top-1 transition-all ${
                    userType === 'admin' ? 'right-1' : 'left-1'
                  }`}
                />
              </div>
            </label>
          </div>

          {/* User Info */}
          <div className="flex items-center gap-3 mb-3">
            <div className="relative">
              <img 
                src={CURRENT_USER.avatar} 
                className="w-10 h-10 rounded-lg bg-slate-800 border border-slate-700"
                alt={CURRENT_USER.name}
              />
              <div className="absolute -bottom-1 -right-1 w-3 h-3 bg-green-500 border-2 border-slate-900 rounded-full" />
            </div>
            <div className="overflow-hidden">
              <p className="text-sm font-bold text-white truncate">{CURRENT_USER.name}</p>
              <p className="text-[10px] text-slate-400 truncate uppercase">
                {userType === 'admin' ? 'Administrateur' : 'Joueur'}
              </p>
            </div>
          </div>

          {/* Logout Button */}
          <button
            onClick={onLogout}
            className="w-full flex items-center justify-center gap-2 px-4 py-2 text-red-400 hover:bg-red-950/30 rounded-lg transition-colors text-xs font-bold border border-transparent hover:border-red-900/50"
          >
            <LogOut size={14} /> DÉCONNEXION
          </button>
        </div>
      </div>
    </>
  );
};

export default GlobalNavbar;
