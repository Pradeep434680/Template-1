# Deployment

The Next.js App Router build prerenders the wedding route. The project uses local static assets and browser-only interactions. Keeping the existing Next.js output lets Vercel use the Next.js preset and preserves the verified `npm start` preview. Exporting static HTML is technically feasible given the pre-generated image variants, but the project's deployment and verification workflow uses the prerendered Next.js build.

## Personal demo on Vercel

1. Create a Git repository for this demo or the single customer’s project. Review tracked files before publishing.
2. Import it in Vercel with **Next.js** and the folder containing `package.json` as the root. Use Node.js 22 and the default install and build commands. The app needs no secret environment variables.
3. Choose the permanent HTTPS domain. Set `WEDDING_PUBLIC_URL` for the Production environment, then redeploy. This supplies canonical and Open Graph URLs and the QR code. Copying or sharing the open page remains available on a local preview. Supply a stable public URL before printing QR codes.
4. Run `npm run media:validate -- --strict`, `npm run lint`, `npm run typecheck`, and `npm run build` before promotion.
5. On the final URL, open the site on a phone, play a clip, open the album, scan the QR code, and check the social link preview.

Vercel lists a 100 MB CLI source-upload limit for Hobby and 1 GB for Pro. These are upload limits. Review plan allowances for data transfer, storage, and the expected guest traffic. Vercel restricts Hobby to personal non-commercial use. Use a commercially permitted plan or host for paid customer sites or commercial promotion. [Vercel limits](https://vercel.com/docs/limits) · [Hobby plan](https://vercel.com/docs/plans/hobby) · [Fair use](https://vercel.com/docs/limits/fair-use-guidelines)

## Privacy

Search indexing defaults to off. Set `seo.index: true` only when the customer wants public discoverability. A noindex site and its media are still reachable by anyone with their URLs. Remove unused photos from both the configuration and the deployed public directory. Remove EXIF metadata and keep private originals out of source control.

If an album needs access control, use hosting or a future authenticated architecture that protects the HTML and every media request, including direct asset URLs. Deploy a separate project per wedding for this template. Git works well for small sets of optimized files. Larger albums may benefit from an appropriately protected object store with clear caching and traffic limits.
