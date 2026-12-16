# fennik.xyz design direction

Personal site for Fennik, a free-software developer who builds Wayland shells in Quickshell and runs Gentoo Linux.

Dial: ENERGY 2 / RHYTHM 2 / MOTION 1

Design Read: Reading this as a personal homepage for people who care about free software and desktop Linux, in a print-inspired monochrome editorial style, dial ENERGY 2 / RHYTHM 2 / MOTION 1.

## Dials

- **ENERGY 2**: the oversized serif name and strong rules give the page a voice, but there is no color, glow, or ornament competing with the content.
- **RHYTHM 2**: one editorial grid (index label left, content right) runs through every section, with two deliberate breaks: the masthead-scale name in the intro and the inverted Contact band at the end.
- **MOTION 1**: hover, focus and active states only. No reveals, typing effects, marquees, blurs or looping animation.

## Palette

Strict grayscale, light theme is the default and a dark theme ships behind a working toggle. No hue anywhere; the single accent gesture is inversion, used once on the Contact band.

| Token | Light | Dark | Use |
|---|---|---|---|
| `--bg` | `#f7f7f7` | `#0f0f0f` | Page background |
| `--surface` | `#efefef` | `#171717` | Code blocks, inline code |
| `--fg` | `#111111` | `#f2f2f2` | Headings and body text (17.63:1 light, 17.12:1 dark) |
| `--muted` | `#595959` | `#a6a6a6` | Secondary text (6.54:1 light, 7.87:1 dark) |
| `--faint` | `#666666` | `#949494` | Metadata (5.36:1 light, 6.32:1 dark) |
| `--rule` | `#d4d4d4` | `#2e2e2e` | Decorative hairline separators |
| `--rule-strong` | `#767676` | `#767676` | Control borders and table header rules (4.24:1 light, 4.22:1 dark, above the 3:1 non-text bar) |
| `--inv-bg` / `--inv-fg` | `#111111` / `#f7f7f7` | `#f2f2f2` / `#0f0f0f` | Contact band inversion |
| `--inv-muted` | `#c9c9c9` | `#4a4a4a` | Secondary text on the inverted band (11.40:1 light, 7.92:1 dark) |

Reason: Fennik asked for monochrome minimalist. Grayscale plus typographic contrast keeps attention on the writing and the projects, and the single inverted band gives the page one clear focal moment without adding a color.

## Typography

- **Instrument Serif** for the name and section headings. Reason: a high-contrast display serif gives the page a printed, editorial voice that is personal rather than developer-terminal.
- **Archivo** for body, navigation and UI. Reason: a neutral, legible grotesque that steps back from the display serif.
- **IBM Plex Mono** only for metadata (index numbers, dates, tags, footer). Reason: it reads as a technical annotation on a printed page; it is never used for headings or whole paragraphs.

## Layout

- A 1120px measure with a 12-column-capable editorial split: section label (`01 About`) in a 3-column rail, content in the remaining space.
- Hairline rules separate rows and sections instead of cards or shadows. Nothing floats and no element has a shadow or radius.
- The header is not sticky and has no hamburger. On narrow screens the navigation drops to its own row of four visible links, each at least 44px tall.
- Projects and writing are index rows, not card grids; each row is one link with a real destination.
- The Contact band is the one full-bleed involution of the palette.

## Decision log (R-31)

- Why grayscale: explicit user direction; one accent gesture, the inverted contact band, is enough contrast.
- Why Instrument Serif: gives the site a specific editorial identity instead of the default tech-sans look.
- Why flat background with no grid, glow or gradient: none of those serve the content; a plain paper field lets the type and rules carry the hierarchy.
- Why no shadows, no rounded corners, no cards: rules and whitespace define structure, avoiding nested boxes and floating card defaults.
- Why no terminal window or monogram gimmick: the fake terminal was removed; the small geometric fox mark (already the site's favicon) is the only icon.
- Why motion stops at hover/focus: MOTION 1; nothing moves on its own.
- Why all copy is plain and specific: no em dashes, no invented numbers or testimonials; only facts from Fennik's public repositories and local setup.
