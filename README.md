# humble_website

## InLens prototype location

The InLens AR skills-visualization prototype lives in the [`InLens/`](InLens/) directory of this repository. You can open [`InLens/index.html`](InLens/index.html) locally or via a static host to view the demo. Supporting assets for the mock experience are contained alongside it in [`InLens/app.js`](InLens/app.js), [`InLens/style.css`](InLens/style.css), and [`InLens/README.md`](InLens/README.md).

### Live links
- Primary (custom domain): https://humbleapp.io/InLens/
- Safari/GitHub Pages mirror: https://mindmatch.github.io/humble_website/InLens/
- If you see stale assets, append `?v=1` to force a refresh (e.g., https://humbleapp.io/InLens/?v=1).

### Direct sources
- Raw demo HTML: https://raw.githubusercontent.com/mindmatch/humble_website/main/InLens/index.html
- Repository: https://github.com/mindmatch/humble_website

## Caretote repository seed

The full InLens codebase has been duplicated into [`Caretote/InLens`](Caretote/InLens/) so you can initialize a standalone repo under the `Caretote/` directory (e.g., `cd Caretote && git init && git add . && git commit -m "Initial import"`). This keeps the shipping demo code together for rapid push to your preferred remote.

### Hardware guidance for pilots
- **Open/hackable build**: Project North Star remains the recommended open hardware baseline.
- **Mass-consumer option**: For immediate, comfortable field tests, use a consumer AR glasses stack such as **Xreal Air 2 Pro + Beam Pro** or **Rokid Max 2 + Rokid Station**. These are not open hardware but are widely available and support tethered rendering of the InLens overlays.
