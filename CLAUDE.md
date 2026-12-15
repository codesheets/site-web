# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Ce qu'est ce projet

Un site vitrine statique pour **CodeSheets**, une entreprise de services informatiques gérés (MSP) en Guinée. C'est du HTML/CSS/JS simple : pas d'étape de build, pas de `package.json`, pas de tests. Il est servi tel quel par GitHub Pages à l'adresse `https://codesheets.github.io/site-web/`. Tout le contenu est d'abord en français, avec une copie en anglais.

`README.md` présente le site et ses pages. Il est à jour.

## Pages

- `index.html` (FR) et `en/index.html` (EN) sont deux copies de la même page, avec la même structure et les mêmes ids de sections et d'éléments. **Toute modification de l'une doit être faite aussi dans l'autre.** La page EN accède à tous les fichiers communs par `../` (`../assets/...`, `../favicon.ico`). Gardez les chemins relatifs corrects quand vous copiez du balisage d'une page à l'autre.
- `credits.html` liste les crédits photos. Les sources des photos sont enregistrées dans `assets/img/credits.json`.
- `assets/site.css` contient ce qui est propre à CodeSheets et commun aux trois pages : les couleurs de la charte (`--cs-*`, contrastes vérifiés en tête du fichier), le pied de page vert (`.site-footer`, bordé des 8 bandes du symbole), le hero vert (motif `.cs-motif` des 8 bandes, chiffres clés `.cs-facts` affichés à partir de 1280 px), les cartes de services de `#services` et `#securite` (icônes `.svc-ic`), le fond kaki clair des encadrés `.why` et l'apparition des sections au défilement (`html.cs-reveal`, `.is-in`). Il fait aussi prendre à chaque section, sauf le hero, la hauteur de son contenu (96 px au-dessus, 48 en dessous), au lieu de l'écran par section de `system.css`, et met les 3 étapes de `#methode` côte à côte, sans animation. Il est chargé avant les blocs `<style>` des pages, qui l'emportent donc à spécificité égale.
- Les liens Facebook et TikTok du pied de page (`.site-footer__social`) sont masqués (`hidden`) tant que les vraies adresses des pages ne sont pas connues.
- Sur `credits.html`, les liens vers des sections pointent vers `index.html#…`, puisque ces sections n'existent que sur l'accueil.
- Chaque page porte son CSS propre dans des blocs `<style>` dans le `<head>`. **Aucun JS en ligne** : chaque page déclare une politique de sécurité (`<meta http-equiv="Content-Security-Policy">`, en tête du `<head>`) qui n'autorise que les scripts du site (`script-src 'self'`). Un `<script>` écrit dans une page, ou un attribut `onclick=`, serait bloqué : mettez le code dans un fichier `.js`. Les styles en ligne restent permis (`'unsafe-inline'`). Aucune ressource d'un autre domaine n'est autorisée.
- `assets/head.js` est chargé en tête de chaque page (sans `defer`) : classe d'entrée `m-enter`, et l'ancre de l'adresse qui ne ramène plus la page en arrière pendant le chargement (`data-mo` sur la balise de `credits.html` ajoute `mo-js`). `assets/home.js` (accueil FR et EN) et `assets/credits.js` sont chargés en fin de `<body>`. `home.js` referme le menu Services, ouvre le panneau « peek » d'un service (`data-peek` / `data-peek-to`), rend l'en-tête vert sur le hero (`nav--tone`), souligne la rubrique à l'écran (`aria-current="location"`) et fait apparaître les sections au défilement. Rien n'est caché sans JS, avec un mouvement réduit ou dans un navigateur piloté.
- Rythme des fonds : hero vert (`ground-brand`), Services clair, Sécurité beige (`ground-surface`), Expertise verte (`ground-inverse`, dont les variables `--p-inv-*` sont vertes), Méthode et Contact clairs, pied de page vert. Le noir ne sert plus de fond.
- Les images marquées `data-source="stand-in"` sont des photos de banque d'images provisoires. Le bloc des logos partenaires de la section expertise (`brand/partenaires/NOM.svg`) est commenté en attendant les logos ; le dossier `brand/partenaires/` n'existe pas encore.

## Le système de design `assets/` (« taste-skill », copié dans le projet)

`assets/` vient d'une bibliothèque de design copiée dans le projet. Ses démos, bancs d'essai et catalogues ont été supprimés (ils restent dans l'historique git) : il ne reste que ce que les pages chargent.

- `assets/system.css` + `assets/system.js` : le système unique de grille, d'espacements, de typographie, d'arrondis, de boutons et de cartes. Le commentaire d'en-tête dit : *ne pas ajouter une deuxième grille, échelle d'espacements, échelle typographique, échelle d'arrondis, ni un autre style de bouton ou de carte.* La palette se règle par les variables `--p-*` sur `:root` dans la page.
- `assets/ui/cards.css`, `assets/motion/motion.{css,js}`, `assets/layout/layout.{css,js}`, `assets/icons/icon.css`.
- `assets/moments/moments.js` + `lib.js` + `photo-chapters/` : des « moments » au défilement, attachés par `data-moment="..."` sur une section. Plus aucune page ne s'en sert : l'animation de `#methode` gardait la page immobile pendant trois écrans.
- `system.js` importe toujours `assets/ui/ui.js`. Il importe aussi à la demande `effects/fx.js` (si un élément a `data-fx` ou `data-glow`) et des fragments `ui/<nom>/` (si `data-ui`) : ces fichiers ont été supprimés, donc utiliser ces attributs demande de les récupérer dans l'historique git.
- Icônes : `<img data-icon="..." src="assets/icons/<nom>.svg">`, un fichier SVG par icône utilisée. Les 13 icônes de services `svc-*.svg` (trait vert `#3D5230`) sont dessinées pour le site. Les attributions sont dans `assets/icons/icons-credits.json`.
- `assets/fonts/` : la police Schibsted Grotesk hébergée sur le site (`fonts.css`, deux fichiers woff2, licence `OFL.txt`). Aucune ressource n'est chargée depuis un autre domaine.
- `assets/img/` : les photos, en WebP uniquement, en largeurs 500 / 960 / 1280 px, servies par `srcset`. Les sources et licences sont dans `assets/img/credits.json` et `credits.html`.

Des commentaires d'en-tête parlent de `node scripts/*.mjs` ou de `references/*.md`. Ces fichiers ne sont **pas** dans ce dépôt.

## Aperçu et vérifications

- Les scripts modules ont besoin de http, pas de `file://`. Servez la racine du dépôt avec n'importe quel serveur statique, par exemple `python -m http.server 8000`, puis ouvrez `/` et `/en/`.
- Vérification facultative, dans Chrome sans fenêtre via Node (code de sortie 1 en cas de problème) :
  - Mise en page : `node assets/layout/check.mjs --url index.html --profile .taste-skill/chrome-layout-check [--shots shots]` (puis `--url en/index.html`). Elle vérifie chaque taille d'écran, que le hero tient sur un écran et le nombre de lignes du h1. Elle attend une section par écran : les avertissements `screen-height`, `screen-short` et `neighbour` sont donc attendus, puisque les sections suivent leur contenu. Comparez avant et après une modification plutôt que de viser zéro. Contrôlez aussi les écrans peu hauts (1366 × 657, 1280 × 720), que l'outil ne teste pas.
  - `.taste-skill/` et `shots/` sont ignorés par git et servent aux profils Chrome et aux captures d'écran.

## Domaine / SEO

L'adresse du site est écrite dans les balises canonical, hreflang, Open Graph et JSON-LD des pages (`index.html`, `en/index.html`, `credits.html`), ainsi que dans `robots.txt` et `sitemap.xml`. `credits.html` est en `noindex` et son lien canonique pointe vers elle-même. Pour changer de domaine, lancez :

```powershell
.\set-domain.ps1 https://www.exemple.com
```

Le script remplace partout l'adresse enregistrée dans `site-url.txt` par la nouvelle. Ne modifiez pas ces adresses à la main, sinon `site-url.txt` ne correspondra plus.

## Marque

`brand/kit/GUIDE.md` est le guide du logo : quel fichier utiliser où, et les couleurs (vert `#3D5230`, kaki `#C9B98F`, noir `#15180F`). La police est Schibsted Grotesk, hébergée sur le site (`assets/fonts/`). Les favicons et le manifeste du site viennent de `brand/kit/web/`. `brand/concepts/` garde les concepts de logo non retenus.
