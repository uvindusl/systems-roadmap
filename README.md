# Systems & TUI Roadmap

Personal progress tracker, study journal, and Beej-style book list for **C → Go (TUI) → Rust**.

## Run Locally

Open `index.html` directly in a browser, or run a local server:

```bash
python3 -m http.server 8000
```

## Host on GitHub Pages

> **Note:** On GitHub Free, GitHub Pages requires a **public** repository. Private repositories only support GitHub Pages on GitHub Pro, Team, or Enterprise plans.

1. Log in with GitHub CLI (or create a repo on github.com):
   ```bash
   gh auth login
   ```
2. Create the repo and push from this `roadmap/` folder:
   ```bash
   gh repo create systems-roadmap --public --source=. --remote=origin --push
   ```
   *(Change `--public` to `--private` if you have GitHub Pro/Team.)*
3. Enable GitHub Pages in **Settings → Pages → Deploy from a branch (`main` / `/ (root)`)**, or via CLI:
   ```bash
   gh api repos/:owner/systems-roadmap/pages -X POST -f source='{"branch":"main","path":"/"}'
   ```
