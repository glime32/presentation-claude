# Tout ce que j'ai fait avec Claude

Une frise, jour par jour, de ce que j'ai fait avec Claude Code depuis novembre 2026, et de quelques projets faits avec Gemini ou ChatGPT : https://glime32.github.io/presentation-claude/ [English version](README.md)

<p align="center"><img src="docs/accueil.png" width="100%" alt="Page d'accueil : nombre de conversations, de projets et de jours, et trois simulations"></p>

On touche un projet pour lire ce qu'il fait, comment il marche, les chiffres mesurés et ce qui manque encore. Quand un gain annoncé par une IA était faux, la fiche le dit.

<p align="center"><img src="docs/fiche.png" width="320" alt="Une fiche de projet sur téléphone"></p>

Trois projets tournent dans la page : un pendule chaotique, le jeu de la vie et une réaction-diffusion.

## La lancer

Rien à compiler, rien à installer. Ouvrir `index.html`, ou :

```sh
git clone https://github.com/glime32/presentation-claude
cd presentation-claude
python3 -m http.server 8000
```

- `index.html` : la page, son style et les trois simulations
- `data.js` : les fiches des projets et les mesures avant / après
- `img/` : les captures

Pour s'en servir avec ses propres projets : remplacer les fiches de `data.js`. Licence MIT.
