# Tout ce que j'ai fait avec Claude

A day-by-day timeline of what I built with Claude Code since November 2026, and a few projects made with Gemini or ChatGPT: https://glime32.github.io/presentation-claude/ (in French). [Version française](README.fr.md)

<p align="center"><img src="docs/accueil.png" width="100%" alt="Home page: number of conversations, projects and days, and three simulations"></p>

Touch a project to read what it does, how it works, the measured numbers and what is still missing. When a gain announced by an AI turned out to be wrong, the card says so.

<p align="center"><img src="docs/fiche.png" width="320" alt="A project card on a phone"></p>

Three of the projects run in the page: a chaotic pendulum, the game of life and a reaction-diffusion simulation.

## Run it

No build, no dependency. Open `index.html`, or:

```sh
git clone https://github.com/glime32/presentation-claude
cd presentation-claude
python3 -m http.server 8000
```

- `index.html`: the page, its style and the three simulations
- `data.js`: the project cards and the before / after measurements
- `img/`: screenshots

To reuse it for your own projects, replace the cards in `data.js`. MIT license.
