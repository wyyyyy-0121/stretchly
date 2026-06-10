# ZZZ Wallpaper Candidates

This folder is for preview assets before moving a chosen image into the app theme.

## Downloaded

- `wallpaper-collection-001-05-gentle-house.webp`
  - Size: 2560x1440
  - Source page: `https://zenless-zone-zero.fandom.com/wiki/Wallpaper_Collection`
  - Direct URL used: `https://static.wikia.nocookie.net/zenless-zone-zero/images/a/a4/Wallpaper_Collection_001_-_05.png/revision/latest?cb=20230130022306`
  - Note: selected as the current app background at `app/images/themes/zzz/gentle-house.webp`.

- `april-2024-calendar-desktop.webp`
  - Size: 2560x1440
  - Source page: `https://zenless-zone-zero.fandom.com/wiki/File:April_2024_Calendar_Wallpaper_(Desktop).png`
  - Direct URL used: `https://static.wikia.nocookie.net/zenless-zone-zero/images/b/bc/April_2024_Calendar_Wallpaper_%28Desktop%29.png/revision/latest?cb=20240824142710`
  - Note: good horizontal candidate, but includes calendar styling.

- `wallpaper-collection-001-04-nekomata-mobile.webp`
  - Size: 1290x2796
  - Source page: `https://zenless-zone-zero.fandom.com/wiki/Wallpaper_Collection`
  - Direct URL used: `https://static.wikia.nocookie.net/zenless-zone-zero/images/e/e4/Wallpaper_Collection_001_-_04.png/revision/latest?cb=20230130022259`
  - Note: vertical mobile candidate; not ideal for the current desktop break panel.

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
