# Phase 3 testing report

## Build and functional checks

- Production build prerendered the home route. ESLint and TypeScript passed. Strict media validation reported 77 unique paths, 4.17 MiB referenced, and zero errors or warnings. It reported 30 paths reused across multiple views.
- Chromium 158 passed at 320 × 740, 360 × 780, 390 × 844, 430 × 930, 768 × 1024, 1024 × 768, 1440 × 900 and 1920 × 1080, plus 844 × 390 landscape. The visitor journey exercised invitation entry and skip, music permission and controls, chapter navigation, gallery filters and zoom, keyboard and touch book controls, fullscreen, slideshow timing, video coordination, reels and missing media.
- The final default build confirmed the no-JavaScript wedding story, mobile hero source selection, a single initial wedding-image request at the tested 390 px viewport, all nine chapters, no horizontal overflow, the missing hero fallback, and omission of the QR until a permanent URL is supplied.
- Firefox 161 WebDriver smoke tests passed for opening, soundtrack, film coordination, desktop book spread, slideshow, gallery and modal behavior. The retry followed a layout correction to keep progress controls clear of the gallery.
- An isolated customer build verified empty scaffold media, duplicate-name protection, validation of missing required media, custom wedding metadata, Eternal Romance styling, disabled features and no demo configuration or media leakage. The three theme presets and development-only preview guard were checked separately.
- Sharp created WebP and AVIF variants. FFmpeg produced a playable H.264/AAC clip, a WebP poster and a normalized MP3. Repeated writes were rejected.
- A build configured with the reserved HTTPS test address verified the clipboard value, WhatsApp link and downloaded PNG. The QR decoded to that address from both the browser canvas and a one-page A4 PDF.

## Local Lighthouse 13.8.0

| Metric | Phase 2 mobile | Phase 3 mobile | Phase 2 desktop | Phase 3 desktop |
| --- | ---: | ---: | ---: | ---: |
| Performance | 79 | 89 | 99 | 100 |
| Accessibility | 95 | 100 | 95 | 100 |
| Best Practices | 96 | 100 | 96 | 100 |
| SEO | 100 | 63 | 100 | 63 |
| LCP | 2.91 s | 2.44 s | 0.60 s | 0.48 s |
| CLS | 0 | 0 | 0 | 0 |
| Total Blocking Time | 621 ms | 377 ms | 69 ms | 39 ms |
| JavaScript transfer | 187 KiB | 142 KiB | 187 KiB | 142 KiB |
| Total transfer | 476 KiB | 388 KiB | 476 KiB | 328 KiB |

These are local navigation lab runs. The mobile performance score was one point below the suggested target. Residual blocking time remains an opportunity for a deeper hydration pass. The SEO deduction came from the deliberate noindex default. INP and field Core Web Vitals were unavailable.

## Visual captures and coverage limits

The baseline and final image sets included every requested opening, chapter, viewer and closing surface at 390 and 1440 px. The final capture set contains 40 PNGs. Local, ignored artifacts are under `artifacts/phase-3/`: `before/` has baseline contact sheets, `final/` has the per-section captures, and `lighthouse/` has raw reports. The share dialog, Firefox gallery, and QR print proof are stored alongside them.

Physical iOS and Android, Safari, Edge, deployed social previews, and field performance remain to be tested on the final public domain.
