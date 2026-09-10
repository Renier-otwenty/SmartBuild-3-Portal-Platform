# Favicon set — SmartBuild Orbit Lock

Navy plate · white ring · orange node. **Ring + node only** — the ascending
bars are dropped below 32px per Brand Book v2.5, so the mark stays legible at
favicon sizes.

## Files

| File | Purpose |
|---|---|
| `favicon.svg` | Scalable master (modern browsers) |
| `favicon-16.svg` / `-32.svg` / `-48.svg` | Sized SVG sources for raster export |
| `apple-touch-icon-180.svg` | iOS home-screen icon source |
| `icon-512.svg` | PWA / high-density source (also export 192px) |
| `site.webmanifest` | PWA manifest (theme + background = Deep Navy `#0B1F3A`) |

## Exporting PNG / ICO

SVG → PNG/ICO rasterisation is a build step (kept out of the repo to avoid
binary churn). With any of ImageMagick / `rsvg-convert` / `sharp`:

```bash
# PNGs
for s in 16 32 48 180 192 512; do
  rsvg-convert -w $s -h $s favicon.svg -o favicon-$s.png
done
# multi-resolution .ico
magick favicon-16.png favicon-32.png favicon-48.png favicon.ico
```

## HTML `<head>` wiring

```html
<link rel="icon" href="/favicon.svg" type="image/svg+xml">
<link rel="icon" href="/favicon-32.png" sizes="32x32" type="image/png">
<link rel="icon" href="/favicon-16.png" sizes="16x16" type="image/png">
<link rel="apple-touch-icon" href="/apple-touch-icon-180.png">
<link rel="manifest" href="/site.webmanifest">
<meta name="theme-color" content="#0B1F3A">
```
