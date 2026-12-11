# Media optimization

Keep the original files in a separate private archive or in ignored `originals/`. Put only approved, optimized derivatives in `public/media/`. The website and production build can use the existing derivatives without FFmpeg.

```sh
npm run media:images -- originals/cover.jpg public/media/couple
npm run media:images -- originals/portrait.jpg public/media/family avif
npm run media:videos -- originals/dance.mov public/media/videos/sangeet-dance-001.mp4 720 1800k
npm run media:audio -- originals/romantic.wav public/media/music/romantic-background-001.mp3 --normalize
npm run media:validate -- --strict
```

Sharp creates image variants up to 400, 800, 1200 and 1920 pixels wide. It honors EXIF orientation, omits source metadata from outputs, and skips enlargements. Configure a photo’s `src` with a suitable standard size, `variants` with actual widths, `thumbnail` with a small file, and `fullSrc` if the lightbox should load a larger file. HTML responsive-source selection works with static hosting. The demo cover uses 400, 800 and 1200 pixel WebPs plus the original 1536 pixel derivative.

The FFmpeg video command preserves portrait or landscape composition, bounds the frame size, uses H.264 and optional AAC, and writes a matching WebP poster. Omit the width and bitrate settings for the 720p class defaults. Use clips of roughly 5 to 30 seconds. The audio command produces 160 kbps MP3 with metadata stripped. Use `--normalize` for a -16 LUFS target. All three scripts reject overwriting outputs.

The validator resolves the selected wedding configuration, skips disabled ceremonies, checks extensions and local paths, reports reuse and large assets, and treats missing hero or invitation media as errors. Optional omissions are warnings. Use `--strict` before closing customer delivery.
