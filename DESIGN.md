# fennik.xyz design direction

Personal site for Fennik, a free-software developer who builds Wayland shells in Quickshell and runs Gentoo Linux.

Dial: ENERGY 2 / RHYTHM 2 / MOTION 2

Design Read: Reading this as a personal homepage and small blog for people who care about free software and desktop Linux, in a cozy hand-made pixel-craft style, dial ENERGY 2 / RHYTHM 2 / MOTION 2.

## Direction

Twilight Thicket. Warm parchment by day and deep twilight by night, with pixel lettering, a small pixel fox mark, and a living strip of grass, mushrooms and two seated foxes that stays at the bottom of the viewport. The design takes its cue from the cozy, living pixel world of glocean.dev, which Fennik pointed to as inspiration, without copying it: the palette is cream, amber and forest green instead of lavender and pink, the type is Pixelify Sans and Atkinson Hyperlegible instead of glocean's custom dot font, the creatures are foxes and a thicket instead of a flower meadow, and the page keeps Fennik's editorial project and writing lists.

## Dials

- **ENERGY 2**: the pixel greeting, fox mark and amber accents give the page a clear voice, while the body, lists and contact band stay quiet and readable.
- **RHYTHM 2**: an editorial index rail (label and number left, content right) runs through About, Projects and Writing, with three deliberate breaks: the greeting at the top, the inverted Contact band, and the fixed thicket floor at the bottom.
- **MOTION 2**: the thicket is alive (blinking, eye-tracking foxes, drifting fireflies and a click-to-hop reaction), balanced by one-time rise reveals and hover/focus transitions. Motion can be paused in the footer and stops completely under `prefers-reduced-motion: reduce`. No scroll-jacking, marquee, typing effect or parallax.

## Palette

Two themes share the same tokens (light values on `:root`, dark on `:root[data-theme="dark"]`). The inline head script picks the saved theme or the system preference before first paint, and the header button toggles between them.

| Token | Light | Dark | Use |
|---|---|---|---|
| `--bg` | `#faf3e3` | `#15181d` | Page and wrap sheet background |
| `--surface` | `#f1e8d4` | `#1d2229` | Code blocks, inline code |
| `--fg` | `#2b241c` | `#f2ead9` | Headings and body text (13.85:1 light, 14.87:1 dark on `--bg`) |
| `--muted` | `#5d5346` | `#b6b0a4` | Secondary text (6.81:1 light, 8.25:1 dark) |
| `--faint` | `#6a5f50` | `#a39e93` | Metadata (5.64:1 light, 6.67:1 dark) |
| `--rule` | `#e4d8c2` | `#2c343d` | Hairline separators |
| `--rule-strong` | `#8a7c68` | `#5d6873` | Control borders and list top rules (3.68:1 light, 3.13:1 dark, above the 3:1 non-text bar) |
| `--accent` | `#9c4a12` | `#f2b25c` | Links hover, index numbers, focus ring (5.58:1 light, 9.57:1 dark) |
| `--sage` | `#3f6a4a` | `#9dc4a2` | Wordmark hover accent (5.63:1 light, 9.19:1 dark) |
| `--inv-bg` / `--inv-fg` | `#1a1e25` / `#f2ead9` | `#f2ead9` / `#2b241c` | Inverted Contact band (13.97:1 light, 12.79:1 dark) |
| `--inv-muted` | `#beb7aa` | `#5d5346` | Secondary text on Contact (8.39:1 light, 6.29:1 dark) |
| `--inv-rule` | `#77828e` | `#857763` | Copy button border (4.27:1 light, 3.64:1 dark non-text) |
| `--inv-link-rule` | `#8c877b` | `#857763` | Contact link underline (4.67:1 light, 3.64:1 dark) |
| `--sel-bg` / `--sel-fg` | `#2b241c` / `#faf3e3` | `#f2b25c` / `#15181d` | Selection |

Canvas colors are tokens too, so the thicket follows the theme without JavaScript color guesses:

| Token | Light | Dark | Use |
|---|---|---|---|
| `--thicket-ground` | `#cdd8ba` | `#1c2328` | Ground band |
| `--thicket-bush` | `#b3c4a0` | `#202c2e` | Bush mounds |
| `--thicket-grass` | `#8ba583` | `#2c3e35` | Grass blades |
| `--thicket-fern` | `#5f8067` | `#3f5b49` | Tall clump highlights |
| `--thicket-fox` | `#c9621f` | `#e08a3e` | Fox fur |
| `--thicket-fox-shade` | `#9a4816` | `#b25a22` | Fox shade |
| `--thicket-fox-cream` | `#f8ead0` | `#f4dcb2` | Muzzle, chest, tail tip |
| `--thicket-fox-dark` | `#3a2518` | `#2b1c12` | Outline and eyes |
| `--thicket-fox-light` | `#fff5e0` | `#fff3d9` | Tail highlight |
| `--thicket-firefly` | `#b8741c` | `#f4c15d` | Fireflies and hearts |
| `--thicket-firefly-alt` | `#6d8a4f` | `#9dc4a2` | Alternate fireflies and heart |

Reason: warm neutrals plus one amber accent and one sage support keep the page calm and readable, while the canvas tokens let the thicket sit naturally on both paper and twilight backgrounds. All text pairings above pass WCAG AA; control borders and focus rings pass the 3:1 non-text bar.

## Typography

- **Pixelify Sans** (variable 400 to 700) for the wordmark, greeting, section headings, project and post titles, contact email and footer domain. Reason: a pixel display face gives the site a crisp hand-made voice without borrowing glocean.dev's custom dot font.
- **Atkinson Hyperlegible** (400, 700, italic 400) for body copy, navigation and long prose. Reason: a highly legible humanist sans keeps long post text comfortable and steps back from the pixel display face.
- **IBM Plex Mono** (400, 500) for metadata only: section numbers, dates, project tags, setup labels, footer links and tiny controls. Reason: it reads as a technical annotation without turning headings into a terminal costume.

All fonts are self-hosted as woff2 in `assets/fonts/` and declared in `styles.css`. Reason: no third-party font request, no render-blocking Google Fonts stylesheet, and the site works offline. Pixelify Sans is preloaded.

## Layout

- In the desktop rail layout the wrap is capped at 980px (`min(980px, 100% - 20px)`) with 32px inner padding and carries an opaque `--bg` sheet. The fixed thicket canvas sits behind the sheet, so text never collides with grass or foxes; at 1440px the sheet runs from 340px to 1320px, leaving a 120px garden margin on the right and the 220px rail on the left, and the article sheet (764px outer, 700px measure) leaves wider garden margins.
- The footer has bottom padding (76px to 112px) outside the footer sheet, so the full ground band, grass, mushrooms and foxes show below the footer links at the end of every page.
- Sections keep the editorial split: index and heading in a 3fr rail, content in 9fr. Hairline rules separate sections, project rows and post rows; there are no cards, shadows or rounded corners.
- On desktop (1024px and wider) the header is a sticky 220px vertical rail on the left with a right hairline: stacked pixel fox and wordmark at the top, a vertical mono navigation list with an amber pixel marker on the current page, and a ghost theme toggle below it. Below 1024px it collapses into a horizontal shelf, not sticky and with no hamburger: brand and theme toggle row, then a full-width row of four equal navigation links, each at least 44px tall.
- Every interactive target is at least 44px tall; project rows and post rows are block links with 18px to 22px vertical padding; prose links stay inline. Nothing has horizontal overflow at 320px through 1440px and beyond.
- Focus rings are a 2px outline with 4px offset: amber on page surfaces, `--inv-fg` on the Contact band.

## Motion and the thicket

- `main.js` draws the thicket on a low-resolution buffer (4px cells on desktop, 3px under 960px) scaled with `image-rendering: pixelated`. Static ground, bushes, clumps and mushrooms are rendered once to an offscreen canvas per size or theme; foxes, fireflies and hearts draw live at about 30fps.
- A fox sits at the bottom of the vertical rail on desktop. When the right margin is wide enough (about 1424px and wider) a second fox sits in the right garden margin; below 1024px a single fox sits at the right edge, visible above the footer padding at the bottom of the page. Their eyes drift toward the pointer and blink every few seconds. Clicking a fox makes it hop and releases three pixel hearts. Clicks on links, buttons and form controls never trigger a fox.
- Fireflies drift on slow sine paths and pulse; a handful use the sage color instead of amber. Mushrooms and ferns break up the grass line so the thicket does not read as a generic flower field.
- A `pause motion` / `play motion` button in the footer stops and restarts the thicket and persists the choice in `localStorage` (`fennik-motion`). Under `prefers-reduced-motion: reduce`, the canvas draws one static frame, the button is hidden, the intro rise and scroll reveals do not run, and hover nudges are removed.
- One-time intro rise (600ms, 120ms stagger) and one-time scroll reveals via IntersectionObserver plus Web Animations API (560ms, 70ms stagger capped at 210ms). Default state is visible, so nothing depends on JavaScript or motion to be readable.

## Decision log (R-31)

- Why replace monochrome editorial: Fennik asked for the site to be inspired by glocean.dev after the December 2026 monochrome pass, so the warm pixel-craft direction replaces it rather than layering pixel decoration onto a serif editorial page.
- Why not a clone: the reference's palette, custom dot font, flower meadow, wordmark trick and copy belong to its author. This site keeps Fennik's fox identity, editorial content structure and real links, and builds its own palette, type pairing and fox thicket.
- Why opaque wrap sheets over a fixed canvas: a content-heavy home and blog need steady contrast while scrolling, and the side margins plus footer reveal keep the living scene visible without putting grass under paragraphs.
- Why Pixelify Sans plus Atkinson Hyperlegible: the pixel face carries identity at display sizes, while a legible sans keeps 17px body text and articles comfortable to read.
- Why amber and sage on warm neutrals: amber is the fox and firefly accent, sage is the grass and secondary highlight. This gives two accent families with plenty of contrast and keeps the palette limited.
- Why self-hosted fonts: no third-party requests, no trackers, no render-blocking external stylesheet, and no FOUT dependency on Google Fonts.
- Why a pause control: the thicket animates for longer than five seconds, so WCAG 2.2.2 and R-39 require an accessible way to stop it; the footer button also reflects its state with text and `aria-pressed`.
- Why no em dashes, fake metrics or invented claims: only Fennik's existing copy and real repositories are shown; no analytics, testimonials or numbers are added.
- Why Contact stays inverted: it is still the single full-bleed break and the clearest call to action; the inversion swaps twilight for cream in dark mode so both themes get the same focal moment.
- Why a vertical rail on desktop: Fennik asked for the navigation to be vertical after the horizontal shelf still felt flat. The rail gives the fox mark a masthead, stacks the four links like a table of contents, and leaves the right column for the 980px editorial sheet while a fox lives at the bottom of the rail.
- Why a Keep Android Open section: Fennik asked the site to talk about the campaign at keepandroidopen.org. The copy uses facts stated on that page and links to it for details and actions instead of inventing a personal statement or numbers.
