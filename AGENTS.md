# fennik.xyz project notes

Personal site for Fennik. Plain static HTML, CSS and a small vanilla JavaScript file. No build step, no frameworks, no Node on this machine.

## Design direction

Read `DESIGN.md` before changing layout, colors, typography or copy.

antislop skills are installed globally at `~/.config/opencode/skills/`. For UI, copy or code-comment work, load `antislop` plus the relevant skill(s): `antislop-ui`, `antislop-copywriting`, `antislop-human`, `antislop-layoutmobile`, `antislop-code`.

## Files

- `index.html`: intro, About, Projects, Writing, Contact.
- `blog/index.html`: post list; `blog/hello-world.html` and `blog/building-island.html`: posts.
- `styles.css`: all styles. Tokens live in `:root` (light) and `:root[data-theme="dark"]` at the top.
- `main.js`: theme toggle, copy-email button, and one-time section reveals. Keep it small; no loops, typing or marquee effects.
- `tools/new-post.py`: creates drafts in `posts/` and publishes Markdown posts to `blog/`, `index.html`, `blog/index.html` and `feed.xml`.
- `tools/post-template.html`: article HTML wrapper used by `tools/new-post.py`.
- `posts/`: Markdown post drafts created by `--draft`.
- `404.html`: custom not-found page. Uses absolute paths (`/styles.css`, `/main.js`) because it is served at arbitrary URLs.
- `assets/favicon.svg`: monochrome fox mark.
- `assets/og.png`: 1200x630 social preview. Re-render when identity changes.
- `feed.xml`: RSS feed for the blog.
- `CNAME`: `fennik.xyz`.

## Content rules

- No em dashes anywhere in user-facing text (antislop R-02).
- Only real facts from Fennik's repositories and setup. No invented metrics, dates, testimonials or claims.
- New post: run `python3 tools/new-post.py --draft "Title"`, fill in `posts/<slug>.md`, then run `python3 tools/new-post.py posts/<slug>.md`. It writes `blog/<slug>.html` and updates `index.html`, `blog/index.html` and `feed.xml`. Hand-written posts are untouched unless `--force` is passed.

## Verify

- Preview: `python3 -m http.server 8000` in the repo root (no Node/npm installed here).
- Screenshot with Helium headless:

  ```sh
  /opt/helium/helium --headless=new --no-sandbox --disable-gpu --hide-scrollbars \
    --user-data-dir=/tmp/opencode/helium-profile --window-size=1440,1000 \
    --virtual-time-budget=6000 --screenshot=/tmp/opencode/shot.png http://localhost:8000/
  ```

- Contrast: `python3 ~/.config/opencode/skills/antislop-human/contrast-check.py "#111111" "#f7f7f7"`.
- Deploy: `git push origin main`. Remote uses HTTPS with the `gh` credential helper (`~/.local/bin/gh`, account ItsFennik). GitHub Pages builds automatically from `main` at `/` with custom domain `fennik.xyz`.
