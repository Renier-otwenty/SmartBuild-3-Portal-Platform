# SmartBuild Brand Compliance Reference

**Source of truth:** SmartBuild Brand Book v2.5. This document is the enforceable
subset for the web/app codebases — the checklist every screen and page must pass.
If a rule here conflicts with a later Brand Book revision, the Brand Book wins.

> The brand is a **commercial trust system, not decoration.** Every screen must be
> credible enough to sit in front of a bank, investor, board, or legal advisor.

---

## 1. Colour — six colours only, one named navy, no green

| Token | Hex | Role |
|---|---|---|
| Deep Navy | `#0B1F3A` | Authority: headers, nav, primary buttons/anchors, dark sections |
| Light Blue | `#1EA7E1` | Secondary accent: links, icons, section markers, structural rules |
| Orange | `#F28C28` | CTA / emphasis / warning **only** — an accent, never a flood colour |
| White | `#FFFFFF` | Canvas |
| Light Gray | `#EEF1F4` | Panels, table fills, dividers, card backgrounds |
| Charcoal | `#2F3437` | Body text (**never pure black**) |

**Derived navy ramp** (shades of navy — *not* new brand colours):
`#081629` (hero depth / dark footer) · `#3C4C61` (secondary panels / hover / active) ·
`#6D7989` (muted text / captions on light) · `#DADDE1` (subtle tint fills / borders).

**Rules**
- No off-palette colour anywhere — no stray blues/grays, and **no green**.
- Orange is selective: CTAs, warnings, totals, emphasis. Never a background flood.
- **White text on orange fails AA** — put Deep Navy text on orange fills
  (`--sb-cta-text`). Never navy text on a navy fill.
- Table headers are high-contrast: navy fill + white bold text (primary), or
  light-gray fill + navy bold text (secondary). Header text is never faint.
- Consume colour via the design tokens (`tokens/*`), never hardcoded hex.

## 2. Typography — sans-serif only

Geometric sans stack (`Inter` / `Aptos` / system UI). **No serif headings anywhere.**
Flag and replace any **Lora** or decorative font found in the codebase.

| Level | Print spec | Web (16px root) |
|---|---|---|
| H1 / headline | 24–30pt bold | `--sb-fs-h1` 32–40px, 700 |
| H2 / subheading | 13–16pt bold | `--sb-fs-h2` 20px, 700 |
| Body | 9–11pt regular | `--sb-fs-body` 16px (**never below 16px on web**) |
| Table / dense UI | 7.5–9pt | `--sb-fs-ui` 14px |
| Caption / note | 6.5–8pt | `--sb-fs-caption` 12px |

## 3. Logo — Orbit Lock (closed verification ring + node seated in the gap)

| Lockup | File | Use |
|---|---|---|
| Primary | `logo/orbit-lock-primary.svg` (+ `-inverse` for dark) | icon + "SmartBuild" + "AFRICA", horizontal — headers / footers / nav |
| Secondary / minimal | `logo/orbit-lock-secondary.svg` | ring+node icon + "SmartBuild" — constrained nav bars |
| Stacked | `logo/orbit-lock-stacked.svg` | square contexts — social avatars, app splash/loading |
| Icon-only / logomark | `logo/orbit-lock-icon.svg` | app icon, favicon, watermark — **only where SmartBuild is already established**, never as first introduction |
| Favicon | `favicon/` | ring+node only below 32px; navy plate / white ring / orange node; 16/32/48/180/512 |

**Rules**
- Clear space: minimum **1X** (X = node square height) on all sides.
- Minimum size: **100px** full lockup / **24px** icon-only on screen.
- On dark/navy backgrounds use the inverse lockup — never light-on-light or navy-on-navy.
- **Never** redraw, rotate, skew, recolour outside the six-colour palette, or
  separate the ring from the node.
- Every logo `<img>` needs alt text: `"SmartBuild Africa"` (primary/stacked) or
  `"SmartBuild"` (secondary/icon).

## 4. Voice & content

**Tone:** serious, protective, commercially realistic, direct. Write to protect the
reader's money and decision — not to reassure them.

**Banned words** (unless backed by stated evidence): *game-changing, revolutionary,
world-class, cutting-edge, seamless, one-stop, end-to-end, hassle-free, best-in-class,
leading, premier.*

**Claims discipline:** never claim a capability SmartBuild does not perform in-house.
Legal, survey, valuation, and engineering work is **coordinated**, not "performed."

### Taglines — use the right one per context (do not default all copy to one)

| Tagline | Use |
|---|---|
| **Build Better, Live Smarter** | Master brand — site-wide footer / brand signature |
| **Verify Before You Pay** | Diaspora Property Protection Desk / transaction-risk pages only |
| **Before You Send Money, Verify First** | CTA blocks, diaspora-facing flyers / forms |
| **Evidence Before Payment** | Payment-risk / social-proof contexts |
| *Better Decisions for Smarter Living* | RealSmart / platform-stage only — **not** in service-facing copy |

### Pricing (locked)

All client-facing pages state **"fees on enquiry."** No figures, no "from X" pricing,
anywhere public-facing.

### Locked contact block (verbatim, wherever contact info appears)

> WhatsApp +256 773 826 673 · info@smartbuild-africa.com · smartbuild-africa.com

No other phone, email, or domain.

### Brand tier

**SmartBuild** leads on all external pages. Do **not** present **RealSmart** as the
current main product in service-facing copy. (`SmartBuild Africa` = regional descriptor;
`SmartBuild Solutions Uganda` = legal entity, for contracts/legal footers only.)

---

## 5. QA gate for a page/screen swap

Before declaring any screen brand-compliant, confirm — each is pass/fail:

- [ ] Six colours only; one named navy; **green absent**; colour comes from tokens, not hex.
- [ ] Orange used as an accent only — not a flood; navy text (not white) on any orange fill.
- [ ] Table headers high-contrast (navy+white or gray+navy); no faint header text.
- [ ] Sans-serif throughout; **no serif / Lora**; body ≥ 16px on web; sizes within scale.
- [ ] Correct Orbit Lock lockup for the background; clear space ≥ 1X; not clipped; ≥ min size.
- [ ] Favicon is the ring+node navy-plate set; full export sizes present.
- [ ] No banned hype word (or it is evidenced); no capability claimed that isn't in-house.
- [ ] Correct tagline for the context; **SmartBuild** (not RealSmart) leads.
- [ ] Locked contact block present and exact where contact info shows; pricing = "fees on enquiry".
- [ ] No broken contrast (white-on-orange, navy-on-navy); no clipped logo; no leftover unused assets.
