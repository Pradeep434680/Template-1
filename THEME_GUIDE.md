# Theme guide

| Theme | Configuration export | Styling |
| --- | --- | --- |
| Royal Rajasthan | `royalRajasthan` | Oxblood, ivory, restrained antique gold, double rules, pressed paper and a folding invitation |
| Eternal Romance | `eternalRomance` | Dusty rose with champagne, curved edges, floral dotted chapter rules and a gentle fade |
| Vintage Memory Notebook | `vintageNotebook` | Warm beige, olive ink, stitched chapter rules, squared print mounts and reduced decorative motion |

Set `theme` in `src/config/wedding.ts`. Extend a theme with a spread and overrides for colors, typography, paper, border, photograph treatment, shadow, motion and opening style. Explicit wedding-level `openingStyle` and `animationLevel` take priority. Ceremony colors and compositions remain in the wedding record, so the ceremonies can keep their own identity within each theme.

Preview locally with `WEDDING_THEME_PREVIEW=romance npm run dev` or use `royal` or `vintage`. This setting is read only in development. Choose the actual theme in the configuration before building.
