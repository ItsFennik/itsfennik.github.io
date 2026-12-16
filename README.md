# fennik.xyz

Personal site for Fennik — plain HTML, CSS and vanilla JavaScript. No build step, no dependencies, no trackers.

## Structure

```
index.html            home page (hero, about, projects, writing, contact)
styles.css            all styles (dark + light theme via CSS variables)
main.js               theme toggle, mobile nav, typing terminal, reveal animations, copy email
blog/
  index.html          list of posts
  hello-world.html    starter post
  building-island.html starter post
404.html              custom not-found page (uses absolute asset paths)
feed.xml              RSS feed for the blog
assets/
  favicon.svg         fox logo / favicon
  og.svg, og.png      social preview image (1200×630)
CNAME                 custom domain for GitHub Pages (fennik.xyz)
```

## Preview locally

Open `index.html` in a browser, or serve the folder:

```sh
python3 -m http.server 8000
# then visit http://localhost:8000
```

## Editing content

- **About / stack card / socials / email** — edit `index.html` (search for the section comments).
- **Projects** — each card in `index.html` is an `<a class="project-card">`; swap the link, title, description and tags. Star counts are static, update them or remove the `.stars` span.
- **Adding a post** — copy a file in `blog/`, edit the title/meta/content, then add a `<a class="post-row">` entry to `blog/index.html` and `index.html`, and add an `<item>` to `feed.xml`.
- **Colors** — all colors live in the `:root` and `:root[data-theme="light"]` blocks at the top of `styles.css`.

## Deploying

The repo is already set up as a GitHub Pages user site (`itsfennik.github.io`) with the custom domain `fennik.xyz` (see `CNAME`). Push to `main` and GitHub Pages will serve it.

Make sure the custom domain is configured in **Settings → Pages → Custom domain** as `fennik.xyz`, and DNS points to GitHub Pages:

- Apex (`fennik.xyz`): `A` records to `185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153`
- Optional `AAAA` records: `2606:50c0:8000::153`, `2606:50c0:8001::153`, `2606:50c0:8002::153`, `2606:50c0:8003::153`
- `www`: `CNAME` to `itsfennik.github.io`
