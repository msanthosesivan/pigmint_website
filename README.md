# pigmint website

The public site: Next.js (App Router) + TypeScript. The dashboard is a separate project, `pigmint-admin`.

## Run it

```bash
npm install
cp .env.example .env.local
npm run dev        # http://localhost:3000
```

For production: `npm run build` then `npm start`.

## Pages

`/` Home, `/work` Work, `/what-we-make` What we make, `/services` Services, `/about` About, `/contact` Contact.

## Content

The site reads its content on every request from the `data` folder:

- `data/content.json`: everything edited in the dashboard (created on first save; defaults are in `lib/content.ts`)
- `data/messages.json`: contact messages
- `data/uploads/`: uploaded images and video, served at `/media/<file>`

The `pigmint-admin` project edits this same folder. Keep the two project folders side by side, or point both at one folder with `DATA_DIR`.

## Contact and WhatsApp

When a visitor sends a message on `/contact`, the site saves a copy to `data/messages.json` and opens WhatsApp with the message already typed, addressed to the number set in the dashboard. The visitor presses send in WhatsApp.

## SEO

Every page is rendered on the server with its own title, description and canonical URL. `app/layout.tsx` holds the shared metadata and structured data; `/sitemap.xml` and `/robots.txt` are generated. Set `NEXT_PUBLIC_SITE_URL` to the live domain.

## Hosting note

There is no database yet: content is stored as files. Host the website and the admin on the same server with a disk that persists, so both can reach the same `data` folder.

## Code map

- `app/` routes, the contact API, media files, sitemap, robots
- `lib/templates.ts` the HTML for each page, filled from the content
- `lib/content.ts` content types, defaults and file storage
- `lib/make.ts` types and defaults for the What we make page (same file in `pigmint-admin`)
- `lib/art.ts` placeholder drawings for projects without an image
- `components/motion/` GSAP, Lenis and Three.js animation
