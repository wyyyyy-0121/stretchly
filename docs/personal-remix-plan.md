# Stretchly ZZZ Personal Remix

## Project

- Source: `https://github.com/hovancik/stretchly`
- Local path: `/home/ayaka/code/stretchly-zzz-break`
- Branch: `personal/zzz-theme`
- Clone type: shallow git clone from `trunk`

Shallow git clone is the better choice for this work because we need to change behavior and keep a branch. A source tarball is smaller and cleaner for reading code, but it loses normal git history, branch workflow, upstream remote, and future merge ability.

## Original Stretchly Features

- Tray resident app with a tray menu and tray tooltip.
- Mini breaks and long breaks with separate duration, interval, notification, postpone, skip, and strict mode options.
- Break windows across one or all screens, either full screen or regular windows.
- Exercise/health ideas loaded from built-in lists or custom settings.
- Notifications and sounds before or during breaks.
- Pause/resume controls, shortcuts, skip-to-next-break actions, and reset.
- Natural breaks based on system idle time.
- Do Not Disturb monitoring on supported desktops.
- App exclusion rules that pause or resume breaks when named apps are running.
- Autostart at login.
- Multi-language preferences UI.
- Update checks, welcome window, contributor preferences, and sync/web account entry points.
- Packaging targets for Windows, macOS, Linux, portable Windows, Snap/Flatpak/store variants.

## Suggested Keep

- Tray app behavior.
- Mini break and long break scheduler.
- Postpone and skip controls.
- Natural breaks.
- Do Not Disturb monitoring.
- App exclusions, especially for games that are not detected as fullscreen.
- Autostart at login if you want it to behave like a small background utility.
- Preferences UI for schedule tuning.

## Suggested Remove Or Hide Later

- Welcome window and tutorial flow.
- Update checks and update notification UI.
- Contributor preferences.
- Sync preferences and external account windows.
- Strict mode, unless you really want hard enforcement.
- Multi-platform packaging targets you do not use.
- Large sets of translations if this becomes a personal-only build.

## Current Personal Changes

- Personal mode is enabled by default and hides donation/contributor/sync entry points.
- Default first-run welcome window is disabled.
- Default update checks and new-version notification are disabled.
- App defaults to tray-visible and autostart enabled.
- Break windows default to large non-fullscreen panels.
- A fullscreen app guard delays notifications and break windows while a fullscreen app is active.
- Fullscreen guard can be toggled from the main preferences screen.
- Break UI is restyled as a ZZZ-inspired task panel using `app/images/themes/zzz/gentle-house.webp`.

## Fullscreen/Game Behavior

The current guard checks whether the foreground window occupies a display. If it does, Stretchly delays the scheduled break by `fullscreenPauseRetryInterval` and tries again later.

This intentionally does not inject into games, read game memory, or hook rendering APIs. If a game does not occupy the full display but should still suppress breaks, add it through Stretchly's app exclusion feature.

## Verification Notes

The project was verified only with non-GUI commands. Electron was not started, so no break window, preferences window, or system popup was opened during verification.

Full `npm ci`, `npm run lint`, and `npm test` need a Linux npm in this WSL environment. The current PATH resolves `npm` to `/mnt/d/Apps/node/npm`, which invokes Windows `cmd.exe` and fails on the WSL UNC path.

## Wallpaper Assets

Preview/download notes live in `photos/zzz-wallpapers/`. The app currently uses `app/images/themes/zzz/gentle-house.webp` with `app/images/themes/zzz/proxy-grid.svg` as a fallback. After choosing a different wallpaper, put it under `app/images/themes/zzz/` and change the `url(...)` in `app/css/break.css`.
