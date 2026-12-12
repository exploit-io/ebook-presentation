# E-Book Technology & Market Asymmetries

An interactive 22-slide presentation of Jiang & Katsamakas (2010), *"Impact of e-book technology: Ownership and market asymmetries in digital transformation"* — with live Salop circle visualizations, comparative statics, and equilibrium simulations. Available in English and Persian.

🔗 **Live: https://exploit-io.github.io/ebook-presentation/**

## 🛠️ Build & verify

```bash
npm install
npm run build     # production bundle -> dist/
npm run lint      # typecheck
npm run dev       # dev server on http://localhost:3000
```

```bash
npx tsx --test src/model/ebookModel.test.ts src/utils/zipBuilder.test.ts src/utils/pdfGenerator.test.ts
```

## 🐳 Docker

```bash
docker compose up --build                     # http://localhost:8080
docker compose --profile dev up --build dev   # hot reload on http://localhost:3000
```

## ⌨️ Presenter shortcuts

`→` `Space` `PageDown` next · `←` `PageUp` previous · `G` overview · `N` notes · `Home` / `End` jump

## 🌍 Deploy

Pushing to `main` builds and publishes to GitHub Pages via `.github/workflows/deploy-pages.yml`.

## 🧰 Stack

React 19 · Vite 8 · TypeScript · Tailwind CSS 4
