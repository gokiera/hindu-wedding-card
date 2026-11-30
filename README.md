# Shubh Vivah — Scroll-animated Hindu Wedding Invitation

A digital wedding card that tells the whole wedding story as you scroll: Shree Ganeshaya Namah →
envelope → card opens → invitation → Roka/Tilak → Haldi → Mehendi → Sangeet → Ghodi & Baraat →
Mandap & Saat Phere → Vidaai → Reception → events timeline → RSVP. Soft devotional music
(tanpura, shehnai-style melody in Raag Bhupali, temple bells) plays in the background.

Built with **GSAP + ScrollTrigger** (scroll animation), **Lenis** (smooth scrolling) and **Vite**.

## Install & run

```bash
npm install
npm run dev        # open http://localhost:5173
```

```bash
npm run build      # production build into dist/
npm run preview    # preview the build
npm run music      # regenerate assets/audio/shubh-vivah.wav
```

## Where to edit

| What | File |
|---|---|
| Couple names, families, date, venue, RSVP contact, music, animation timings | `content/config.js` |
| Each function (Roka, Haldi, Mehendi, Sangeet, Baraat, Mandap, Vidaai, Reception) | `content/events.js` |
| Colours & fonts | `css/theme.css` |
| Scene list & creative brief | `docs/storyboard.md` |
| A single scene | `js/scenes/NN-name.js` (+ its block in `css/scenes.css`) |
| Motifs (Ganesha, diya, lotus, kalash, peacock feather, mandap, Om, toran, paisley…) | `js/motifs.js` |

**Add a function:** copy an object in `content/events.js`, change its values, and place it in order —
the timeline renders it automatically.

**Slower / faster animation:** change the numbers in `config.timings` (scroll distance per scene,
as % of screen height). E.g. `mehendi: 264` draws the henna 20% slower than `220`.

**Different music:** put an MP3 in `assets/audio/` and set `music.file` in `content/config.js`.
The bundled track is an original synthesis (no samples), so it is safe to share and sell. If you use
a shehnai or bhajan recording from elsewhere, make sure you have the licence for it.

## Folder structure

```
hindu-wedding-card/
├── index.html               # 14 empty <section>s, one per scene
├── content/config.js        # all wedding details + timings
├── content/events.js        # one object per function
├── css/theme.css · base.css · scenes.css
├── js/main.js               # Lenis + ScrollTrigger, loads scenes
├── js/music.js              # background music (fade-in, toggle)
├── js/motifs.js             # original SVG motifs
├── js/scenes/00-…13-*.js    # one file per scene
├── scripts/generate-music.js
├── docs/storyboard.md · references.md
└── assets/audio · images · video · fonts · reference
```

## Accessibility

* `prefers-reduced-motion` users get every scene fully drawn, with no pinning or scroll animation.
* Music never autoplays with sound — it starts on the first tap/click and can be paused any time.

## Deploy

Pushing to `main` builds and publishes to GitHub Pages via `.github/workflows/deploy.yml`.
Netlify / Vercel also work: build command `npm run build`, output folder `dist`.
