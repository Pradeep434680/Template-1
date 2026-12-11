# Demo media provenance

The fictional wedding ships with 65 WebP images, three MP3 instrumentals and three eight-second MP4 photo films. The people depicted are synthetic. The workspace could not download the stock images referenced during research, so this demo ships with generated photography-style illustrations.

| Local assets | Source and rights record |
| --- | --- |
| `public/media/couple/cover.webp` | Created with the built-in OpenAI image generation tool for this demo. The scene depicts a fictional Indian couple under a floral sandstone arch in Udaipur. |
| Other `public/media/**/*.webp` files | Created with the built-in OpenAI image generation tool as wedding contact sheets, then cropped and encoded locally. The subjects include the fictional couple, ritual details, venues, friends and family. |
| `public/media/music/lake-at-dusk.mp3`, `marigold-morning.mp3`, `homeward.mp3` | Original synthesized compositions produced for the demo using locally generated oscillator tones. They contain no third-party samples or music recordings and require no third-party attribution. |
| `public/media/videos/marigold.mp4`, `dance.mp4`, `arrival.mp4` | Eight-second demo photo films assembled with FFmpeg from the bundled illustrations and synthesized music above. |
| `public/fonts/display.woff2`, `display-italic.woff2` | Noto Serif Display Light and Italic, subset from the locally installed Noto package. SIL Open Font License 1.1. The [license and notices](public/fonts/NOTO-LICENSE.txt) ship with the fonts. |

For a customer wedding, replace the demo WebPs under each ceremony, `couple/` and `family/`, then update their captions and alternative text. Replace the three photo films under `videos/` with the customer's cleared footage. The original instrumentals may serve as the demo score or be replaced with cleared customer tracks.

## Image generation prompts

The built-in image generator received five prompts for photorealistic wedding editorial treatments. The cover used a landscape composition with a fictional bride in crimson and groom in ivory under a carved Udaipur palace arch, with marigolds, roses and warm dusk light. Four borderless four-by-four sheets used these scene lists:

1. Individual portraits, couple under palace arches, ring detail, lakeside proposal, ring exchange, henna, bride with friends, marigolds, Haldi candids, Sangeet performances, Baraat procession and bridal floral-canopy entrance.
2. Garland exchange, garland detail, mandap, sacred fire, seven steps, tied garments, family blessing, clasped hands, farewell, vintage car, reception portraits and venue, relatives, friends and children.
3. Champagne engagement terrace and details, emerald Mehndi scenes, marigold-yellow Haldi scenes and purple-lit Sangeet performances.
4. Baraat drummers and dancers, rose petals and wedding rituals, family farewell, candlelit reception and multigenerational family candids.

All prompts requested fictional subjects and imagery without typography.

## Phase 3

The 400, 800 and 1200 pixel cover WebPs and 400 and 760 pixel mobile hero crops are derivatives of the Phase 1 cover. The favicon is a small project-authored line mark. QR codes are generated from the configured wedding address using the QR library. Phase 3 downloaded and generated no new wedding photography, music or films.
