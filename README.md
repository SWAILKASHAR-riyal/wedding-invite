# Wedding Invitation Website (Next.js)

An animated wedding invitation: green tap-to-open doors, pearl curtains, garden hero,
scratch-to-reveal heart with confetti, countdown, timeline, map, RSVP via WhatsApp.

## 1. Run it on your laptop

1. Install **Node.js LTS** from https://nodejs.org and **VS Code**.
2. Unzip this folder, then in VS Code: **File > Open Folder** and pick `wedding-invite`.
3. Open the terminal in VS Code (**Terminal > New Terminal**) and run:

```bash
npm install
npm run dev
```

4. Open http://localhost:3000. Press F12, then the phone icon, to preview as a phone.

To test on your real phone (same Wi-Fi): `npm run dev -- -H 0.0.0.0`, then open
`http://YOUR-LAPTOP-IP:3000` on the phone.

## 2. Put in your brother's wedding details

Open **`src/data/weddingData.js`** and change names, parents, date, venue, events, RSVP
WhatsApp number (country code + number, no +). That is the only file you need to edit.

## 3. Where everything lives

```
src/data/weddingData.js     <- all the text/dates (edit this)
src/app/globals.css         <- all colors, sizes, animations
src/app/layout.js           <- fonts + page title
src/components/
  Invitation.jsx            <- controls open sequence + page order
  Cover.jsx, Badge.jsx, LeafTexture.jsx   <- green doors + TAP TO OPEN
  Drapes.jsx                <- pearl curtains
  Hero.jsx, GardenScene.jsx <- names + fountain garden
  Welcome.jsx, ScratchReveal.jsx, Gallery.jsx, Countdown.jsx
  InfoSections.jsx          <- timeline, venue, dress code, events, transport, hotel, gifts
  Rsvp.jsx
public/images/  public/audio/   <- your photos and music
```

## 4. Photos and music (optional)

The site works with built-in illustrations. To use real pictures, put files in `public/`
and set paths in `weddingData.js` under `images` (see `public/images/README.md` for
AI image prompts that match the original style).

Music: save an mp3 as `public/audio/music.mp3`. It starts when guests tap to open.
If the file is missing the sound button hides itself.

## 5. Put it online

1. Create a GitHub repo and push the project (`git init`, `git add .`, `git commit`, `git push`).
2. Go to https://vercel.com (made by the Next.js team), **Add New > Project**, import the repo, **Deploy**.
   Netlify also works: **Add new site > Import from Git**.
3. Share the link on WhatsApp.
