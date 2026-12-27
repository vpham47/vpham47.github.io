# vpham47.github.io

Plain HTML/CSS/JS. There is no build step and no Jekyll (`.nojekyll` turns Jekyll off).

## Quick edits
| What | Where |
|---|---|
| Sidebar text, links, navigation, "Updated" date | The `SITE` block at the top of `assets/js/site.js` |
| Bio, news, publications, experience | `index.html` |
| Research story | `story.html` |
| Paper pages | `publications/*.html` |
| Paper PDFs | `files/` (pages link to `https://vpham47.github.io/files/...`) |
| Hero figure links | `PAPERS` and `MAP` in `assets/js/loupe.js` |
| Photo and CV | `assets/img/profile.jpg`, `assets/cv.pdf` |
| Bright or dark by default | `DEFAULT` at the top of `assets/js/theme.js` (`light`, `dark`, or `system`) |
| Colors | `:root` at the top of `assets/css/style.css`; dark colors are under "Dark mode" in the same file |
