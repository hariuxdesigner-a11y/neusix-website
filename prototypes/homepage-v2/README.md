# NeuSix homepage v2: design prototype

A static, self-contained HTML prototype of the redesigned NeuSix homepage, built for stakeholder review. It is the design reference for porting the new homepage into the Next.js app in `src/`. It is **not** part of the Next.js build: nothing here is imported by the app, and ESLint ignores this folder.

## View it

From the repository root:

```bash
npx serve prototypes/homepage-v2
# or
python3 -m http.server 8080 --directory prototypes/homepage-v2
```

Then open the printed local address. Opening `index.html` straight from disk also works, but the services library loads `m/names.json` with `fetch`, which some browsers block on `file://`.

## What's in it

| Path | Contents |
|---|---|
| `index.html` | All sections, in the same order as the dev site. Each section carries its own `<style>` block. |
| `site.css` | Tokens (colour, type, spacing, easing), fonts, buttons, header, reveal grammar, reduced-motion rules. |
| `site.js` | One motion layer: Lenis smooth scroll, a single rAF tick loop, IntersectionObserver reveals, marquees, the services library rail and 600-dot sphere, competencies tabs, industries, approach, outcomes counters, impact staircase, FAQ, CTA parallax. |
| `lenis.min.js` | Lenis 1.1.13, bundled locally. |
| `f/` | Mona Sans (variable) and JetBrains Mono 400/500. |
| `l/` | NeuSix and client logos. |
| `m/` | Section photos and videos (colour grade baked in), hero films, `names.json` (600 service names by area). |

## Hero

Matches the Figma hero (Website Redesign v1, frame 6):

- H1 84/88 px at 1440, Mona Sans 500, letter-spacing −3.5%, centred.
- Lede 19/30 px, slate, one line on desktop.
- 24 px vertical rhythm, primary button 48 px tall with 6 px radius, secondary as a brand text link.
- **Film on desktop and tablet:** drawn live in WebGL by `film.js` (about 175 KB gzipped), at the screen's real pixels. It's sharp on Retina at any size and runs at the display's frame rate.
  - Source and notes: `film-src/`.
  - Look: the band layout in the paper theme, with solid ink strokes, lilac fills and soft shadows.
  - Framing: the Figma window, with the frame shown 1.347× the page width and clipped to 1425:716.
- **Fallback and phones:** 35 s seamless video loops rendered from the same code.
  - `m/hero-ink-w.webm` (1632×716) for desktops that can't run the live film. The page uses it automatically; add `#video` to the address to force it.
  - `m/hero-ink-m.webm` (1080×990, with an H.264 `.mp4` for older iPhones) for phones.
  - Posters: `m/hero-ink-w.jpg` and `m/hero-ink-w2.jpg` (2x), `m/hero-ink-m.jpg`.
- The small round button is the film's only pause control.

## Motion and accessibility notes

- Every animation uses transform and opacity only. Colour grading is baked into the media, not applied with live CSS filters.
- `prefers-reduced-motion` turns off smooth scroll, loops, parallax and the film, and shows every reveal straight away.
- Loops pause when off-screen, and the marquees and competencies tabs also pause on hover or keyboard focus. Apart from the hero film, nothing has a visible pause button, by design request. If strict WCAG 2.2.2 compliance is required, add one global "pause motion" control.

## Content to confirm before launch

- The "250% average ROI" figure (kept as on the dev site).

## Live preview

A hosted copy of this prototype for review is on Claude: https://claude.ai/artifact/RXo5t9V1oPWB3CM7A8kSRB (private until it is shared).
