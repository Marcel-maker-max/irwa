# IRAWA OS - Platform Principale

## Structure du Projet

```
irawa/
├── src/
│   ├── components/
│   │   ├── UI/
│   │   │   ├── Badge.jsx                 # Composant de badge réutilisable
│   │   │   ├── GlobalNavbar.jsx          # Barre de navigation principale
│   │   │   ├── LiveTimeline.jsx          # Timeline des événements en direct
│   │   │   └── MaestroCockpit.jsx        # Cockpit pour les arbitres
│   │   └── Arena/
│   │       ├── MaestroCockpit.jsx        # Redirection vers UI/MaestroCockpit
│   │       └── RefereeControls.jsx       # Contrôles de l'arène et du RP
│   ├── data/
│   │   ├── appData.js                    # Données centralisées de l'app
│   │   ├── current_user.js               # (Legacy) Données utilisateur
│   │   ├── players.js                    # (Legacy) Données des joueurs
│   │   └── ... autres fichiers data
│   ├── hooks/
│   │   └── useAuth.js                    # Hook d'authentification
│   ├── utils/
│   │   ├── ranking.js                    # Utilitaires de classement et génération de données
│   │   ├── generators.js                 # Générateurs d'IDs et formatages
│   │   └── ... autres utilitaires
│   ├── views/
│   │   ├── DashboardView.jsx             # Vue du tableau de bord
│   │   ├── ArenaView.jsx                 # Vue de l'arène
│   │   ├── RankingsView.jsx              # Vue des classements
│   │   ├── MarketView.jsx                # Vue du marché des transferts
│   │   ├── ClubsView.jsx                 # Vue des clubs et championnats
│   │   ├── ProfileView.jsx               # Vue du profil
│   │   └── CommunityView.jsx             # Vue de la communauté
│   ├── App.jsx                           # Composant principal
│   ├── main.jsx                          # Point d'entrée React
│   └── index.css                         # Styles globaux + Tailwind
├── index.html
├── package.json
├── tailwind.config.js
├── postcss.config.js
├── vite.config.js
└── README.md
```

## Installation

```bash
npm install
```

## Démarrage du développement

```bash
npm run dev
```

## Build pour la production

```bash
npm run build
```

## Aperçu de la production

```bash
npm run preview
```

## Fonctionnalités principales

### 🎮 Dashboard
- Vue d'ensemble de la plateforme
- Statistiques utilisateur
- Timeline des événements

### ⚔️ Arène
- Système de combat RP en direct
- Mode Arbitre (Maestro Cockpit)
- Mode Joueur (Actions de combat)
- Gestion du momentum match

### 📊 Classements
- Classement par points ELO
- Système de Tiers (S, A, B, C, D)
- Historique des performances

### 💰 Marché des Transferts
- Cotations des joueurs
- Mouvements de marché
- Volatilité et tendances
- Cartes de joueurs détaillées

### 🏆 Clubs
- Championnats par nation
- Classements des clubs
- Statistiques par ligue

### 👤 Profil
- Licence IRWA
- Valeur marchande
- Badges et réalisations
- Historique de combat

### 🌐 Communauté
- Hub social (à venir)
- Fédérations
- Défis directs

## Configuration Tailwind CSS

Le projet utilise Tailwind CSS avec une palette de couleurs personnalisée:
- Couleur primaire: Violet (#6366f1)
- Couleur secondaire: Red (#ef4444)
- Arrière-plan: Slate-950 (#0f172a)

## Système d'authentification

Utilise le hook `useAuth` pour gérer:
- Login
- Logout
- Register

## Mode Arbitre vs Mode Joueur

- **Mode Joueur**: Peut décrire ses actions RP et utiliser des sorts
- **Mode Arbitre**: Accès au Maestro Cockpit pour valider les actions et gérer le match

## Styles et Thèmes

Tous les styles utilisent Tailwind CSS avec classe utility-first. Les animations personnalisées sont définies dans `index.css`.

## Support des navigateurs

- Chrome/Edge (dernières versions)
- Firefox (dernières versions)
- Safari (dernières versions)

## Licences

Tout le contenu IRWA.
