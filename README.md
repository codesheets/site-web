# Site web de CodeSheets

Site vitrine de CodeSheets, services informatiques gérés en Guinée. Site statique (HTML, CSS, JavaScript), sans étape de build, publié par GitHub Pages : https://codesheets.github.io/site-web/

## Pages

- `index.html` : la page d'accueil, en français.
- `en/index.html` : la même page en anglais. Toute modification de l'une se reporte dans l'autre.
- `credits.html` : les crédits des photographies.

## Dossiers

- `assets/` : le système de design (`system.css`, `system.js`), les animations, la police Schibsted Grotesk (`assets/fonts/`), les icônes et les photos en WebP (`assets/img/`).
- `brand/` : le logo et le kit de marque. Le guide d'utilisation du logo et les couleurs sont dans `brand/kit/GUIDE.md`.

## Aperçu local

Les scripts du site ne fonctionnent pas en ouvrant simplement `index.html` dans le navigateur. Il faut passer par un petit serveur local, lancé à la racine du dossier :

```
python -m http.server 8000
```

Puis ouvrir http://localhost:8000/ (et http://localhost:8000/en/).

## Mettre en ligne

Chaque `git push` sur la branche `main` met le site à jour en une ou deux minutes.

## Changer de nom de domaine

L'adresse du site est écrite dans les balises de référencement des pages, dans `robots.txt` et dans `sitemap.xml`. Pour la remplacer partout :

```powershell
.\set-domain.ps1 https://www.mondomaine.com
```

Il faut ensuite configurer le domaine dans les réglages GitHub Pages du dépôt.

## À compléter

- Les liens Facebook et TikTok du pied de page sont masqués : mettre les adresses exactes des pages, puis retirer l'attribut `hidden` (dans les trois pages).
- Les logos des partenaires de la section expertise sont en commentaire : déposer les logos dans `brand/partenaires/`, puis réactiver le bloc.
- Les photos marquées `data-source="stand-in"` sont provisoires : à remplacer par de vraies photos de l'équipe et des installations, puis mettre à jour `credits.html`.
