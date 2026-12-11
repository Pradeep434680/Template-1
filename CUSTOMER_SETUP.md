# Create another wedding

```sh
npm run wedding:create -- --name=rahul-priya
cd customers/rahul-priya
npm ci
npm run dev
```

The command creates a separate project with a sample configuration, inactive default ceremonies and empty media folders. It refuses an existing name. Only shared app code, typography and the generic app icon are copied. The workspace contains its own active `src/config/wedding.ts`, so selecting a customer means building from that project's directory.

1. Set the names, initials, date, venue and theme.
2. Supply a cover, couple portraits and approved photographs. Add source variants and focal positions where useful.
3. Enable and arrange only the ceremonies that occurred. Set their covers, descriptions, colors and optional songs or films.
4. Add diary, album and slideshow content or keep the derived book and slideshow.
5. Review privacy and sharing, then set `WEDDING_PUBLIC_URL` to the permanent address.
6. Validate assets with `npm run media:validate -- --strict`. Preview mobile and desktop, run the production build and publish only this single customer's workspace and approved assets.

The template repository ignores `customers/`. Give a finished customer site its own repository or deploy only that workspace. Empty media directories are created by the setup tool. Git will include directories when actual approved assets are added.
