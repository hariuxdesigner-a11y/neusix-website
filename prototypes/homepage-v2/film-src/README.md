# Hero film: live WebGL source

`../film.js` is built from these files. They are the NeuSix hero film engine (three.js), the same code the Remotion project in "Final 3" uses to render the video, with a live mode added for the browser.

## What the live mode changes

All changes are opt-in through `createFilm(canvas, width, height, opts)`. Offline (Remotion) renders are unaffected.

| Option | Effect |
|---|---|
| `live: true` | No `preserveDrawingBuffer`, no `gl.finish()` per frame, no MSAA on the full-screen composite. Blur, bloom and shadow buffers keep the 1x design size, so softness looks the same at any resolution. |
| `view: { fw, fh, x, y }` | Draws only a `width × height` window of a `fw × fh` frame (three.js `setViewOffset`), so the page renders just the visible part of the band, at the screen's own pixels. |
| `samples` | MSAA samples for the scene and signal buffers. The page uses 4 below 2.2 MP and 2 above. |
| `inkMax: true` | Overlapping stroke segments blend with MAX instead of adding, so thin lines stay solid instead of beading into dotted lines. Faint strokes get the same lift as the soft look, so contrast holds. |

## How the page uses it

`site.js` starts the film on desktop and tablet (768px and wider) when all of these are true: WebGL2 is available, reduced motion is off, Save-Data is off, and the address has no `#video`.

- **Timing:** it starts after the page has loaded and the browser is idle. Until then the poster image shows, and it is the film's first frame.
- **Size:** it renders at up to 2x device pixels, capped at 4.6 MP.
- **Framing:** it uses the band's Figma window: frame 1920×800, window x 261.5 to 1686.5, y 84 to 800.
- **Pausing:** it pauses off-screen, in a background tab, or from the round pause button.
- **Fallback:** it switches to the video if the median frame time over the first frames is above 45 ms (under about 22 fps), if the WebGL context is lost, or if setup fails.
- **Phones:** they always use the video.

## Rebuild

This repo doesn't depend on three.js, so build in a scratch folder (three 0.170.0):

```bash
cd prototypes/homepage-v2/film-src
npm init -y >/dev/null && npm i --no-save three@0.170.0 esbuild
npx esbuild entry.js --bundle --minify --format=iife --target=es2019 --legal-comments=none --outfile=../film.js
rm -rf node_modules package.json package-lock.json
```

The output is about 620 KB minified, about 175 KB gzipped, three.js included.
