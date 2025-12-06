export const LEAGUES = [
    { id: 'cmr', name: "Ligue 1 Cameroun", country: "Cameroun", icon: "🇨🇲", color: "text-green-500" },
    { id: 'civ', name: "Ligue 1 Ivoire", country: "Côte d'Ivoire", icon: "🇨🇮", color: "text-orange-500" },
    { id: 'gab', name: "National Foot 1", country: "Gabon", icon: "🇬🇦", color: "text-yellow-500" },
    { id: 'cgo', name: "Ligue 1 Congo", country: "Congo", icon: "🇨🇬", color: "text-green-400" },
    { id: 'bfa', name: "Ligue 1 Fasofoot", country: "Burkina Faso", icon: "🇧🇫", color: "text-red-500" },
];

export const CURRENT_USER = {
  id: 1,
  name: "ShadowViper",
  rp_name: "Viperion",
  license_id: "IRWA-CMR-8842-X",
  email: "viper@irwa.gg",
  role: "Mage de Guerre",
  rank_points: 1950,
  club: "Lions Indomptables RP",
  clubId: 1,
  avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=ShadowViper",
  wallet: 850000, 
  market_value: "650 M FCFA",
  value_history: [500, 520, 580, 570, 600, 630, 650],
  stats: { wins: 14, losses: 3 },
  spells: [
    { id: 1, name: "Boule de Feu", cost: 20, type: 'offense' },
    { id: 2, name: "Bouclier d'Ether", cost: 15, type: 'defense' },
    { id: 3, name: "Éclair Vif", cost: 30, type: 'offense' }
  ],
  badges: [
      { id: 1, name: "Première Victoire", icon: "Trophy", color: "text-yellow-400", desc: "Victoire officielle." },
      { id: 2, name: "Stratège", icon: "Activity", color: "text-blue-400", desc: "Victoire tactique." },
  ],
  match_history: [
      { id: 101, opponent: "Lyra", result: "Défaite", score: "1-2", points: "-15", date: "Hier", event: "Ligue CMR" },
      { id: 102, opponent: "Kaelthas", result: "Victoire", score: "KO", points: "+25", date: "Il y a 2j", event: "Amical" },
  ]
};

export const PLAYERS_MARKET = [
  { id: 1, name: "Kaelthas", club: "FC Cameroun United", role: "Mage", value: 850, currency: "M FCFA", points: 2800, trend: "up", volatility: "high", status: "Transfert", avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Kaelthas" },
  { id: 2, name: "Lyra", club: "AS Ivoire City", role: "Assassin", value: 1.2, currency: "Mrd FCFA", points: 3150, trend: "up", volatility: "low", status: "Intouchable", avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Lyra" },
  { id: 3, name: "Gorrok", club: "Racing Gabon Athletic", role: "Tank", value: 420, currency: "M FCFA", points: 1450, trend: "down", volatility: "medium", status: "Libre", avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Gorrok" },
  { id: 4, name: "Sylas", club: "Sans Club", role: "Support", value: 150, currency: "M FCFA", points: 1200, trend: "stable", volatility: "low", status: "Prêt", avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Sylas" },
  { id: 5, name: "Azura", club: "Union Congo Club", role: "Healer", value: 920, currency: "M FCFA", points: 2100, trend: "up", volatility: "high", status: "Transfert", avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Azura" },
  { id: 6, name: "Brocks", club: "Dynamo Faso Warriors", role: "Tank", value: 330, currency: "M FCFA", points: 1300, trend: "stable", volatility: "medium", status: "Transfert", avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Brocks" },
];

export const TIMELINE_EVENTS = [
    { id: 1, time: "09:00", title: "Ouverture Bourse", type: "info" },
    { id: 2, time: "10:15", title: "Kaelthas coté à 850M (+5%)", type: "market_up" },
    { id: 3, time: "11:45", title: "Rumeur: Lyra vers Gabon ?", type: "rumor" },
];

export const PLAYERS = [
  { id: 1, name: "Kaelthas", club: "Panthères Noires", role: "Mage", value: "850 M FCFA", points: 2800, avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Kaelthas" },
  { id: 2, name: "Lyra", club: "Éléphants de Fer", role: "Assassin", value: "1.2 Mrd FCFA", points: 3150, avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Lyra" },
  { id: 3, name: "Gorrok", club: "Diables Rouges", role: "Tank", value: "420 M FCFA", points: 1450, avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Gorrok" },
  { id: 4, name: "Sylas", club: "Sans Club", role: "Support", value: "150 M FCFA", points: 1200, avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Sylas" },
];

export const CLUBS = [
  { 
    id: 1, name: "Lions Indomptables RP", tag: "LIRP", 
    logo: "https://api.dicebear.com/7.x/identicon/svg?seed=Lions",
    description: "La puissance brute du Cameroun.",
    members: 12, prestige: 1540, owner: "Zenith",
    country: "Cameroun", rank: 3,
  },
  { 
    id: 2, name: "Éléphants de Fer", tag: "EDF", 
    logo: "https://api.dicebear.com/7.x/identicon/svg?seed=Elephants",
    description: "Sagesse et force. La fierté de la Côte d'Ivoire.",
    members: 8, prestige: 1890, owner: "Lyra",
    country: "Cote Ivoire", rank: 1,
  },
  { 
    id: 3, name: "Étalons Sacrés", tag: "ETS", 
    logo: "https://api.dicebear.com/7.x/identicon/svg?seed=Etalons",
    description: "Vitesse et esprit. Les gardiens du Burkina.",
    members: 15, prestige: 1320, owner: "Gorrok",
    country: "Burkina Faso", rank: 12,
  }
];

export const MARKET_MOVERS = [
  { name: "Kaelthas", value: "850 M FCFA", change: "+12%", trend: "up" },
  { name: "Gorrok", value: "420 M FCFA", change: "-4.5%", trend: "down" },
  { name: "Lyra", value: "1.2 Mrd FCFA", change: "+2.1%", trend: "up" },
  { name: "Sylas", value: "150 M FCFA", change: "-1.2%", trend: "down" },
];
