# fennik.xyz project notes

Personal site for Fennik. Plain static HTML, CSS and one vanilla JavaScript file, with self-hosted fonts. No build step, no frameworks, no Node on this machine.

## Design direction

Read `DESIGN.md` before changing layout, colors, typography, copy or the thicket.

antislop skills are installed globally at `~/.config/opencode/skills/`. For UI, copy or code-comment work, load `antislop` plus the relevant skill(s): `antislop-ui`, `antislop-copywriting`, `antislop-human`, `antislop-layoutmobile`, `antislop-code`.

## Files

- `index.html`: greeting, About, Projects, Writing, Keep Android Open, Contact. Also holds the canvas, inline fox SVG and footer motion toggle.
- `blog/index.html`: post list; `blog/hello-world.html` and `blog/building-island.html`: posts.
- `styles.css`: all styles. Tokens live in `:root` (light) and `:root[data-theme="dark"]` at the top, including the `--thicket-*` canvas colors. Font URLs resolve relative to the CSS file, so blog pages reuse them.
- `main.js`: theme toggle (stores `fennik-theme`), copy-email button, motion pause button (stores `fennik-motion`), one-time section reveals, and the ambient thicket canvas (ground, foxes, fireflies, hearts). Keep it dependency-free.
- `assets/fonts/`: self-hosted Pixelify Sans, Atkinson Hyperlegible and IBM Plex Mono woff2 files. No Google Fonts request.
- `assets/favicon.svg`: pixel fox mark. The same four paths are inlined in every page header and footer.
- `assets/og.png`: 1200x630 social preview. Re-render when identity changes.
- `tools/new-post.py`: creates drafts in `posts/` and publishes Markdown posts to `blog/`, `index.html`, `blog/index.html` and `feed.xml`.
- `tools/post-template.html`: article HTML wrapper used by `tools/new-post.py`.
- `posts/`: Markdown post drafts created by `--draft`.
- `404.html`: custom not-found page. Uses absolute paths (`/styles.css`, `/main.js`, `/assets/...`) because it is served at arbitrary URLs.
- `feed.xml`: RSS feed for the blog.
- `CNAME`: `fennik.xyz`.

Header and footer markup is duplicated in `index.html`, `404.html`, the two blog posts, `blog/index.html` and `tools/post-template.html`. Any change to the header, footer, inline fox, motion button or theme script must be made in all of them together.

## Content rules

- No em dashes anywhere in user-facing text (antislop R-02).
- Only real facts from Fennik's repositories and setup. No invented metrics, dates, testimonials or claims.
- New post: run `python3 tools/new-post.py --draft "Title"`, fill in `posts/<slug>.md`, then run `python3 tools/new-post.py posts/<slug>.md`. It writes `blog/<slug>.html` and updates `index.html`, `blog/index.html` and `feed.xml`. Hand-written posts are untouched unless `--force` is passed.
- The thicket canvas is decorative (`aria-hidden`, `pointer-events: none`). Fox clicks ignore interactive elements, the footer motion button pauses the canvas, and `prefers-reduced-motion: reduce` renders one static frame with the button hidden. Keep it that way.

## Verify

- Preview: `python3 -m http.server 8000` in the repo root (no Node/npm installed here).
- Screenshot with Helium headless (add `--force-prefers-reduced-motion` for stable captures: one static thicket frame and no load animations):

  ```sh
  /opt/helium/helium --headless=new --no-sandbox --disable-gpu --hide-scrollbars \
    --force-prefers-reduced-motion --user-data-dir=/tmp/opencode/helium-profile \
    --window-size=1448,1070 --virtual-time-budget=4000 \
    --screenshot=/tmp/opencode/shot.png http://localhost:8000/
  ```

  Helium headless window-size includes about 8px width and 70px height of frame, so `1448,1070` captures a 1440x1000 viewport.
- Dark mode: toggle the header button, or set `localStorage.setItem('fennik-theme', 'dark')` and reload. The default follows the system preference.
- Contrast: `python3 ~/.config/opencode/skills/antislop-human/contrast-check.py "#2b241c" "#faf3e3"`.
- Deploy: `git push origin main`. Remote uses HTTPS with the `gh` credential helper (`~/.local/bin/gh`, account ItsFennik). GitHub Pages builds automatically from `main` at `/` with custom domain `fennik.xyz`.
