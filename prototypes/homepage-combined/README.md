# NeuSix homepage: combined prototype

A static HTML prototype of the homepage that combines two builds, as management asked:

- **Partner build** (neusix-website.vercel.app): the hero, "Purpose-built AI transformation", the Microservices library capability cards and "Why NeuSix".
- **NeuSix v2** (`prototypes/homepage-v2`): everything else, including the header, clients, stats, the 600 sphere, competencies, services, industries, approach, outcomes, impact, FAQ, CTA, resources and footer.

It's a design reference for the Next.js app, not part of its build: ESLint and TypeScript both ignore `prototypes/`.

## View it

```bash
npx serve prototypes/homepage-combined
# or
python3 -m http.server 8080 --directory prototypes/homepage-combined
```

## Type and colour

- **Lora** (400, plus italic) for headings, titles and big numbers.
- **Google Sans Flex** for everything else, including the small uppercase labels. These are the partner build's two typefaces.
- **Colours** are the v2 tokens:
  - text `#0F0F1F`;
  - secondary text `#4A4A5A`;
  - links and accents `#403E8E`;
  - signal `#EF703D`.
- **Buttons** keep the v2 shape: ink, 6 px radius, arrow.
- **Font files** are bundled in `f/` (Latin subset). Both fonts are under the SIL Open Font License.

## What changed from the partner sections

- **Hero:** keeps his full-screen lilac film and centred copy.
  - The buttons are "Connect with us", "Explore competencies" and "Explore services" (management feedback points 4 and 6).
  - The purple tint is baked into the film file (`m/hero-film*.mp4`) using an exact colour table, so no blend layer sits over the playing video.
- **Library cards:** all 12 drawings were redrawn on one 200×120 grid: centred, label clear below, one purple accent, one orange signal.
  - `python3 drawings-source.py` regenerates `drawings.js`.
  - Below the cards is the v2 sphere, with a soft frosted halo behind "600".
- **Why NeuSix:**
  - At 1360 px and wider, the statement sits left and three cards right.
  - Smaller tablets get the statement on top and cards below.
  - Narrow tablets get one card per row.
  - Phones get stacked cards.
- **Spacing:** each competency use reads as exactly two lines, and the two service columns are 96 px apart at desktop.

## Performance notes

- **Scroll effects** read cached positions, so no frame forces a layout.
- **Large media panels** (competencies, outcomes, CTA, purpose image) don't animate in, because an animated reveal repainted the whole panel on every frame.
- **Section films** start loading before they reach the screen, and play only while visible.
- **Measured** at 1440 px and 390 px while scrolling the whole page: the hero and Competencies drop no frames. Approach and the CTA drop at most one or two frames, about the noise level of the software-rendered test browser.
- **Hero film:** 3.1 MB on desktop and 1.1 MB on phones. It starts after the page loads, and Data Saver, reduced motion and slow connections get a still.

## Content still to confirm

- "4.5% ROAS achieved" on the healthcare case card. The dev site's highlights say "4.5% ROAS uplift". If the real figure is a 4.5x return on ad spend, it should read "4.5x ROAS".
- The 250% average ROI figure.
