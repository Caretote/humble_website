# Caretote InLens Repository Seed

This folder is a ready-to-push copy of the InLens AR skills visualization demo. It is intended to be initialized as its own repository inside the `Caretote/` directory and pushed to your chosen remote.

## How to initialize and push
1. `cd Caretote`
2. `git init`
3. `git add .`
4. `git commit -m "Initial import of InLens"`
5. `git remote add origin <your-remote-url>`
6. `git push -u origin main`

The demo entry point is [`InLens/index.html`](InLens/index.html) with supporting assets in [`InLens/app.js`](InLens/app.js) and [`InLens/style.css`](InLens/style.css). The embedded README inside `InLens/` covers how to run the static demo and the architectural overview.

## Hardware choices
- **Open/hackable baseline**: Project North Star (open hardware reference; best for full-stack customization).
- **Mass-consumer option**: Xreal Air 2 Pro + Beam Pro **or** Rokid Max 2 + Rokid Station. These closed but comfortable glasses are available at consumer scale and work well for tethered rendering of the InLens overlays during pilots.

## Demo links
If you need to validate behavior before pushing, you can refer to the existing mirrors:
- Primary: https://humbleapp.io/InLens/
- Safari/GitHub Pages mirror: https://mindmatch.github.io/humble_website/InLens/
- Raw HTML: https://raw.githubusercontent.com/mindmatch/humble_website/main/InLens/index.html

