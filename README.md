# Shopping Cart - React 19

Application de panier d'achat développée avec React 19 et Vite.

## Fonctionnalités

✨ **Interface moderne et responsive**
- Champ de saisie pour ajouter des articles
- Bouton "Ajouter au panier" avec animations fluides
- Liste dynamique des articles avec boutons "Retirer"
- Compteur d'articles dans le panier
- Design moderne avec dégradés et animations

## Technologies utilisées

- **React 19** - Framework JavaScript
- **Vite** - Build tool et serveur de développement
- **CSS3** - Styling avec animations et transitions

## Installation

1. Installez les dépendances :
```bash
npm install
```

## Démarrage

Lancez le serveur de développement :
```bash
npm run dev
```

L'application sera accessible à l'adresse : `http://localhost:5173`

## Build de production

Pour créer une version optimisée pour la production :
```bash
npm run build
```

Pour prévisualiser le build de production :
```bash
npm run preview
```

## Structure du projet

```
shopping-cart-react19/
├── index.html          # Point d'entrée HTML
├── package.json        # Dépendances et scripts
├── vite.config.js      # Configuration Vite
├── src/
│   ├── main.jsx       # Point d'entrée React
│   ├── App.jsx        # Composant principal
│   ├── App.css        # Styles du composant
│   └── index.css      # Styles globaux
└── README.md          # Documentation
```

## Utilisation

1. Entrez le nom d'un article dans le champ de saisie
2. Cliquez sur "Ajouter au panier" ou appuyez sur Entrée
3. L'article apparaît dans la liste ci-dessous
4. Cliquez sur "Retirer" pour supprimer un article du panier

## Caractéristiques techniques

- Gestion d'état avec `useState`
- Identifiants uniques basés sur `Date.now()`
- Support du clavier (Entrée pour ajouter)
- Animations CSS fluides
- Design responsive (mobile-friendly)
- Interface en français

