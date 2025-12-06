# IRAWA OS - Guide d'Installation et Déploiement

## ✅ Prérequis

- Node.js 16+ 
- npm ou yarn
- Un navigateur moderne (Chrome, Firefox, Safari, Edge)

## 📦 Installation

### 1. Installer les dépendances
```bash
npm install
```

Cela installera:
- **react**: ^18.2.0 - Framework UI
- **react-dom**: ^18.2.0 - DOM rendering
- **react-router-dom**: ^6.20.0 - Routage (optionnel si non utilisé)
- **lucide-react**: Icônes (déjà utilisées dans le code)
- **tailwindcss**: ^3.4.0 - Framework CSS
- **postcss**: ^8.4.0 - Post-processeur CSS
- **autoprefixer**: ^10.4.0 - Préfixes CSS automatiques
- **@vitejs/plugin-react**: ^4.2.0 - Plugin Vite React
- **vite**: ^5.0.0 - Build tool

### 2. Configuration Tailwind

Tailwind est déjà configuré dans:
- `tailwind.config.js` - Configuration
- `postcss.config.js` - Configuration PostCSS
- `src/index.css` - Directives Tailwind

## 🚀 Démarrage

### Mode développement
```bash
npm run dev
```

L'application s'ouvrira automatiquement sur `http://localhost:3000`

### Mode production
```bash
npm run build
```

Les fichiers de production seront dans le dossier `dist/`

### Prévisualisation production
```bash
npm run preview
```

## 📁 Structure des fichiers

### Components
- **UI/** - Composants réutilisables
  - `Badge.jsx` - Badges de statut
  - `GlobalNavbar.jsx` - Navigation principale
  - `LiveTimeline.jsx` - Timeline des événements
  - `MaestroCockpit.jsx` - Cockpit arbitre

- **Arena/** - Composants spécifiques à l'arène
  - `RefereeControls.jsx` - Contrôles du match/RP
  - `MaestroCockpit.jsx` - Redirection vers UI

### Data
- `appData.js` - Données centralisées (JOUEURS, LIGUES, CLUBS, etc.)
- Autres fichiers pour compatibilité

### Hooks
- `useAuth.js` - Gestion de l'authentification

### Utils
- `ranking.js` - Système de Tiers et génération de données
- `generators.js` - Générateurs d'IDs et formatages

### Views
- `DashboardView.jsx` - Tableau de bord
- `ArenaView.jsx` - Arène de combat
- `RankingsView.jsx` - Classements
- `MarketView.jsx` - Marché des transferts
- `ClubsView.jsx` - Clubs et championnats
- `ProfileView.jsx` - Profil utilisateur
- `CommunityView.jsx` - Communauté

## 🎨 Personnalisation Tailwind

### Ajouter des couleurs
Modifier `tailwind.config.js`:
```javascript
theme: {
  extend: {
    colors: {
      'custom': '#YOUR_COLOR',
    }
  }
}
```

### Ajouter des animations
Modifier `tailwind.config.js`:
```javascript
animation: {
  'custom': 'customAnim 0.5s ease-in-out',
},
keyframes: {
  customAnim: {
    '0%': { opacity: '0' },
    '100%': { opacity: '1' },
  }
}
```

## 🔌 Intégration d'API

Pour intégrer une API backend:

1. Créer un fichier `src/api/client.js`:
```javascript
const API_BASE = process.env.REACT_APP_API_URL || 'http://localhost:3001';

export const fetchData = async (endpoint) => {
  const response = await fetch(`${API_BASE}${endpoint}`);
  return response.json();
};
```

2. Utiliser dans les composants:
```javascript
import { fetchData } from '../api/client';

useEffect(() => {
  fetchData('/players').then(setPlayers);
}, []);
```

## 🐛 Dépannage

### Le CSS Tailwind ne s'applique pas
- Vérifier que `src/index.css` contient `@tailwind base;`
- Vérifier que `main.jsx` importe `./index.css`
- Redémarrer le serveur de développement

### Les composants ne s'affichent pas
- Vérifier les imports React
- Vérifier la console pour les erreurs
- S'assurer que tous les fichiers sont créés

### Performance lente
- Utiliser Vite dev server au lieu de webpack
- Vérifier le bundle size avec `npm run build`
- Profiler avec Chrome DevTools

## 📝 Conventions de code

- **Components**: PascalCase (`DashboardView.jsx`)
- **Hooks**: camelCase avec prefix `use` (`useAuth.js`)
- **Styles**: Utility-first Tailwind (pas de fichiers CSS séparés)
- **Imports**: Chemins relatifs depuis le fichier

## 🚢 Déploiement

### Sur Vercel
```bash
npm i -g vercel
vercel
```

### Sur Netlify
```bash
npm i -g netlify-cli
netlify deploy
```

### Sur GitHub Pages
1. Ajouter à `vite.config.js`:
```javascript
export default {
  base: '/irawa-app/',
}
```

2. Builder et déployer:
```bash
npm run build
# Déployer le dossier dist/
```

## 📞 Support

Pour les problèmes:
1. Vérifier la console du navigateur (F12)
2. Vérifier le terminal de développement
3. Consulter la documentation de Tailwind: https://tailwindcss.com
4. Consulter la documentation de Vite: https://vitejs.dev

## 📜 Licence

Tout le contenu IRWA.
