# ZZZ Wallpaper Candidates

This folder is for preview assets before moving a chosen image into the app theme.

## Downloaded

- `zenless-official-site-preview.png`
  - Source: `https://zenless.hoyoverse.com/en-us/main`
  - Direct URL: `https://fastcdn.hoyoverse.com/static-resource-v2/2024/05/17/ce1888e31d79d6d4b2f4ad9b25fbbd68_1850626400856033913.png`
  - Note: this is an official site visual, but it is a tall image, not an ideal horizontal break background.

## More Official Sources To Check

- Official site: `https://zenless.hoyoverse.com/en-us/`
- HoYoLAB ZZZ topic/search: `https://www.hoyolab.com/`
- Fandom index of official wallpaper collection entries: `https://zenless-zone-zero.fandom.com/wiki/Wallpaper_Collection`

## Use A Chosen Image In The App

1. Put the chosen image under `app/images/themes/zzz/`.
2. Open `app/css/break.css`.
3. Change the background image URL in `body::before`.

The current app background uses `app/images/themes/zzz/proxy-grid.svg` because it is horizontal and local.
