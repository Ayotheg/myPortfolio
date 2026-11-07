# Ayoola Omoniyi — Portfolio

Single-page portfolio built with React 19, Vite and Tailwind CSS v4.

## Source of truth

`design/reference.html` is the approved screen, exported from the design canvas.
Open it in a browser next to the dev server to compare. (Its outer `font-family`
attribute has unescaped quotes, so opened directly it falls back to a serif; the
design itself uses DM Sans.)

## Editing content

**Everything on the page comes from [`src/data/content.js`](src/data/content.js).**
Components only read from it.

- **Add a project:** copy one object in `projects`, paste it, change the text.
  Numbers are automatic; `featured: true` moves it to the top.
- **Empty fields** (`""`) are hidden automatically (e.g. no `live` → no "Live ↗").
- **Project images** (optional): put them in `public/projects/` and set
  `image: "/projects/name.png"`. On desktop it previews on hover; on touch
  screens it shows under the row.
- **Stack logos** come from the `simple-icons` npm package; import the icon at
  the top of `content.js`. Use `icon: null` for name only.
- **Circled word:** wrap a word in `{curly braces}` in an intro paragraph.

## Scripts

```bash
npm install
npm run dev      # local dev server
npm run build    # production build into dist/
npm run preview  # serve the production build
npm run lint     # oxlint
```

## Deploy on Vercel

1. Push this repo to GitHub (already at `github.com/Ayotheg/myPortfolio`).
2. Go to [vercel.com/new](https://vercel.com/new), import the repo.
3. Vercel detects Vite automatically. Confirm:
   - Framework preset: **Vite**
   - Build command: `npm run build`
   - Output directory: `dist`
4. Click **Deploy**.

The live domain is **https://ayobuilds.vip** (canonical, Open Graph and sitemap
all point there).

## SEO

- `npm run build` runs `vite build`, then `scripts/prerender.mjs`, which writes
  the fully rendered page into `dist/index.html` so search engines and link
  previews see the content without running JavaScript.
- The prerender step also adds **Person / WebSite / ProfilePage structured
  data** (JSON-LD), built from `content.js`. Every http(s) link in
  `contact.rows` (except WhatsApp) is listed as one of your profiles
  (`sameAs`), which is how Google connects your socials to you.
- `public/og.png` is the share image (1200×630); `public/sitemap.xml` and
  `public/robots.txt` are static.

**To do outside the code:**
1. [Google Search Console](https://search.google.com/search-console): add the
   domain `ayobuilds.vip`, verify with the DNS TXT record (add it in Vercel →
   Domains), submit `https://ayobuilds.vip/sitemap.xml`, then use URL
   Inspection → Request indexing on the homepage.
2. Put `https://ayobuilds.vip` in the website field of GitHub, LinkedIn, X and
   both Instagram profiles.
3. Use "Ayoola Omoniyi" as the display name (or in the bio) on every profile.
4. If Google later shows a knowledge panel for your name, claim it.

## Changing the font

Change `--font-sans` in `src/index.css` and the Google Fonts `<link>` in
`index.html` (e.g. to Satoshi via Fontshare).
