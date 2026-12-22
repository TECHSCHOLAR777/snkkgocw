# SNKK Group website

Astro, Tailwind CSS and TypeScript. Static pages, no server.

    npm install
    npm run dev      # http://localhost:4321
    npm run check    # type check
    npm run build    # output in dist/

## Where to change things

- Phone, address, email, hours, licence and RERA numbers: `src/lib/site.ts`
- Awards: `src/content/awards.yaml` (photos in `src/assets/awards`)
- People and career history: `src/content/people`
- Vehicle, health and life insurance pages: `src/content/insurance`
- Colours and text sizes: `src/styles/global.css`

Search for `SAMPLE` to find the stock photos and placeholders to replace before launch.

## Branches

`main` holds the live Coming soon page, which GitHub Pages serves at snkkgroup.in.
`website` holds this site. Do not merge it into `main` until hosting is switched:
GitHub Pages is set to serve the raw branch and cannot build Astro.
