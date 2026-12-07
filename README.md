# 📚 E-Book Technology & Market Asymmetries

An interactive **22-slide** presentation of Jiang & Katsamakas (2010), *"Impact of e-book technology: Ownership and market asymmetries in digital transformation"*, *Electronic Commerce Research and Applications*, 9(5), 386–399.

🔗 **Live slides → https://exploit-io.github.io/ebook-presentation/**

---

## ✨ What's inside

- 📊 Live **Salop circle model** visualizations and quarter-market diagrams
- 🧮 Comparative statics with slider-driven equilibrium simulations
- 📈 Exact reproduction of Table 2 and Figures 6 across all market cases
- 🗂️ Overview grid, speaker notes, and fullscreen presenter mode
- 📦 One-click **Download ZIP** of the full source

## ⌨️ Presenter shortcuts

| Key | Action |
| --- | --- |
| `→` `Space` `PageDown` | Next slide ➡️ |
| `←` `PageUp` | Previous slide ⬅️ |
| `G` | Toggle 22-slide overview grid 🗂️ |
| `N` | Toggle speaker notes 📝 |
| `Home` / `End` | Jump to first / last ⏮️ ⏭️ |

## 🚀 Run locally

```bash
npm install
npm run dev      # http://localhost:3000
```

## 🧪 Verify

```bash
npm run lint                                              # typecheck
npm run build                                             # production build
npx tsx --test src/model/ebookModel.test.ts src/utils/zipBuilder.test.ts
```

## 🌍 Deploy

Pushing to `main` triggers `.github/workflows/deploy-pages.yml`, which builds the site and publishes it to GitHub Pages automatically.

## 🛠️ Stack

React 19 · Vite 8 · TypeScript · Tailwind CSS 4 · Motion

---

*Course material — built for classroom presentation.* 🎓
