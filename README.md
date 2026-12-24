# Mom's Birthday Storybook Website

A warm, pastel, whimsical birthday storybook website built with plain HTML, CSS, and JavaScript — no build step required.

## Quick Start

1. Open [config.js](config.js) to edit the **birthday date, time, time zone**, Mom's name, captions, intro, typed birthday card message, cake finale message, and music playlist.
2. Drop your personal files into the `assets/` folders listed below.
3. Open `index.html` in a browser (or host the folder on Netlify, GitHub Pages, or Vercel).

> **Tip:** Preview either screen at any time without changing the date by adding a query parameter:
> - `index.html?preview=countdown` — preview the countdown landing page
> - `index.html?preview=celebration` — preview the full birthday celebration

## Where to Put Your Assets

| Asset | Folder & Default Filename | Where to Change in `config.js` |
| --- | --- | --- |
| **Photo 1** | `assets/photos/photo-1.jpeg` | `photos[0].src` |
| **Photo 2** | `assets/photos/photo-2.jpeg` | `photos[1].src` |
| **Photo 3** | `assets/photos/photo-3.jpeg` | `photos[2].src` |
| **Birthday Video** (Gift) | `assets/video/birthday-video.mp4` | `choices.gift.videoSrc` |
| **Flower Sticker** (Flowers) | `assets/images/flower-sticker.png` | `choices.flowers.stickerSrc` |
| **Music Track 1** | `assets/music/track-1.mpeg` | `music.playlist[0].src` |
| **Music Track 2** | `assets/music/track-2.mpeg` | `music.playlist[1].src` |
| **Music Track 3** | `assets/music/track-3.mpeg` | `music.playlist[2].src` |

You can add as many music tracks as you want in `music.playlist`, or remove entries you don't need. Missing assets gracefully show charming storybook fallback illustrations so the page works smoothly while you're still collecting files.

## Editing the Birthday Date, Time & Time Zone

In `config.js`, update:

```js
birthday: {
  date: "2026-12-24",     // YYYY-MM-DD
  time: "00:00",          // HH:MM (24-hour clock)
  timeZone: "Asia/Kolkata", // Any IANA time zone (e.g. "America/New_York", "Europe/London")
}
```

- Before that exact moment, visitors see the **countdown landing page** with a live timer updating every second.
- The moment it hits zero, it smoothly transitions with confetti into the **birthday celebration page**.
- If opened after the birthday has already started, visitors go directly to the celebration page.

## Editing the Messages

Everything you'll want to personalize is clearly labeled inside `config.js`:

- `celebration.intro` — short affectionate intro under **“Happy Birthday, Mom!”**
- `photos[i].caption` — handwritten caption under each Polaroid photo
- `choices.message.paragraphs` — typed letter displayed on the cute stationery sheet
- `choices.flowers.caption` — note beneath the flower sticker
- `cake.revealMessage` — heartfelt message revealed when Mom taps the cake to cut it

## Recommended Serving (Optional)

Most browsers allow opening `index.html` directly, though serving over localhost avoids any local media restrictions during testing:

```bash
python -m http.server 8000
```

Then visit `http://localhost:8000` (or `http://localhost:8000/?preview=celebration`).
