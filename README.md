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

### Connecting your domain (later)

1. In the Vercel project: **Settings → Domains → Add**, enter your domain, and
   follow the DNS instructions it shows (an `A` record for the apex domain,
   a `CNAME` for `www`).
2. In `index.html`, uncomment the `canonical` and `og:url` tags, set them to
   your domain, and change `og:image` / `twitter:image` to absolute URLs
   (e.g. `https://yourdomain.com/og.png`).
3. Add a 1200×630 `public/og.png` for link previews.

## Changing the font

Change `--font-sans` in `src/index.css` and the Google Fonts `<link>` in
`index.html` (e.g. to Satoshi via Fontshare).
