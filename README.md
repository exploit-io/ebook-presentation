# E-Book Technology & Market Asymmetries — Interactive Class Presentation

An interactive 22-slide academic presentation of **Jiang, Y., & Katsamakas, E. (2010)**, *"Impact of e-book technology: Ownership and market asymmetries in digital transformation"*, *Electronic Commerce Research and Applications*, 9(5), 386–399.

---

## Publish to GitHub Pages on Mac (4 Simple Steps)

This ZIP already includes a ready-to-run GitHub Actions workflow (`.github/workflows/deploy-pages.yml`) and subpath-safe Vite config (`base: './'`). You do **not** need to build anything manually—just push to GitHub once!

### Step 1: Unzip on Your Mac
Double-click `ebook-presentation-code.zip` in Finder to extract the `ebook-presentation` folder.

### Step 2: Create a New Empty Repository on GitHub
1. Go to [https://github.com/new](https://github.com/new).
2. Enter any repository name (for example, `ebook-presentation`).
3. Leave it **Public** (required for free GitHub Pages) and do **not** check "Add a README" or ".gitignore".
4. Click **Create repository**, then copy your repository URL (e.g. `https://github.com/YOUR-USERNAME/ebook-presentation.git`).

### Step 3: Push from Mac Terminal
Open **Terminal** on your Mac and run (replace the folder path and GitHub URL with yours):

```bash
cd ~/Downloads/ebook-presentation
git init -b main
git add -A
git commit -m "Initial commit: interactive slides"
git remote add origin https://github.com/YOUR-USERNAME/ebook-presentation.git
git push -u origin main
```

*(Note: `git add -A` automatically includes the hidden `.github/workflows/deploy-pages.yml` file even though Finder hides dot-folders.)*

### Step 4: Turn On GitHub Pages (One-Time Setting)
1. On your GitHub repository page, click **Settings** → **Pages** (left sidebar).
2. Under **Build and deployment → Source**, select **GitHub Actions**.
3. Click the **Actions** tab at the top of your repo—within ~1 minute the **Deploy Interactive Slides to GitHub Pages** workflow will finish and display your live URL:
   `https://YOUR-USERNAME.github.io/ebook-presentation/`

Every future `git push` to `main` will automatically rebuild and update your live slides!

---

## Run Locally (Optional)

```bash
npm install
npm run dev
```

Open `http://localhost:3000` in your browser.

### Run Economic Model & ZIP Tests

```bash
npx tsx --test src/model/ebookModel.test.ts src/utils/zipBuilder.test.ts
```

### Presenter Keyboard Shortcuts

- `→` / `Space` / `PageDown`: Next slide
- `←` / `PageUp`: Previous slide
- `G`: Toggle 22-slide overview grid
- `N`: Toggle presenter speaker notes
- `Home` / `End`: Jump to first / last slide
