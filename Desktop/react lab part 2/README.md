# React Lab Part 2

Minimal React project scaffolded for exercises. This README explains how to run and organize the project.

Getting started

1. Install dependencies:

```bash
npm install
```

2. Start the dev server (default port picks an available port). To force port 5174:

```bash
npm run start
```

3. Build for production:

```bash
npm run build
```

Useful scripts

- `npm run dev` — start Vite (auto port selection)
- `npm run start` — start on port 5174
- `npm run build` — build production bundle
- `npm run preview` — preview the production build
- `npm run lint` — run ESLint (requires installation)
- `npm run format` — run Prettier (requires installation)

Recommended next steps

- Install `eslint` and `prettier` dev dependencies and run the `lint`/`format` scripts.
- Add a git repository and commit changes. Use the provided `.gitignore`.
- Optionally add automated checks (husky, lint-staged) before commits.

Project structure

- `index.html` — HTML entry
- `src/main.jsx` — app entrypoint
- `src/App.jsx` — main app component
- `src/components/*` — individual components and their CSS

If you want, I can install ESLint/Prettier, run format, and add linting hooks now.
