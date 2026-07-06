# CardMind — German Flashcard App

A responsive flashcard study app for learning German vocabulary, built with **React 18** and **Vite**.

**Live demo:** https://amantababy.github.io/cardmind *(deploy to update this link)*

## Features

- 4 study decks (German Basics, Daily Life, At Work, University)
- 3D flip card animation with slide transition between cards
- Study session tracking: known / still learning / skip
- Add and delete cards from any deck
- Progress ring showing cards reviewed
- Stats page with activity heatmap, accuracy rate, streak tracking
- Responsive: sidebar on desktop, hamburger drawer on mobile
- CSS Modules for scoped, maintainable styles

## Tech stack

- React 18 (hooks only — no class components)
- Vite 4 (dev server + build)
- CSS Modules (no external CSS framework)

## Project structure

```
src/
├── components/
│   ├── pages/
│   │   ├── HomePage.jsx + .module.css
│   │   ├── StudyPage.jsx + .module.css
│   │   ├── LibraryPage.jsx + .module.css
│   │   └── StatsPage.jsx + .module.css
│   ├── FlipCard.jsx + .module.css
│   ├── ProgressRing.jsx + .module.css
│   ├── Sidebar.jsx + .module.css
│   ├── Topbar.jsx + .module.css
│   └── Drawer.jsx + .module.css
├── data/
│   └── decks.js          ← all card data lives here
├── hooks/
│   ├── useDecks.js       ← deck state + add/delete logic
│   └── useStudySession.js ← flip/next/restart logic
├── App.jsx               ← root component, page routing
├── App.module.css
├── index.css             ← global reset + CSS variables
└── main.jsx              ← ReactDOM entry point
```

## Run locally

```bash
npm install
npm run dev
```

Open `http://localhost:5173`

## Deploy to GitHub Pages

```bash
npm run build
```

Then push the `dist/` folder to your GitHub Pages branch, or use the [gh-pages](https://www.npmjs.com/package/gh-pages) package:

```bash
npm install --save-dev gh-pages
```

Add to `package.json`:
```json
"homepage": "https://amantababy.github.io/cardmind",
"scripts": {
  "deploy": "gh-pages -d dist"
}
```

Then:
```bash
npm run build && npm run deploy
```
