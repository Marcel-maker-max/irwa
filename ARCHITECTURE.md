# Architecture IRAWA OS

## 🏗️ Overview

IRAWA OS est une application React moderne construite avec:
- **Vite** pour le bundling et le dev server
- **React 18** pour l'UI
- **Tailwind CSS** pour les styles
- **Lucide React** pour les icônes

## 🎯 Flux de données

```
App.jsx (État global)
  ├── activeTab (vue actuelle)
  ├── userType (joueur/arbitre)
  ├── sidebarOpen (état mobile)
  └── isLoggedIn (authentification)
     ↓
  GlobalNavbar (Navigation)
  ├── Menu lateral
  └── Selection d'onglets
     ↓
  Vues (DashboardView, ArenaView, etc.)
  ├── Composants UI
  ├── Données depuis appData.js
  └── Hooks (useAuth)
```

## 🔄 Flow d'authentification

```
App.jsx
  └─ isLoggedIn = false
     └─ Affiche Login screen
  
  └─ isLoggedIn = true
     └─ Affiche GlobalNavbar + MainView
        └─ useAuth hook disponible
```

## 📊 Gestion des données

### Données centralisées (`appData.js`)
```javascript
export const CURRENT_USER = {...}      // Utilisateur connecté
export const PLAYERS_MARKET = [...]    // Marché des joueurs
export const LEAGUES = [...]           // Championnats
export const CLUBS = [...]             // Clubs
export const MARKET_MOVERS = [...]     // Mouvements de marché
export const TIMELINE_EVENTS = [...]   // Événements en direct
export const PLAYERS = [...]           // Joueurs
```

### Utilitaires de données (`utils/ranking.js`)
```javascript
getTierBadge(points)           // Calcul du tier (S/A/B/C/D)
generateLeagueData(id, country) // Génération de clubs pour une ligue
```

## 🎮 Composants principaux

### GlobalNavbar
- Sidebar navigation fixe
- Mode switcher (Joueur/Arbitre)
- Profil utilisateur
- Logout

### MaestroCockpit
- Visible seulement en mode Arbitre
- File d'attente des actions joueurs
- Gestion du momentum
- Cartons jaunes/rouges

### RefereeControls
- Vue principale de l'Arène
- Affichage du match
- Spells/Sorts du joueur
- Flux de combat
- Input pour actions RP

### LiveTimeline
- Events en direct (scoreboard)
- Ajout d'événements (mod only)
- Scroll horizontal

## 🎨 Système de styling

### Tailwind CSS
- Utility-first approach
- Custom colors (slate, violet, red)
- Animations personnalisées dans `index.css`
- Responsive design (md: breakpoint)

### Animations disponibles
- `animate-in` - Fade in
- `slide-in-from-left-2` - Slide depuis gauche
- `slide-in-from-top-4` - Slide depuis haut
- `slide-in-from-bottom-2` - Slide depuis bas
- `fade-in` - Fade simple

## 🔄 État des vues

### DashboardView
```
Affichage:
- LiveTimeline
- Stats (Matchs, Points, Portefeuille)
- Message bienvenue
```

### ArenaView
```
Affichage:
- MaestroCockpit (si arbitre)
- ArèneMatch (avatars + barres de santé)
- Spells (si joueur)
- Chat de combat
```

### RankingsView
```
Affichage:
- Table de classement
- Tiers badges
- Points ELO
```

### MarketView
```
Affichage:
- Mouvements de marché (4 cards)
- Grille de joueurs (6 cards)
- Info volatilité + points ELO
```

### ClubsView
```
Affichage:
- Sélecteur de ligue (5 ligues)
- Table de classement de ligue
- Forme de club (5 derniers matchs)
```

### ProfileView
```
Affichage:
- Carte de licence IRWA
- Tier badge
- Valeur marchande + graphique
- Badges réalisations
- Historique de combat
```

## 🔐 Modes utilisateur

### Mode Joueur
- Peut décrire ses actions RP
- Peut utiliser ses sorts
- Voit le match en temps réel
- Ne voit pas le Maestro Cockpit

### Mode Arbitre (Admin)
- Voit le Maestro Cockpit
- Peut valider/rejeter actions
- Peut contrôler le momentum
- Peut donner des cartons
- Peut ajouter des événements timeline

## 📦 Imports et exports

### Composants React
```javascript
// Components retournent des JSX
export default function ComponentName() {
  return <div>...</div>
}

// Ou export named
export function ComponentName() { ... }
```

### Données et Utils
```javascript
// Exports named
export const DATA = [...]
export const getTierBadge = (points) => { ... }

// Imports
import { PLAYERS, getTierBadge } from '../path'
```

## 🚀 Performance

### Code Splitting
- Chaque vue est un composant séparé
- Lazy loading possible avec `React.lazy()`

### Optimisations
- useCallback pour callbacks
- useRef pour DOM refs
- Memoization possible pour composants lourds

### Bundle Size
- Tailwind CSS tree-shaking
- Minification avec Vite
- Compression gzip côté serveur

## 🔧 Extension

### Ajouter une nouvelle vue
1. Créer `src/views/NewView.jsx`
2. Importer dans `App.jsx`
3. Ajouter dans le switch des vues
4. Ajouter au menu dans `GlobalNavbar`

### Ajouter un composant UI
1. Créer `src/components/UI/NewComponent.jsx`
2. Importer où nécessaire
3. Utiliser avec props

### Ajouter des données
1. Ajouter à `src/data/appData.js`
2. Exporter la constante
3. Importer dans le composant

## 📡 Intégration API

Pour connecter à un backend:

```javascript
// src/api/client.js
const API_URL = process.env.VITE_API_URL || 'http://localhost:3001'

export async function fetchPlayers() {
  const res = await fetch(`${API_URL}/players`)
  return res.json()
}

// Dans un composant
import { fetchPlayers } from '../api/client'

useEffect(() => {
  fetchPlayers().then(setPlayers)
}, [])
```

## 🐛 Debugging

### Browser DevTools
- React DevTools extension
- Network tab pour API
- Console pour logs

### Debug logging
```javascript
console.log('Value:', value)
console.table(array)
console.error('Error:', error)
```

## 📈 Scalabilité

### À court terme
- Ajouter plus de views
- Améliorer les animations
- Ajouter des sounds

### À long terme
- State management (Redux/Zustand)
- Backend API integration
- Authentication (JWT)
- Database persistence

## 🎓 Ressources

- [React Documentation](https://react.dev)
- [Tailwind CSS Docs](https://tailwindcss.com/docs)
- [Vite Docs](https://vitejs.dev)
- [Lucide React Icons](https://lucide.dev)
