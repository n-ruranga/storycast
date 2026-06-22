# StoryCast: Voices of Africa

A responsive, accessible multimedia storytelling microsite built with **HTML5**, **Sass (SCSS)**, and **Vanilla JavaScript**. StoryCast presents African narratives through video, audio, and editorial content — designed to **WCAG 2.1 AA** standards.

## Design & Submission Links

| Deliverable | Link |
|-------------|------|
| **Figma mockups (hi-fi)** | [Formative I — Figma Mockup Design](https://www.figma.com/design/B6GgHfXN0E5Gt0pQHxhTmV/Formative-I---Figma-Mockup-Design?node-id=137-64) |
| **GitHub repository** | [github.com/n-ruranga/storycast](https://github.com/n-ruranga/storycast) |
| **Live site** | [n-ruranga.github.io/storycast](https://n-ruranga.github.io/storycast/) *(after GitHub Pages is enabled)* |
| **Research PDF** | [`documentation/`](documentation/) *(includes Figma link)* |
| **Documentation PDF** | [`documentation/StoryCast Documentation.pdf`](documentation/StoryCast%20Documentation.pdf) |
| **Sitemap PDF** | [`documentation/Story_cast_sitemap.pdf`](documentation/Story_cast_sitemap.pdf) |

---

## Pages

| Page | File | Description |
|------|------|-------------|
| Home | `index.html` | Hero, featured stories, audio/video highlights, mission |
| Story Detail | `story/ubuntu.html` | Ubuntu story — video, WebVTT captions, article, transcript |
| About | `about.html` | Mission, accessibility features, process, feedback form |

---

## Information Architecture

```
Global header · nav · footer (all pages)
         │
    ┌────┴────┬────────────┐
    ▼         ▼            ▼
 index.html  story/     about.html
 (Home)      ubuntu.html (About / Access)
             (Story)
```

**Navigation:** Home · Stories · About — persistent in header and footer on every page.

---

## Getting Started

### Run locally

1. Clone or download this repository.
2. Open `index.html` in a modern browser.

No server is required.

### Compile Sass

```bash
npx sass sass/main.scss css/main.css --style=expanded
```

Watch mode:

```bash
npx sass sass/main.scss css/main.css --watch
```

---

## Project Structure

```
storycast/
├── index.html, about.html
├── story/ubuntu.html
├── sass/                 # SCSS partials + main.scss (cascade layers)
├── css/main.css          # Compiled output
├── js/main.js            # Nav, animations, form validation
├── assets/
│   ├── images/           # JPG photos
│   ├── audio/            # Ubuntu talk MP3
│   ├── video/            # Local MP4 for <video>
│   ├── captions/         # WebVTT
│   └── transcripts/      # Plain-text transcript
└── documentation/        # Research, documentation, and sitemap PDFs
```

---

## Sass Architecture

ITCSS-inspired modules with **cascade layers** defined in `sass/main.scss`:

```scss
@use 'sass:meta';
@layer base, layout, components, utilities;
// Each partial loaded via meta.load-css() inside its layer block
```

| Layer | Partials |
|-------|----------|
| `base` | reset, global |
| `layout` | header, footer, navigation, grid |
| `components` | buttons, cards, media-player, transcript, forms |
| `utilities` | helper classes (spacing, visibility, tags, wordmark) |

Token files live in `abstracts/` and are `@use`d inside each partial.

**Naming:** BEM-style — e.g. `site-header__logo`, `story-card__body`, `btn--accent`.

---

## Semantic HTML

- Landmarks: `<header>`, `<nav>`, `<main>`, `<article>`, `<section>`, `<aside>`, `<footer>`
- Media: `<video>` + `<track>`, `<audio>`, `<figure>`, `<figcaption>`
- Data: `<dl>` for stats/metadata, `<time>` for transcript timestamps, `<cite>` for quotes
- Skip link, logical heading hierarchy, footer nav groups

---

## Responsive Design

- **Mobile-first** breakpoints: 768px · 1024px · 1440px
- **CSS Grid** — page shell, cards, footer, story layout
- **Flexbox** — navigation, hero actions, forms
- **Container queries** — story cards switch layout at `@container story-card (min-width: 400px)`

---

## Accessibility (WCAG 2.1 AA)

| Feature | Details |
|---------|---------|
| Skip link | Jump to `#main-content` on all pages |
| Keyboard | Full tab navigation; mobile menu via keyboard |
| Focus | 3px orange `:focus-visible` outline |
| Video | `<track kind="captions">` — `assets/captions/ubuntu.vtt` |
| Audio | Transcript link in `<figcaption>` + downloadable TXT |
| Transcript | Inline on story page + `assets/transcripts/ubuntu-transcript.txt` |
| ARIA | Nav toggle, form errors, live regions where HTML is insufficient |
| Motion | `prefers-reduced-motion` respected |

---

## Media

Featured story: **Ubuntu: Community Beyond Borders**

- Video + captions: `story/ubuntu.html`
- Audio: `assets/audio/ubuntu-dialogues.mp3` (home page)
- Full talk: [YouTube](https://www.youtube.com/watch?v=vBUy7XmbB7M)

---

## Rubric Summary

| Criterion | Status |
|-----------|--------|
| Semantic Structure | HTML5 landmarks, accessible media, captions/transcripts |
| Sass & CSS | Partials, tokens, BEM, `@layer` cascade |
| Responsive Design | Grid, Flexbox, container queries |
| Accessibility | WCAG AA features documented and implemented |
| Documentation | README + PDFs in `documentation/` |

---

## Deploy (GitHub Pages)

1. Push repo to [github.com/n-ruranga/storycast](https://github.com/n-ruranga/storycast).
2. **Settings → Pages →** deploy from `main` branch, root folder.
3. Submit `https://n-ruranga.github.io/storycast/` as the assignment URL.

---

## Author

Advanced Web Development — ALU BSE · 2026

**License:** Educational project.
