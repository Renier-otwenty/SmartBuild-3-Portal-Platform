# SmartBuild Design System

The canonical brand layer for the SmartBuild Portal Platform — the marketing
website **and** the SmartBuild OS application both consume these tokens, fonts,
logo lockups, and favicon set so brand compliance (Brand Book v2.5) is enforced
in one place instead of re-implemented per app.

> **Repository state note.** At the time this layer was authored, this repository
> contained only `README.md` — the marketing-website and OS-application codebases
> were not present to audit in place. So rather than fabricate pages/features/copy
> (out of scope), this establishes the reusable brand foundation the deliverable
> calls for: design tokens, the approved font stack, the Orbit Lock logo lockups,
> the favicon set, and the brand-compliance reference. When the application code
> lands, wire it to these tokens/assets and run the QA gate in `BRAND.md`.

## Contents

```
design-system/
├─ BRAND.md                     # enforceable brand-compliance reference + QA gate
├─ tokens/
│  ├─ tokens.css                # CSS custom properties — runtime single source of truth
│  ├─ tokens.scss               # SCSS mirror for build-time colour math
│  ├─ tokens.json               # DTCG/Style-Dictionary tokens for tooling
│  └─ tailwind.preset.js        # Tailwind preset (replaces default palette — no off-palette utilities)
├─ typography/
│  └─ typography.css            # sans-serif base styles + type scale utilities
├─ logo/
│  ├─ orbit-lock-primary.svg    # icon + SmartBuild + AFRICA (light bg)
│  ├─ orbit-lock-primary-inverse.svg  # same, for dark/navy backgrounds
│  ├─ orbit-lock-secondary.svg  # icon + SmartBuild (constrained nav)
│  ├─ orbit-lock-stacked.svg    # square contexts (avatars, splash)
│  └─ orbit-lock-icon.svg       # logomark only (established-context use)
└─ favicon/
   ├─ favicon.svg + sized SVGs  # navy plate / white ring / orange node
   ├─ site.webmanifest
   └─ README.md                 # PNG/ICO export + <head> wiring
```

## Usage

**Plain CSS**
```html
<link rel="stylesheet" href="/design-system/tokens/tokens.css">
<link rel="stylesheet" href="/design-system/typography/typography.css">
```
Then reference semantic tokens only — `color: var(--sb-text)`,
`background: var(--sb-primary)`, `color: var(--sb-cta-text)` on orange fills.

**Tailwind**
```js
// tailwind.config.js
module.exports = { presets: [require('./design-system/tokens/tailwind.preset.js')] };
```
The preset **replaces** Tailwind's default colours, so off-palette utilities
(`bg-green-500`, stray blues/grays) don't exist — a build-time guardrail.

**SCSS** — `@use './design-system/tokens/tokens.scss' as sb;`

**Design tooling** — feed `tokens/tokens.json` to Style Dictionary / Figma Tokens.

## The rules, in one line each

- **Colour:** six only, one named navy, no green; orange is an accent, never a flood.
- **Type:** sans-serif only, no serif/Lora, body ≥ 16px on web.
- **Logo:** Orbit Lock lockups; never recolour, rotate, or split ring from node.
- **Voice:** serious/protective/direct; no banned hype; capabilities coordinated, not claimed.
- **Copy locks:** right tagline per context, "fees on enquiry", exact contact block, SmartBuild leads.

See **[BRAND.md](./BRAND.md)** for the full reference and the per-screen QA gate.
