# Refonte visuelle du site CodeSheets

Date : 2026-12-15. Approuvé dans la conversation.

## Intention

Donner au site une allure plus affirmée et plus « marque », sans toucher au logo ni au kit de marque, qui sont tout neufs. On garde les couleurs de la charte (vert `#3D5230`, kaki `#C9B98F`, noir `#15180F`, blanc cassé `#F6F4EE`) et on change leur dosage et la mise en page. Le contenu (textes, sections, ids) ne change pas, sauf les quelques ajouts notés ici.

## Objectifs

- Le vert devient la couleur dominante de la page, pas seulement celle des boutons.
- Le kaki sert d'accent : chiffres clés, étiquettes, soulignés, motif du symbole.
- Les services se lisent comme des cartes avec une icône, plus aérées.
- Les titres sont plus grands et plus affirmés.
- Des animations discrètes à l'apparition des sections au défilement.

## Hors périmètre

- Le logo, le kit de marque (`brand/`), les favicons et l'avatar.
- Les textes, la structure des sections et leurs ids, le SEO, les photos provisoires.
- Un nouveau système de grille, d'espacements, de typographie, de boutons ou de cartes.

## À éviter (ce qui ferait échouer la refonte même si elle « marche »)

- Le français et l'anglais qui divergent.
- Un contraste de texte sous 4,5:1 (3:1 pour les grands titres).
- Le hero qui ne tient plus sur un écran, ou de nouveaux avertissements de la vérification de mise en page.
- Une animation qui gêne la lecture ou qui ignore `prefers-reduced-motion`.
- Une ressource chargée depuis un autre domaine.

## Contraintes

- `index.html` et `en/index.html` reçoivent les mêmes changements (chemins `../` sur la page EN).
- `credits.html` charge aussi `assets/site.css` : elle doit rester correcte.
- On passe par ce que le système offre déjà : les variables `--p-*`, les fonds `ground-brand` (vert) et `ground-surface`, `assets/site.css` et les blocs `<style>` des pages.
- Le menu Services et le panneau « peek » (`data-peek`, `data-peek-to`, le script en bas de page) continuent de marcher.

## Approches considérées

1. **Changer les couleurs de la charte** : écarté, le site ne correspondrait plus au logo.
2. **Réécrire le système de design** : écarté, c'est beaucoup de travail et de risques pour un gain visible faible.
3. **Garder le système et la charte, changer le dosage et la mise en page (retenu)** : on passe par les variables, les fonds existants et `site.css`. C'est la proposition approuvée.

## Ce qui a été décidé

**Rythme des sections** (de haut en bas) : hero vert, Services clair, Sécurité sur fond clair légèrement teinté (`ground-surface`), Expertise verte (au lieu du noir), Méthode claire, Contact clair, pied de page vert. Le noir n'est plus utilisé comme fond.

**Hero** : fond vert (`ground-brand`) en plein écran, titre en blanc cassé, texte d'introduction en kaki éclairci `#D6CBAC`, bouton principal blanc cassé sur vert. La photo reste à droite. Derrière, le symbole aux 8 bandes est dessiné en grand, en kaki très discret, comme motif décoratif (même construction en CSS que le bord du pied de page). Sous les boutons, une ligne de 3 chiffres clés en kaki, par exemple « 10 ans » (expérience du partenaire), « 13 services », « Kagbélen » (équipe sur place). Textes à traduire en anglais.

**Services et Sécurité** : chaque ligne de la liste devient une carte avec une icône à gauche, le nom et la phrase courte. La carte sélectionnée a un bord et une teinte verts. Le panneau « Pour votre entreprise » reste à droite, fond kaki clair avec le liseré vert.

**Icônes** : 13 icônes au trait, une par service, dessinées pour le projet en SVG dans `assets/icons/` et ajoutées à `icons-credits.json` (création CodeSheets). Les logos de marques déjà présents (Linux, Windows, Odoo, Sage, Microsoft, Teams) restent à droite des cartes concernées.

**Expertise** : fond vert, « 10 ans » et les numéros des piliers en kaki, les cartes de certifications un ton plus clair que le vert.

**Typographie** : titres en graisse 600 (au lieu de 400) et un peu plus grands, toujours en Schibsted Grotesk. Vérifier qu'un fichier de police couvre bien cette graisse (`assets/fonts/`).

**Contrastes** : vérifier et noter en tête de `assets/site.css` chaque nouvelle paire texte / fond.

## Laissé à l'appréciation du constructeur

- La couleur de la barre de navigation au-dessus du hero vert (rester claire, ou passer en vert tant que le hero est visible).
- Le dessin exact des icônes et du motif du symbole.
- Le choix des animations parmi ce que propose déjà `assets/motion/`.
- La valeur de `theme-color`.

## Vérification

- Avant et après, sur `/` et `/en/` : `node assets/layout/check.mjs --url index.html --profile .taste-skill/chrome-layout-check --shots shots`, en comparant les avertissements.
- Captures à 390 px, 1024 px et 1440 px de large, page FR et page EN.
- Le menu Services, le panneau « peek », la barre mobile et `credits.html` marchent toujours.
