# Arcadia – games portal

Static, framework-free portal for Atif Mehmood's browser games. Live: https://rajpootatif160-spec.github.io/games-hub/

- `games.js` – catalogue (name, tagline, genres, modes, url, controls)
- `img/<id>-<n>.webp` – 1280x720 screenshots, `-sm.webp` 640x360 thumbs, `<id>-og.jpg` share image
- Play buttons open the game at its own live URL, full screen in the same tab (no iframe)
- `details.html?g=<id>` – about / how to play, with a Play button that still goes to the game
- `play.html?g=<id>` – redirects to the game
- `g/<id>/` – share links with per-game OG tags, then JS redirect to the game (`node tools/build-share.js`)
- `tools/og.html` – template used to render `og.png`
