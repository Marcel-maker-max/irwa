export const getTierBadge = (points) => {
    if (points >= 3000) return { 
        label: "Tier S", 
        color: "bg-slate-950 text-violet-200 border-violet-500 shadow-[0_0_15px_rgba(139,92,246,0.6)]", 
        icon: "🖤" 
    };
    if (points >= 2500) return { 
        label: "Tier A", 
        color: "bg-red-900/50 text-red-200 border-red-500 shadow-[0_0_10px_rgba(239,68,68,0.4)]", 
        icon: "🔥" 
    };
    if (points >= 2000) return { 
        label: "Tier B", 
        color: "bg-purple-900/50 text-purple-200 border-purple-500", 
        icon: "🟣" 
    };
    if (points >= 1500) return { 
        label: "Tier C", 
        color: "bg-blue-900/50 text-blue-200 border-blue-500", 
        icon: "🔵" 
    };
    return { 
        label: "Tier D", 
        color: "bg-slate-800 text-slate-400 border-slate-600", 
        icon: "⚪" 
    };
};

export const generateLeagueData = (leagueId, countryName) => {
    const prefixes = ["FC", "AS", "Racing", "Sporting", "Union", "Dynamo", "Olympique", "Stade", "Real", "Inter"];
    const suffixes = ["United", "City", "Athletic", "Club", "Warriors", "Lions", "Stars", "Elite", "Pro", "Academy"];
    
    return Array.from({ length: 10 }, (_, i) => ({
        id: `${leagueId}-${i}`,
        rank: i + 1,
        name: `${prefixes[i]} ${countryName} ${suffixes[i]}`,
        logo: `https://api.dicebear.com/7.x/identicon/svg?seed=${leagueId}-${i}`,
        points: 85 - (i * 3) + Math.floor(Math.random() * 5),
        played: 24,
        won: 20 - i,
        drawn: Math.floor(Math.random() * 5),
        lost: i + Math.floor(Math.random() * 3),
        form: Array.from({length: 5}, () => Math.random() > 0.5 ? 'W' : Math.random() > 0.5 ? 'D' : 'L'),
        value: `${(10 - i) * 100 + 50} M FCFA`
    }));
};
