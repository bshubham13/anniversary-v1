# AquiraCraft · Anniversary Experience

A private, cinematic anniversary journey — one link, sealed with your initials, written in gold.

Built with React + Vite, GSAP ScrollTrigger, Lenis smooth scroll and adaptive canvas spark particles.
Frontend only: there is no backend, no account, no storage. Everything the receiver sees travels inside the link itself.

---

## Quick start

Requires Node 20 or newer.

```bash
npm install
npm run dev       # local dev server
npm run build     # production build → dist/
npm run preview   # preview the production build
```

The build uses relative asset paths (`base: './'`), so the contents of `dist/` can be dropped into any
folder on any static host (or opened from a sub-path) with no extra configuration.

---

## How it works

| Path | What it is |
| --- | --- |
| `/` | The landing page: the brand, the sample preview, and the creator flow |
| `/` → “See the sample experience” | Opens the journey with the sample couple (Aarav & Meera) |
| `/` → “Create our link” | The creator flow: two names, anniversary date (or years), a message |
| `/?e=<encoded>` | The receiver flow: the full journey, built from the link's data |

**The link carries everything.** The creator flow packs the names, the date (or the number of years) and
the message into the URL as base64url-encoded JSON in the `e` query parameter (`src/lib/codec.js`).
No server is involved — copy the link, share it on WhatsApp, and it plays the journey back.
A link that cannot be decoded simply lands on the landing page with a short notice.

**Sample preview.** `/` (no `e` parameter) is the sample experience — the couple, reasons, milestones and
letter all come from `src/data/sampleData.js`. Change that file and the sample changes.

---

## The journey (7 stages, plus the sealed opening)

1. **Sealed opening** — a wax seal with the couple's initials. Tapping it breaks the seal and unlocks the scroll.
2. **Since** — the anniversary date, with the years and days counted out.
3. **Names in golden sparks** — the two names gather out of gold particles on a canvas.
4. **The years that made us** — up to five milestones, each with a glass photo frame and its year.
5. **Reasons I would choose you again** — sealed cards, tap to turn each one over.
6. **The letter** — the message, one line at a time, revealed as you scroll.
7. **Two rings, one promise** — the one pinned scene: two gold rings drift together into one.
8. **Finale** — “Every year, I choose you”, a spark celebration, and a replay.

Motion: entrances 600–1100 ms, `power3.out` easing, 60–80 ms stagger, gentle parallax on the photo frames,
a sheen across the glass. No bounce, no scroll-jacking — the rings scene is the only pinned (sticky) section.

---

## Photos — skeleton only

Per the brief, this build has **no photo upload, no photo storage and no accounts**, and no photo data is
encoded in the link. The five photo frames are always filled with art-directed gradient / glass art
(see `.art-0` … `.art-4` in `src/styles/journey.css`), so the journey is complete and never shows an empty
box or a broken image. Real photo handling can be added later without touching the stage structure —
each frame is the `PhotoFrame` component (`src/components/PhotoFrame.jsx`).

---

## Editing content

Everything sample-related is in **one file**: `src/data/sampleData.js`

| Export | What it controls |
| --- | --- |
| `brand` | Brand name, contact email, version stamp |
| `samplePayload` | The sample couple: names, date, years, letter (one line per line break) |
| `reasons` | The six “reasons I would choose you again” cards |
| `milestones` | Up to five milestone titles and captions |
| `copy` | All headings and interface text |

Colours live as CSS variables at the top of `src/styles/base.css` (deep emerald, warm gold, ivory).
The layout breakpoints are 900 px and 720 px; the experience is designed mobile-first at 390 px.

---

## Accessibility & performance

- Semantic landmarks (`header`, `main`, `section`, `footer`), one `h1` per view, skip-free landmark order.
- Real buttons with `aria-expanded` / `aria-current` for the reason cards, the seal and the progress rail.
- Visible focus rings; the seal is keyboard operable (Enter / Space).
- `prefers-reduced-motion: reduce` — no Lenis, no GSAP tweens, no canvas animation: every stage shows its
  final state immediately (rings already merged, text fully visible).
- Canvas particles: DPR capped at 2, particle counts capped (≈900 on phones, ≈2400 on desktop), the
  animation loop pauses whenever its stage leaves the viewport, and text is sampled at a fixed step.
- Fonts are self-hosted through `@fontsource` — no external requests at runtime.
- Sound: none (the experience is silent by default).

---

## Project structure

```
aquiracraft-anniversary/
├── index.html
├── package.json
├── vite.config.js
├── src/
│   ├── main.jsx                  entry: fonts, styles, scroll restoration
│   ├── App.jsx                   tiny router: landing ↔ journey
│   ├── data/sampleData.js        ONE editable data file
│   ├── lib/
│   │   ├── codec.js              payload ↔ base64url URL codec
│   │   ├── dates.js              years / days / long-date helpers
│   │   └── scroll.js             shared Lenis handle
│   ├── hooks/useReducedMotion.js
│   ├── components/
│   │   ├── Landing.jsx           hero + sample CTA
│   │   ├── CreatorForm.jsx       the one-screen creator flow + link panel
│   │   ├── Journey.jsx           the receiver flow
│   │   ├── SealGate.jsx          the sealed opening
│   │   ├── ProgressRail.jsx      stage dots
│   │   ├── SparkText.jsx         particles → names
│   │   ├── SparkBurst.jsx        finale spark celebration
│   │   ├── PhotoFrame.jsx        gradient glass photo frame
│   │   └── stages/               StageDate, StageSparks, StageMilestones,
│   │                             StageReasons, StageLetter, StageRings, StageFinale
│   └── styles/                   base.css · landing.css · journey.css
├── screenshots/                  1440 / 768 / 390 screenshots of the built site
└── dist/                         production build (ready to upload as-is)
```

---

## Screenshots

`screenshots/` contains the built site captured at three widths:

- `1440-*.png` — desktop (1440 × 900)
- `768-*.png` — tablet (768 × 1024)
- `390-*.png` — phone (390 × 844)

Numbered by flow: `01-landing`, `02-creator`, `03-seal`, `04-date`, `05-sparks`, `06-milestones`,
`07-reasons`, `08-letter`, `09-rings`, `10-finale`, plus `11` / `12` reduced-motion shots at 390.

---

## Deploying

Upload the contents of `dist/` to any static host. Nothing else is needed — no environment variables,
no server, no database. After changing any source file, run `npm run build` again and bump the version
stamp in `src/data/sampleData.js` (`brand.version` / `brand.built`) so the footer shows the new build.

---

## Version

`v1.0 · built 2026-12-26` — shown in the landing footer and the finale footer.

Contact: aquiracraft@gmail.com
