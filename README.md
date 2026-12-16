# fennik.xyz

Personal site for Fennik. Plain HTML, CSS and a small vanilla JavaScript file. No build step, no dependencies, no trackers.

Design direction and reasons are in `DESIGN.md`. Project notes for coding agents are in `AGENTS.md`.

## Structure

```
index.html            intro, about, projects, writing, contact
styles.css            all styles (monochrome light and dark themes)
main.js               theme toggle, copy-email button and one-time section reveals
blog/
  index.html          list of posts
  hello-world.html    post
  building-island.html post
404.html              not-found page (absolute asset paths)
feed.xml              RSS feed
assets/
  favicon.svg         monochrome fox mark
  og.png              social preview (1200x630)
tools/
  new-post.py         create drafts and publish markdown posts
  post-template.html  article HTML wrapper used by new-post.py
posts/                markdown drafts created by --draft
DESIGN.md             design direction, dials, palette, typography, reasons
AGENTS.md             project notes for OpenCode sessions
.opencode/opencode.json  loads DESIGN.md as project instructions
CNAME                 custom domain for GitHub Pages (fennik.xyz)
```

## Preview locally

```sh
python3 -m http.server 8000
# http://localhost:8000
```

## Editing

- **Text and links**: edit `index.html`; sections are marked by id (`about`, `projects`, `writing`, `contact`).
- **Projects**: each entry in `index.html` is an `<a class="project-row">` inside `.project-list`; edit the name, description, meta label and link.
- **Adding a post**: run `python3 tools/new-post.py --draft "Post title"` and edit `posts/<slug>.md` (front matter `title:`, `date:`, `description:`, then the Markdown body with `##` headings). Publish or update it with `python3 tools/new-post.py posts/<slug>.md`; the script writes `blog/<slug>.html` and updates `index.html`, `blog/index.html` and `feed.xml`. It handles paragraphs, headings, lists, blockquotes, fenced code blocks, inline code, links, bold and italics, and rejects em dashes. Existing hand-written posts can still be edited directly; the script will not overwrite them without `--force`.
- **Colors and type**: tokens live in the `:root` and `:root[data-theme="dark"]` blocks at the top of `styles.css`. Check any new pairing with `~/.config/opencode/skills/antislop-human/contrast-check.py`.
- **Social preview**: replace `assets/og.png` (1200x630) when the identity changes.

## Deploy

The repo is a GitHub Pages user site (`ItsFennik/itsfennik.github.io`) with custom domain `fennik.xyz` (see `CNAME`). Push to `main`; GitHub Pages builds automatically from `/`.

DNS at Namecheap: four A records to `185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153`; four AAAA records to `2606:50c0:8000::153`, `2606:50c0:8001::153`, `2606:50c0:8002::153`, `2606:50c0:8003::153`; `www` CNAME to `itsfennik.github.io`.
