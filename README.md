# Next.js Locked Videos (Dark Theme)

A landing page with Services and a grid of **locked videos**. Each video requires its **own username & password**. Built with Next.js, Tailwind CSS, and Framer Motion animations.

## Quick Start

```bash
npm install
npm run dev
# open http://localhost:3000
```

## Per-Video Credentials (Demo)

Change them in `lib/videos.js`:

- `intro-motion` → **alpha / alpha123**
- `client-work-1` → **bravo / bravo123**
- `client-work-2` → **charlie / charlie123**

## Where to Edit

- **Videos list**: `lib/videos.js` (update `videos` array: id, title, src, thumbnail, description)
- **Credentials**: `lib/videos.js` (`videoCredentials` object; server uses it in `/api/login`)
- **UI Components**: `components/*`
- **Pages**: `pages/index.js`
- **Styles**: `styles/globals.css`, `tailwind.config.js`

## Notes

- This demo stores unlock state in `sessionStorage` (per tab). For stricter control, use JWT or a real auth/session.
- Add your **real videos** into `public/videos` and **thumbnails** into `public/images` with matching filenames.
- Dark theme with subtle gold accents and smooth animations using Framer Motion.
