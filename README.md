# Aarav & Ananya — A Journey to Forever

A reusable Indian wedding memory book with a royal opening, an editorial couple story, a timeline, nine configured ceremony chapters, a family scrapbook, a photograph album and wedding films. Aarav Sharma and Ananya Singh are fictional.

The site uses Next.js App Router, React, TypeScript, Tailwind CSS, Motion for React, Lucide icons, and native HTML audio and video. Next.js prerenders the home route during the build. Configuration, photographs, typography and playback assets ship with the project.

## Run locally

Use Node.js 22 LTS and npm.

```sh
npm ci
npm run dev
```

Open `http://localhost:3000`.

## Check and build

```sh
npm run lint
npm run typecheck
npm run build
npm start
```

To deploy on Vercel, import this directory as a Next.js project and use its default build settings. The site needs no environment variables or service accounts. The demo has no access controls, so visitors with the deployed URL can view the book and its assets.

## Project structure

```text
src/app/           Route, metadata and shared design styles
src/components/    Opening, navigation, animations, photographs and media controls
src/config/        Wedding content, ceremony order and theme
src/types/         TypeScript configuration interfaces
public/media/      Local WebP photographs, MP3 tracks and MP4 films
public/fonts/      Local display fonts and license notice
```

See [CUSTOMIZATION.md](CUSTOMIZATION.md) for the customer workflow and [MEDIA_LICENSES.md](MEDIA_LICENSES.md) for asset provenance.

## Phase 2 experiences

The invitation remembers entry for the browser tab. The ceremony index and timeline link to the configured chapters. The photo album includes layout switching and a zoomable lightbox. The digital book and slideshow load on demand. Playback uses a single background audio element, with opt-in playback and optional ceremony changes.

See [CUSTOMIZATION.md](CUSTOMIZATION.md) for configuration, [MEDIA_REQUIREMENTS.md](MEDIA_REQUIREMENTS.md) for replacement media, and [PHASE_2_REPORT.md](PHASE_2_REPORT.md) for verification.

## Phase 3

Choose Royal Rajasthan, Eternal Romance, or Vintage Memory Notebook. Phase 3 adds mobile hero art direction, sharing and print-ready QR codes, reusable media tools, and a customer project generator.

- [Themes](THEME_GUIDE.md) and [customization](CUSTOMIZATION.md)
- [Media optimization](MEDIA_OPTIMIZATION.md), [requirements](MEDIA_REQUIREMENTS.md) and [licenses](MEDIA_LICENSES.md)
- [Customer setup](CUSTOMER_SETUP.md) and [Vercel deployment](DEPLOYMENT.md)
- [Testing report](TESTING_REPORT.md) and [Phase 3 report](PHASE_3_REPORT.md)
