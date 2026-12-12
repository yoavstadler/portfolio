# Yoav Stadler - classic portfolio

A plain, fast version of the portfolio and the backup of the main (Workshop) site at https://yoavstadler.github.io.
Dark, image-led and role-first: every project shows the role before the game, and every game page uses the same template
(trailer, Game info with the team by name, My contributions, Overview, Design decision, Gallery).

Fonts: Archivo (variable width and weight) and IBM Plex Mono, both self-hosted in `assets/fonts/`.

The pages are generated from `build/data.js`, the same content file the Workshop site uses in `core/data.js`.
To update: copy the Workshop's `core/data.js` over `build/data.js`, run `node build/build.js`, commit and push.
Layout lives in `build/build.js`, `assets/style.css` and `assets/site.js`. Pictures and videos live in `assets/media/` and `assets/life/`.
