# Sri Srinivasa Kalyanam: Wedding Invitation Website

A static, responsive wedding invitation built with HTML5, CSS3, vanilla JavaScript, GSAP and ScrollTrigger. No build step is needed.

## Project structure

```
srinivasa-kalyanam/
  index.html
  css/
    style.css         design system, sections, base layout
    animations.css    keyframes and reduced-motion overrides
    responsive.css    mobile, tablet and desktop layouts
  js/
    main.js           config, opening sequence, sound, navigation
    animations.js     GSAP entrance, hanging ornaments, scroll reveals
    parallax.js       3D mouse parallax (desktop) and tilt (mobile)
    countdown.js      live countdown to 28 Jan 2027, 10:30 AM IST
    interactions.js   petals, diyas, bell, calendar, WhatsApp, back-to-top
  assets/
    images/layers/    transparent PNG layers of your artwork
    images/gallery/   gallery photos
    audio/            temple bell and optional ambient loop
    README.md         asset naming guide
```

## Run locally

Open `index.html` in a browser, or serve the folder:

```bash
cd srinivasa-kalyanam
python3 -m http.server 8000
```

Then visit http://localhost:8000.

## Before you publish

1. **Set the deployed URL.** In `js/main.js`, change `siteUrl` in `K.config` to your Vercel address. The WhatsApp message and the calendar UID both use it.
2. **Add the artwork layers.** Place the transparent PNGs in `assets/images/layers/` using the names listed in `assets/README.md`. Missing layers are hidden automatically, so you can add them one at a time.
3. **Add audio (optional).** Place `temple-bell.mp3` and `ambient-loop.mp3` in `assets/audio/`.
4. **Add gallery photos (optional).** Place images in `assets/images/gallery/`. Empty slots show "Photo coming soon".
5. **Optimize images.** Export the layers and photos as WebP or AVIF at reasonable sizes, for example 1600px on the long side for layers.

## Deploy on Vercel

Option A: Vercel dashboard (no code needed)
1. Push this folder to a GitHub repository.
2. Sign in at vercel.com and choose **Add New > Project**.
3. Import the repository. Framework preset: **Other**. Build command and output directory: leave empty.
4. Click **Deploy**. Vercel gives you a URL such as `https://your-site.vercel.app`.
5. Put that URL into `siteUrl` in `js/main.js`, then commit and push. Vercel redeploys automatically.

Option B: Vercel CLI
```bash
npm i -g vercel
cd srinivasa-kalyanam
vercel         # first deploy, answer the prompts
vercel --prod  # production deploy
```

## Notes

- **Audio** never autoplays. It starts only after the visitor clicks Open Invitation or the sound toggle.
- **Reduced motion:** visitors with "reduce motion" enabled see a static page, and petals and parallax are turned off.
- **Pausing:** animations pause when the tab is hidden to save battery.
- **Mobile tilt:** on iPhone, the browser requires a permission prompt for device tilt, so tilt is skipped there. The page remains fully usable.
- **Maps:** both venue buttons open Google Maps search links.
- **No RSVP form** is included, as the brief asks.

## Accessibility

Semantic sections and headings, labelled buttons and regions, keyboard-operable controls, visible focus styles, a skip link, and a dialog-style opening screen with focus management.
