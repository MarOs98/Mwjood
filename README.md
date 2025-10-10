
# Mwjood — Father-Involvement App

A modern web app that helps fathers engage more: quick play ideas, a “Strategy Room,” weekly challenges, and research-based articles.

## Tech Stack

* **React + Vite** (fast dev server, modern build)
* **Tailwind CSS** with **design tokens** (colors, fonts, spacing, radii)
* **React Router** (page navigation)
* **(Planned)** Firebase Auth, Firestore, Hosting

> Code lives in the **`web/`** subfolder because the repo root also contains research docs (`Papers/`, PDFs).

---

## Status (what’s done)

* Local dev environment working (Node, npm, Git, VS Code).
* Vite + React app scaffolded in `web/`.
* Tailwind CSS configured with tokens:

  ```js
  // web/tailwind.config.js -> theme.extend
  colors: {
    primary:'#1E3A8A', secondary:'#FACC15', background:'#F9FAFB',
    text:{DEFAULT:'#111827', secondary:'#6B7280'}, success:'#22C55E', error:'#EF4444'
  },
  fontFamily:{ heading:['Montserrat','sans-serif'], body:['Open Sans','sans-serif'] },
  borderRadius:{ card:'16px', button:'12px' },
  spacing:{ xs:'4px', sm:'8px', md:'16px', lg:'24px', xl:'32px' }
  ```
* Routing + pages implemented (starter UI): **Landing, Dashboard, Articles, Strategy Room, Children, Settings**.
* Shared layout with sticky top nav (`src/layouts/AppLayout.jsx`).
* Windows/PowerShell & PostCSS issues resolved.

---

## Repository Structure

```
Mwjood/
├─ Papers/                           # research docs
├─ Finalizing MVP Requirements.pdf
├─ .gitignore                        # ignores web/node_modules, web/dist, web/.env
├─ README.md                         # (this file)
└─ web/                              # React app
   ├─ index.html
   ├─ package.json
   ├─ postcss.config.js              # uses @tailwindcss/postcss
   ├─ tailwind.config.js             # tokens + content globs
   └─ src/
      ├─ index.css                   # @tailwind base/components/utilities (+ helpers)
      ├─ main.jsx                    # React Router entry
      ├─ layouts/AppLayout.jsx
      └─ pages/
         ├─ Landing.jsx
         ├─ Dashboard.jsx
         ├─ Articles.jsx
         ├─ StrategyRoom.jsx
         ├─ Children.jsx
         └─ Settings.jsx
```

---

## Getting Started (Local)

> Requirements: Node LTS (≥ 18), npm.

```bash
# from repo root
cd web
npm install
npm run dev
```

Open: **[http://localhost:5173](http://localhost:5173)**

**Build & preview:**

```bash
npm run build
npm run preview
```

---

## Fonts (optional polish)

Add to `web/index.html` inside `<head>` to use the configured fonts:

```html
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Montserrat:wght@600;700&family=Open+Sans:wght@400;500&display=swap" rel="stylesheet">
```

---

## Useful Scripts

Run inside `web/`:

* `npm run dev` – start dev server
* `npm run build` – production build to `web/dist/`
* `npm run preview` – serve `dist` locally

---

## Git / Branch Workflow

```bash
# make a feature branch
git checkout -b feature/<short-name>

# stage and commit
git add .
git commit -m "feat: short description"

# push and open a PR
git push -u origin feature/<short-name>
```

> Main stays deployable; merge via PRs.

---

## Troubleshooting (Windows-specific fixes we already did)

* **PowerShell blocked scripts (`npm.ps1 cannot be loaded`)**
  Use VS Code **Command Prompt** terminal or run:
  `Set-ExecutionPolicy -Scope CurrentUser -ExecutionPolicy RemoteSigned`

* **Vite won’t scaffold in non-empty folder**
  Use the **`web/`** subfolder (keeps research files at root).

* **Tailwind PostCSS error (“using tailwindcss directly as a PostCSS plugin”)**
  We installed `@tailwindcss/postcss` and set `web/postcss.config.js`:

  ```js
  import tailwindcss from '@tailwindcss/postcss'
  export default { plugins: [tailwindcss] }
  ```

---

## Roadmap

### A) Visual Fidelity (near term)

* Load fonts (snippet above).
* Create reusable UI components (`src/components/`): Button, Card, Input, SectionHeader, Nav.
* Match Canva prototype spacing, sizes, colors, shadows.

### B) Authentication & Data (Firebase)

1. Create Firebase project (console).
2. Add package:

   ```bash
   cd web
   npm install firebase
   ```
3. Create `.env` in `web/` (ignored by git):

   ```
   VITE_FIREBASE_API_KEY=...
   VITE_FIREBASE_AUTH_DOMAIN=...
   VITE_FIREBASE_PROJECT_ID=...
   VITE_FIREBASE_APP_ID=...
   ```
4. Initialize in `src/lib/firebase.js`:

   ```js
   import { initializeApp } from 'firebase/app'
   import { getAuth } from 'firebase/auth'
   import { getFirestore } from 'firebase/firestore'

   const firebaseConfig = {
     apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
     authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN,
     projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID,
     appId: import.meta.env.VITE_FIREBASE_APP_ID,
   }
   const app = initializeApp(firebaseConfig)
   export const auth = getAuth(app)
   export const db = getFirestore(app)
   ```
5. **Auth UI**: `/login` page (Email/Password + Google). Protect routes with `<RequireAuth>`.

### C) Firestore Models (initial)

* `users/{uid}` → { name, email, createdAt }
* `users/{uid}/goals/{goalId}` → { title, status, createdAt }
* `users/{uid}/problems/{entryId}` → { title, note, createdAt }
* (Later) `users/{uid}/children/{childId}` → { name, birthdate, interests }

### D) Features

* **Strategy Room**: CRUD goals; problem think-through notes; simple Kanban later.
* **Play Ideas**: local JSON by age → daily spotlight on Dashboard.
* **Articles**: static MD/MDX to start; optional headless CMS later.

### E) Deployment

**Netlify (easiest)**

* Base directory: `web/`
* Build command: `npm run build`
* Publish directory: `web/dist/`

**Firebase Hosting (alt)**

```bash
npm install -g firebase-tools
firebase login
firebase init hosting         # public dir = web/dist, SPA = yes
npm --prefix web run build
firebase deploy
```

### F) QA & Polish

* 404 route, loading/empty states
* Accessibility (focus states, landmarks, alt text)
* SEO basics (title/description, social meta)
* Analytics (optional)

---

## Contributing Guidelines (solo-friendly)

* Keep PRs small and focused (≤ 200 lines ideally).
* Commit style: `feat:`, `fix:`, `chore:`, `refactor:`, `docs:`.
* Before commit: run and click through main routes locally.

---

## Prototype & Links

* **Prototype:** (paste your Canva public view link here)
* **GitHub:** [https://github.com/MarOs98/Mwjood](https://github.com/MarOs98/Mwjood)

---

## Quick Start (TL;DR)

```bash
# 1) dev
cd web
npm install
npm run dev

# 2) build
npm run build

# 3) deploy (Netlify or Firebase Hosting)
```

---
