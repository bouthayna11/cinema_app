# Clap. – Application React de gestion de films (M204)

## Lancer le projet
```bash
npm install
npm run dev
```

## Fonctionnalités
- Authentification : login, register, mot de passe oublié (simulé)
- Accueil, À propos / manuel d'utilisation
- 3 CRUD : **Films**, **Genres**, **Avis**
- Favoris (bonus), recherche et filtre par genre
- React Router (HashRouter) + Redux Toolkit
- Données sauvegardées dans localStorage

## Déploiement sur GitHub Pages
1. Dans `vite.config.js`, remplace `NOM-DU-REPO` par le nom de ton repo.
2. Dans `package.json`, modifie `homepage` avec ton username et le nom du repo.
3. Pousse le code sur GitHub, puis :
```bash
npm run deploy
```
4. Sur GitHub : Settings → Pages → branche `gh-pages`.
