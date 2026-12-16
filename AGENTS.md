# fennik.xyz project notes

Personal site for Fennik. Plain static HTML, CSS and a small vanilla JavaScript file. No build step, no frameworks, no Node on this machine.

## Design direction

Read `DESIGN.md` before changing layout, colors, typography or copy.

antislop skills are installed globally at `~/.config/opencode/skills/`. For UI, copy or code-comment work, load `antislop` plus the relevant skill(s): `antislop-ui`, `antislop-copywriting`, `antislop-human`, `antislop-layoutmobile`, `antislop-code`.

## Files

- `index.html`: intro, About, Projects, Writing, Contact.
- `blog/index.html`: post list; `blog/hello-world.html` and `blog/building-island.html`: posts.
- `styles.css`: all styles. Tokens live in `:root` (light) and `:root[data-theme="dark"]` at the top.
- `main.js`: theme toggle and copy-email button only. Keep it small; no scroll, typing or marquee effects.
- `404.html`: custom not-found page. Uses absolute paths (`/styles.css`, `/main.js`) because it is served at arbitrary URLs.
- `assets/favicon.svg`: monochrome fox mark.
- `assets/og.png`: 1200x630 social preview. Re-render when identity changes.
- `feed.xml`: RSS feed for the blog.
- `CNAME`: `fennik.xyz`.

## Content rules

- No em dashes anywhere in user-facing text (antislop R-02).
- Only real facts from Fennik's repositories and setup. No invented metrics, dates, testimonials or claims.
- New post: copy an existing post's structure in `blog/`, add a row to `index.html` and `blog/index.html`, and add an `<item>` to `feed.xml`.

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
