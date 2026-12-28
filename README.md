# Shiya the Player — Digital Playground (桃花源)
An interactive multimedia portfolio that behaves like an immersive installation:
a night-black "treasure map" you explore. Built with **React + Vite +
Tailwind + GSAP + Framer Motion**, with **React Three Fiber** for the 3D scenes.
The current look is the "Afterglow" skin: black ground, film grain, a fixed
double-hairline frame with scrolled corners, Pinyon Script titles over
Cormorant Garamond body text.
```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # production bundle → /dist
npm run preview
```
> Always run from inside the project folder: `cd ~/shiya.the.player_website` first.
---
## The experience
- **Home = the map.** A fixed **1440×900 "stage"** (scaled to cover any screen)
  holds the spiral logo, a transparent 3D **carousel** hub, white **connector
  lines**, scattered `*` **star** nodes, and **4 nav plates** (opaque cards
  with script labels: `contact · works · about · manifesto`).
- **Click a plate** → opens that section page.
- **Click a `*` star** → "Gachapon": a random **work** opens (photography is
  excluded from the pool).
- **Below the map:** a scroll-driven 3D photo gallery (`ScrollGallery`), then a
  one-line colophon footer (`HomeFooter`). Keep contact info out of the footer;
  the Contact page has it.
- **Works page** has category filter chips. Each work renders as a narrative
  block (`WorkBlock`); the **photography** category instead renders as a
  masonry wall with a lightbox (`PhotoGrid` + `Lightbox`).
- **Easter egg:** a 3D glass butterfly on the Works page; clicking it drops
  into the 3D "world archive" scene.
- **Mobile (`<768px`) gets a different home map**, not a shrunk copy of the
  desktop one. See "Mobile map" below.
---
## Project structure
```
public/assets/            ← all art (see "Assets" below)
src/
├─ App.jsx                ← composition + view state machine
├─ index.css              ← background, grain, frame, .stage, .nav-label, .link-pill
├─ data/
│  ├─ projects.js         ← sections, categories, plate/star positions, works loader
│  └─ works/NN-slug.js    ← ★ one file per work; the NN prefix is the display order
├─ hooks/
│  ├─ useMouseParallax.js ← mouse → CSS vars (--mx/--my) for background drift
│  ├─ useStageScale.js    ← scales the 1440×900 stage to COVER the viewport (desktop)
│  ├─ useIsMobile.js      ← matchMedia(max-width:767px), live-updating
│  └─ useMobileLines.js   ← computes the mobile connector lines from live positions
└─ components/
   ├─ Background.jsx       ← night base + rings + grain (hosts the SVG grain filter)
   ├─ Frame.jsx            ← fixed double rule + corner flourishes
   ├─ MapLines.jsx         ← renders /assets/lines.svg (desktop lines)
   ├─ HeroCarousel.jsx     ← carousel_hero_v2.webm, GSAP 3D tilt, `mobile` prop;
   │                          iOS/Safari fall back to carousel_hero_v2_mobile.webp,
   │                          then to the still poster PNG
   ├─ ShardGrid.jsx        ← desktop: the 4 nav plates at Figma coords
   ├─ NavPlate.jsx         ← one nav plate card (shared by desktop + mobile)
   ├─ NavLabel.jsx         ← the script nav word (shared by desktop + mobile)
   ├─ StarField.jsx        ← desktop: `*` Gachapon nodes (glow on hover)
   ├─ MobileMap.jsx        ← phone-width home map
   ├─ ScrollGallery.jsx    ← home scroll section; lazy-loads ScrollGalleryScene.jsx (3D)
   ├─ HomeFooter.jsx       ← hairline + colophon
   ├─ Page.jsx             ← section page (works list / about / contact / manifesto / single work)
   ├─ WorkBlock.jsx        ← one work: media + copy + links + deep-dive button
   ├─ PhotoGrid.jsx        ← photography masonry wall (uses WebP thumbnails)
   ├─ Lightbox.jsx         ← full-size photo viewer
   ├─ ProjectModal.jsx     ← frosted-glass "project deep-dive" case-study overlay
   ├─ ArchDiagram.jsx      ← inline-SVG architecture pipeline (for the modal)
   ├─ CodeBlock.jsx        ← tiny dependency-free syntax highlighter (for the modal)
   └─ butterfly/           ← ButterflyEgg (3D butterfly), WorldArchive (3D world), SafeMount
```
All three.js code is behind `React.lazy`, so the first page load only fetches
React, Framer Motion, GSAP and the site code. `vite.config.js` splits vendors
into stable chunks (`react`, `motion`, `gsap`, `r3f`, `three`) so they stay
cached across deploys.
### Mobile map (`<768px`)
`App.jsx` swaps the whole desktop `.stage` tree for `MobileMap.jsx` below that
breakpoint. It is a separate proportional layout, so everything is reachable
with a normal tap, no pinch or pan:
- **Anchors are `%`-of-viewport**, not Figma px: `mobileHub` / `mobileShards`
  / `mobileStars` in `projects.js`.
- **Connector lines are computed at runtime from live element positions**
  (`useMobileLines.js`, not a baked SVG). Endpoints are
  `getBoundingClientRect()` centers, so the lines can't drift out of sync with
  the layout. See `CLAUDE.md` for the history of getting the arc to read as one
  smooth curve.
- If you add a 5th section, add it to `mobileShards` too. Desktop's `shards`
  and mobile's `mobileShards` are independent.
### Project deep-dive modal (case study)
Each work can carry a `caseStudy` block (`goal`, `architecture:{nodes[],caption}`,
`code:{language,snippet}`, `analysis:[]`). A **project deep-dive** button on the
Works page opens `ProjectModal`. The highlighter is hand-rolled (no
`react-syntax-highlighter`) to keep the bundle small.
---
## Editing content
- **Add a work:** add one file `src/data/works/NN-slug.js` exporting
  `{ id, title, category, image (or video), body: [...paras], links?, caseStudy? }`.
  The `NN` prefix sets the order; the badge number is derived from position.
  It shows up on the Works page and in the star Gachapon pool automatically.
- **Categories:** `ai-art`, `3d-animation`, `realtime-generative`,
  `motion-vfx`, `illustration`, `product-ux`, `photography` (assigned by
  medium/tool, not theme). Listed in `categories` in `projects.js`.
- **Add a photo:** a photography work is just `{ id, category: 'photography', image }`.
  Resize the JPEG to 2400px on the long edge (quality 85), then make its grid
  thumbnail (see below). Without a thumbnail the grid falls back to the full file.
- **Edit a section:** `sections.about / contact / manifesto` in `projects.js`
  are plain text blocks (`body`, plus `skills` for about, `links` for contact).
---
## Assets (`public/assets/`)
| Path | Used for |
| --- | --- |
| `works/` | work images (JPEG) |
| `photography/` | full-size photos (2400px, for the lightbox) |
| `photography/thumbs/` | 800px WebP grid thumbnails |
| `scroll_gallery/` | 12 tiles for the home scroll gallery |
| `carousel_hero_v2.webm` / `_mobile.webp` / `_poster.png` | carousel hub video + fallbacks |
| `green glass butterfly 3d model/` | FBX + basecolor texture for the butterfly |
| `lines.svg` | desktop connector lines (generated from a Figma export, see below) |
| `star.svg`, `logo_s.svg` | map star / logo |
### Making photo thumbnails
```bash
cd public/assets/photography
for f in photograph_*.jpg; do cwebp -quiet -q 80 -metadata icc -resize 800 0 "$f" -o "thumbs/${f%.jpg}.webp"; done
```
### Regenerating `lines.svg` from a new Figma export
`lines.svg` was extracted from the Figma Frame-1 SVG export (`frame1.svg`, not
kept in the repo). If you re-export, regenerate the lines with:
```bash
cd public/assets
node -e 'const fs=require("fs");let s=fs.readFileSync("frame1.svg","utf8").replace(/<image[\s\S]*?\/>/g,"");const g=(s.match(/<(path|line|polyline|polygon)\b[^>]*\/?>/g)||[]).filter(e=>/b6ff00/i.test(e)).map(e=>e.replace(/\/?>$/,"/>"));fs.writeFileSync("lines.svg",`<svg width="1443" height="901" viewBox="0 0 1443 901" fill="none" xmlns="http://www.w3.org/2000/svg">\n`+g.map(e=>"  "+e).join("\n")+`\n</svg>\n`);console.log("lines:",g.length)'
```
The Figma lines were lime (`#b6ff00`); the committed `lines.svg` is recolored
white, so recolor again after regenerating.
---
## Design system
Two themes share one layout. Colours are CSS variables in `src/index.css`
(`:root` = night, `[data-theme='day']` = day); Tailwind's `ink`, `night` and
`white` read them, so `text-ink`, `bg-night`, `border-white/50` all flip.
- **Night (default "Afterglow"):** black ground, film grain, rings, double
  hairline frame with scrolled corners. Type: `Pinyon Script` (`font-script`:
  titles, nav words) · `Cormorant Garamond` (`font-body` / `font-serif` /
  `font-display`); Hangul falls back to Nanum Myeongjo / Nanum Brush Script.
- **Day (functional):** after her "Mindless Consumption, October 2025"
  reference. White ground, black `IBM Plex Mono` for everything, titles in
  green `rgb(95 125 0)`, highlighter `rgb(214 231 48)` on the selected chip and
  link pills, blue `rgb(81 114 190)` for frame rules, image frames, the
  timeline and keywords. No grain, rings or corner flourishes. The home photo
  flight keeps a black band.
- **Switching:** `ThemeToggle.jsx`, fixed top-right. An inline script in
  `index.html` sets `data-theme` before paint: saved choice (localStorage
  `theme`) wins, otherwise the system light/dark setting, followed live until
  the visitor picks one. `?theme=day|night` overrides for testing/screenshots.
- **Keywords:** wrap a phrase in `==…==` in any work's copy (body, deep-dive
  text, lists, timeline). `RichText.jsx` renders it blue by day, full-bright
  ink at night.
- **Accent rule:** pale green `#c9ffbf` (night) / highlighter (day) only on
  the selected filter chip and `.link-pill`; she rejected a full green recolor.
- **Coordinates** in `ShardGrid` / `StarField` / `projects.js` are in the
  **1440×900 Figma space**; the `.stage` scales them to the viewport.
- Honors `prefers-reduced-motion`.

(See `CLAUDE.md` for notes aimed at AI coding sessions.)
