# Muhammed Shadil MP: portfolio

Next.js (App Router), TypeScript, Tailwind CSS 4, Motion, React Bits SpotlightCard.

## Run it

Needs Node 20.9 or newer.

```bash
npm install
npm run dev      # http://localhost:3000, placeholders are highlighted
npm run build && npm start
```

## Deploy

Import the folder into Vercel (or push it to GitHub and import the repo). No environment
variables are required. With a custom domain, set `NEXT_PUBLIC_SITE_URL=https://your-domain`
so link previews use it.

## Edit content

Everything on the site comes from `data/portfolio.ts`.

**Fill in the placeholders.** Strings starting `[Add` show in development and are hidden in
production.

| Project | Still needed |
| --- | --- |
| Kalastra Leaderboard | development process, your contribution, outcome and learnings |
| Spec2IS | your role, development process, your contribution, learnings |
| Cursor Anxiety Simulator | your contribution, outcome and learnings |

**Add real screenshots.** Kalastra, Spec2IS and CashFlow use drawn illustrations. To replace one,
put the image in `public/images/projects/<slug>/` (4:3 works best) and add to that project:

```ts
thumbnail: { src: "/images/projects/spec2is/cover.png", width: 1600, height: 1200, alt: "Spec2IS search results" },
```

The preview and its caption switch automatically. Extra screens go in `gallery`.

**Add a photo** (optional): `profile.photo` in the same file.

## Where things are

- `app/`: one folder per route
- `components/`: header, footer, project card and artwork, small interactive pieces
- `components/spotlight-card.tsx`: from React Bits, licence in `components/REACT-BITS-LICENSE.md`
- `data/portfolio.ts`: typed content, ready to swap for an API or database later
