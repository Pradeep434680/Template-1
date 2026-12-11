# Phase 2 implementation report

## Experience

- The royal invitation opens with a short fold or fade, supports immediate skip and silent entry, and remembers entry in session storage. The ceremony timeline and sticky navigation follow the configured chapter order.
- Chapters can use cinematic hero, scrapbook, editorial, featured video, or emotional layouts. Chapter palettes, transition treatments, decorations, dates, times, and symbolic promises come from configuration.
- The digital album derives 33 demo pages from the wedding configuration. It supports responsive spreads, page corners, keys, touch gestures, chapter jumps, fullscreen where available, and a close action with focus restoration. Customers may supply a custom page sequence.
- The handwritten notebook, featured photo filters, alternate gallery layouts, zoomable lightbox, dedicated slideshow, and closing shortcuts use the existing wedding media.
- A single music player manages playlist selection, seeking, progress, repeat, volume, mute, and debounced chapter fades. Video playback temporarily suspends active music, coordinates competing videos, and pauses when it leaves the viewport. Reels are manually navigable.

## Components and configuration

`playback.tsx` coordinates the soundtrack, video playback and active-chapter state. `viewers.tsx` loads the flipbook and slideshow on demand. `viewer-dialog.tsx` provides native modal and fullscreen handling. `media.tsx` extends the original gallery and film components. `src/config/experience.ts` holds feature defaults and the automatic book generator. Wedding-specific choices belong in `src/config/wedding.ts`.

No dependencies were added. Images use local WebP assets and lazy loading. A custom high-resolution image is fetched when selected in the lightbox. Video sources mount on play. The book and slideshow request photos as they are shown. Motion and CSS provide transitions with reduced-motion behavior.

## Verification

- `npm run lint`, `npm run typecheck`, and `npm run build` succeeded. Next.js prerendered the home route.
- Playwright with Chromium passed at 360 × 780, 390 × 844, 430 × 930, 768 × 1024, 1024 × 768, and 1440 × 900, plus 844 × 390 landscape. Checks included page and book overflow, responsive page count, fullscreen, keyboard and swipe navigation, focus restoration, reduced motion, and session entry.
- Browser checks also verified slideshow timing and pause, gallery zoom and thumbnails, chapter navigation and track changes, manual soundtrack selection, video coordination and offscreen pauses, reel navigation, and unavailable image and video fallbacks.
- A separate Chromium check verified silent entry, keyboard seeking, persisted mute, volume and repeat settings, and the closing clipboard fallback.
- An alternate configuration was built with feature flags disabled, one ceremony disabled, and the order changed. The prerendered HTML reflected all three changes.
- Captured the desktop invitation and desktop and mobile book spreads during verification.

## Known limitations and Phase 3

- The demo reels reuse landscape photo films. The recommended native portrait deliverables and high-resolution photo replacements are listed in [MEDIA_REQUIREMENTS.md](MEDIA_REQUIREMENTS.md).
- Fullscreen and sound volume controls depend on the browser and device. Chromium desktop and mobile-size emulation cover this pass. Physical iOS and Android testing, production performance measurements, and customer-media optimization remain Phase 3 work.
