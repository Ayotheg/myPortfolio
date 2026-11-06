# Ayotheg — Portfolio

Minimal black-and-white portfolio. React + Vite + Tailwind v4.

```bash
npm install
npm run dev
```

## Editing content

**Everything lives in [`src/data/content.js`](src/data/content.js).** You never need to touch components to update the site.

| To change…            | Edit in `content.js`               |
| --------------------- | ---------------------------------- |
| Name, intro, location | `site`                             |
| Social links          | `socials`                          |
| Projects              | `projects` (copy a block, edit it) |
| Stack marquee         | `stack` (icon = Simple Icons slug) |
| Education timeline    | `education`                        |
| Creative previews     | `creative.items`                   |

- Any field left empty (`""`) is hidden automatically.
- `featured: true` puts a project at the top.
- Project screenshots → `public/projects/`, creative images/clips → `public/creative/`.

## Fonts

Satoshi is loaded from Fontshare in `index.html`. To swap, load the new font there and change `--font-sans` in `src/index.css`.
