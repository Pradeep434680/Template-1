# Customize a wedding memory book

Copy the project for the new customer, keep the configuration types, and edit [src/config/wedding.ts](src/config/wedding.ts). Keep the album copy and date formats consistent across sections.

| Change | Where to edit |
| --- | --- |
| Bride and groom names | Set each person's `name` and `firstName` in `couple`. Update `couple.initials`, `title`, and name references in the timeline, chapters and written memories. |
| Date and place | Update top-level `date` and `location`, plus ceremony and timeline dates. Dates are display strings so you can localize them directly. |
| Introductions and story | Edit each person's `introduction`, `couple.story`, `timeline`, and `welcome`. |
| Opening, hero and closing photographs | Set `cover` and `closingPhoto`. The first entry in `couple.photos` is the wide photograph in the couple section. |
| Chapter text and sequence | Update the ceremony's `title`, `subtitle`, `date`, `description`, `cover` and `photos`. Set `enabled: false` to hide it or change `order` to move it. |
| Theme | Edit `royalIndianWedding` in [src/config/themes.ts](src/config/themes.ts) or export and select a different theme. Each chapter can override its own background, text and accent colors in `colors`. |
| Family and closing text | Update `family`, `memories` and `closingMessage`. Remove the fictional-demo footer by setting `demo: false`. |

## Media

- Put photos under `public/media/` and use root-relative URLs such as `/media/mehndi/hands.webp`. The demo's `photo()` helper expects WebP names without an extension. You can also use a `Photo` object directly for another format. Write a descriptive `alt`, optionally add a caption, and use CSS-style `position` values to change how the image is cropped.
- Place songs under `public/media/music/` and set `title` and `src`. Use top-level `songs` for the global playlist and optional ceremony `music` to add tracks when that chapter is enabled. Guests control playback.
- Place films under `public/media/videos/`. Add a video with a stable `id`, `title`, `description`, `src` and `poster` to a ceremony's `videos`. Enabled chapters supply the film section automatically. An H.264 MP4 with a WebP poster is a practical starting format.
- Add a record to `ceremonies` with a unique URL-safe ID to introduce a new chapter. Choose `editorial`, `scrapbook`, `cinema`, `panorama` or `portrait` for its layout. Chapter links, numbering, photos, and films follow the enabled, sorted configuration automatically.
- For a separate wedding, give the copy its own deployment and domain. Run the checks in the README and preview the first screen, chapter menu, album, audio and film controls on a phone. Include only customer media cleared for the intended audience and update the license record.

## Phase 2

| Experience | Configuration |
| --- | --- |
| Invitation | Set `openingStyle` to `fold` or `fade`. Use `features.openingAnimation: false` for an immediate entry or `features.opening: false` to omit the invitation. The text, cover and initials come from the wedding configuration. |
| Ceremony | Select `cinematic`, `scrapbook`, `editorial`, `video`, or `emotional`. Legacy layouts remain accepted. Set `time`, `colors`, `transition`, and optional `decoration` for each chapter. The video layout uses the first film, with a photograph when no film is available. |
| Music | Put cleared tracks in `public/media/music/`. Configure global `songs` and the `music` array per ceremony. Its first song is the automatic track. Set `features.ceremonyMusic: false` to disable automatic selection. Manual track choices switch off Follow chapters until the visitor turns it back on. Playback preferences persist locally and the browser still requires a gesture to begin playback. |
| Digital book | Omit `bookPages` to derive a book from the wedding story, enabled chapters, family, and memories. Supply `bookPages` to replace the full sequence. Give each page a unique `id`, a `chapter`, a `title`, and a `layout` of `cover`, `photo`, `pair`, `collage`, `story`, `note`, `chapter`, or `closing`. Add optional `photos`, `date`, `text`, and a light `color` that contrasts with dark text. Consecutive pages can share the same chapter name. |
| Notebook | Add `diary` entries with `title`, `date`, `author`, and `text`. Optionally add `photo`, `video`, and a `style` of `lined` or `letter`. |
| Short videos | Add `webm` as an optional alternative source and set `orientation` to `portrait` or `landscape`. Use `featuredVideos` for the highlights section. The reels viewer can use the same clips. |
| Photo gallery | Use `featuredPhotos` for a featured filter. A photo’s optional `fullSrc` loads in the lightbox only. Use `src` for standard-size images. |
| Slideshow | Set `slideshow.slides` to entries with `photo` and `title`. The default uses the cover and enabled ceremony covers. Set `duration` and `transition` in seconds, a shared `song`, and the `captions` and `repeat` options. |
| Closing | Set `closingPhoto`, `closingMessage`, and `closingQuote`. Available experiences supply the closing links. |
| Feature flags | Override any key from `defaultFeatures` in `src/config/experience.ts` in the wedding’s `features` object. Use `animationLevel` of `minimal`, `standard`, or `cinematic`. Disable decorative effects globally with `features.decorativeAnimations: false` or omit an individual chapter’s decoration. |

The browser supports fullscreen controls where its Fullscreen API is available. Native video controls handle playback and system-level media features.

## Phase 3

Select a preset as described in [THEME_GUIDE.md](THEME_GUIDE.md). Set `hero.desktop`, `hero.mobile`, `hero.desktopPosition`, and `hero.mobilePosition` to art-direct the homepage independently of the invitation. Set `Photo.position` for other crop anchors. Set a ceremony's `composition` to `duet`, `triptych`, `cascade`, `polaroids`, `ribbon`, `portraits`, or `comparison`. Diary entries accept `photos` and the additional `portrait` and `double` styles. Set `slideshow.progress: false` to hide its indicator or set an individual video’s `mutedPreview: true` for an opt-in silent preview while visible.

Configure `seo` for title, description, social copy, the social photograph, favicon, and indexing. Set the permanent address through `WEDDING_PUBLIC_URL` or `seo.url`. Sharing and QR use that address; the QR is deferred until it is configured. Follow [CUSTOMER_SETUP.md](CUSTOMER_SETUP.md) for a separate customer project.

Use `sectionOrder` to reorder the story sections after the hero. Accepted IDs are `welcome`, `couple`, `timeline`, `ceremonies`, `family`, `notebook`, `book`, `gallery`, `films`, `slideshow`, and `closing`. Listed sections arrive first in the requested order; unlisted sections keep their relative order. Ceremony `order` controls the chapters within the ceremony section.
