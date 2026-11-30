# Rapport d’audit

Projet : `so-events-animation-maquette` · 26/11/2026 15:10:19 · 10 min · 5 page(s) · audit RAPIDE : ne vaut pas pour une livraison ciblé sur /,/prestations,/mariages,/realisations,/contact

## Résumé

- Statut : **33 échec(s)**
- Passe : `20261126-140029-rapide-cible` · version ?v=1
- Échecs : **33**
- À regarder : **19**
- Non lancé : **5**
- Contrôles passés : vercel.json (1), .vercelignore (1), robots.txt (1), numéro de version (1), langues (1), grille wouahou (3), mesures (30), films d’ouverture (10), films de transition (10), bords de l’écran (5), intro accélérable et passable (7), menu (1), clavier (5), liens et boutons (5), liens profonds (16), liens vers la page en cours (5), changements de hauteur (4), tient dans l’écran (2), fluidité (5)

## Grille wouahou

| Point | État | Détail |
|---|---|---|
| 1. L’effet signature se manipule | ✗ absent | aucun data-grille="manipuler" sur l’accueil |
| 2. L’intro devient la page | ✓ présent | objet d’ouverture sur 5 page(s), versObjet dans l’intro |
| 3. La transition reprend le motif | ✓ présent | voile en rideau |
| 4. Quelque chose relie les sections et les pages | ✗ absent | sur aucune page |
| 5. Un titre fait l’événement sur chaque page | ✗ absent | sur aucune page |
| 6. La scène est un geste du métier | · sans objet | aucune scène épinglée marquée ni galerie générique |
| 7. L’action principale a un retour physique | ✗ absent | sur aucune page |

Le script vérifie les marques (`data-grille`, `data-iris-centre`, forme du voile, `versObjet`) ; la force et la justesse de chaque point se jugent sur les captures et les films.

## Échecs

### image de partage (5)

- **image de partage** — `contact.html` — fichier introuvable : /assets/partage/contact-fr.jpg
- **image de partage** — `index.html` — fichier introuvable : /assets/partage/accueil-fr.jpg
- **image de partage** — `mariages.html` — fichier introuvable : /assets/partage/mariages-fr.jpg
- **image de partage** — `prestations.html` — fichier introuvable : /assets/partage/prestations-fr.jpg
- **image de partage** — `realisations.html` — fichier introuvable : /assets/partage/realisations-fr.jpg

### textes qui se chevauchent (4)

- **textes qui se chevauchent** — `/` — div.conteneur.publics-grille > div.chiffres:nth-of-type(2) > p.chiffre-bloc:nth-of-type(1) > span.chiffre-pre:nth-of-type(1) « PLUS DE » — avec div.conteneur.publics-grille > div.chiffres:nth-of-type(2) > p.chiffre-bloc:nth-of-type(1) > strong.chiffre « 15 » _(1366×768 normal, 844×390 normal)_
- **textes qui se chevauchent** — `/` — div.conteneur.publics-grille > div.chiffres:nth-of-type(2) > p.chiffre-bloc:nth-of-type(1) > strong.chiffre « 15 » — avec div.conteneur.publics-grille > div.chiffres:nth-of-type(2) > p.chiffre-bloc:nth-of-type(2) > strong.chiffre « 4 » _(1366×768 normal)_
- **textes qui se chevauchent** — `/` — div.conteneur.publics-grille > div.chiffres:nth-of-type(2) > p.chiffre-bloc:nth-of-type(2) > strong.chiffre « 4 » — avec div.conteneur.publics-grille > div.chiffres:nth-of-type(2) > p.chiffre-bloc:nth-of-type(3) > strong.chiffre « 8 » _(1366×768 normal)_
- **textes qui se chevauchent** — `/` — div.nuancier-cadre > div.conteneur.nuancier-grille > div.nuancier-texte:nth-of-type(1) > p.nuancier-aide.masque-ecran-tres-bas:nth-of-type(3) « Faites défiler, ou choisissez une couleur. » — avec div.conteneur.nuancier-grille > div.nuancier-pile:nth-of-type(2) > figure.media.nuance:nth-of-type(1) > figcaption.media-legende « Bleu et cyan · Blanche de Castille, Dourdan » _(320×568 sansJs)_

### contraste insuffisant (7)

- **contraste insuffisant** — `/` — div.nuancier-cadre > div.conteneur.nuancier-grille > div.nuancier-texte:nth-of-type(1) > p.surtitre:nth-of-type(1) « MISE EN LUMIÈRE » — 4.25:1 (minimum 4.5:1) _(1366×768 normal, 390×844 normal, 390×844 sansWebgl, 844×390 normal, 390×844 sansJs, 320×568 sansJs)_
- **contraste insuffisant** — `/` — section#lieux > div.conteneur.lieux-grille > div > p.surtitre:nth-of-type(1) « PARTENAIRES » — 4.25:1 (minimum 4.5:1) _(1366×768 normal, 390×844 normal, 390×844 sansWebgl, 844×390 normal, 390×844 sansJs, 320×568 sansJs)_
- **contraste insuffisant** — `/` — div.conteneur.lieux-grille > div > p:nth-of-type(3) > a.lien-fleche « Voir les partenaires » — 4.25:1 (minimum 4.5:1) _(1366×768 normal, 390×844 normal, 390×844 sansWebgl, 844×390 normal, 390×844 sansJs, 320×568 sansJs)_
- **contraste insuffisant** — `/contact` — section#devis > div.fpe__cadre.conteneur > div.fpe__tete:nth-of-type(1) > p.surtitre:nth-of-type(1) « DEMANDE DE DEVIS » — 4.25:1 (minimum 4.5:1) _(390×844 normal, 844×390 normal, 390×844 sansJs, 320×568 sansJs, 1366×768 normal, 390×844 sansWebgl)_
- **contraste insuffisant** — `/mariages` — section#accompagnement > div.conteneur.accomp-grille > div > p.surtitre:nth-of-type(1) « ACCOMPAGNEMENT » — 4.25:1 (minimum 4.5:1) _(390×844 normal, 844×390 normal, 390×844 sansJs, 1366×768 normal, 320×568 sansJs, 390×844 sansWebgl)_
- **contraste insuffisant** — `/mariages` — div.conteneur.accomp-grille > div > p:nth-of-type(3) > a.lien-fleche « Voir nos lieux partenaires » — 4.25:1 (minimum 4.5:1) _(390×844 normal, 844×390 normal, 390×844 sansJs, 1366×768 normal, 320×568 sansJs, 390×844 sansWebgl)_
- **contraste insuffisant** — `/realisations` — section#partenaires > div.conteneur > div.tete-section > p.surtitre:nth-of-type(1) « PARTENAIRES » — 4.25:1 (minimum 4.5:1) _(390×844 normal, 1366×768 normal, 844×390 normal, 390×844 sansWebgl, 390×844 sansJs, 320×568 sansJs)_

### photo faible affichée en grand (5)

- **photo faible affichée en grand** — `/` — div.nuancier-pile:nth-of-type(2) > figure.media.nuance:nth-of-type(2) > picture > img « La salle de Blanche de Castille en rouge pour une  » — salle-rouge (3/5, faible, 43 % de l'écran) : en vignette, ou une meilleure image _(1366×768 normal)_
- **photo faible affichée en grand** — `/prestations` — div.conteneur.presta-bloc-grille > figure.media.presta-bloc-media > picture > img « Photobooth installé devant un rideau doré, tapis r » — photobooth (3/5, faible, 39 % de l'écran) : en vignette, ou une meilleure image _(390×844 normal)_
- **photo faible affichée en grand** — `/prestations` — div.conteneur.presta-bloc-grille > figure.media.presta-bloc-media > picture > img « La salle de Blanche de Castille en rouge pour une  » — salle-rouge (3/5, faible, 39 % de l'écran) : en vignette, ou une meilleure image _(390×844 normal)_
- **photo faible affichée en grand** — `/prestations` — div.conteneur.presta-bloc-grille > figure.media.presta-bloc-media > picture > img « Photobooth installé devant un rideau doré, tapis r » — photobooth (3/5, faible, 41 % de l'écran) : en vignette, ou une meilleure image _(1366×768 normal)_
- **photo faible affichée en grand** — `/prestations` — div.conteneur.presta-bloc-grille > figure.media.presta-bloc-media > picture > img « La salle de Blanche de Castille en rouge pour une  » — salle-rouge (3/5, faible, 41 % de l'écran) : en vignette, ou une meilleure image _(1366×768 normal)_

### premier écran : information clé hors de l’écran (1)

- **premier écran : information clé hors de l’écran** — `/` — section#debut > div.ouv-texte.conteneur:nth-of-type(3) > p.ouv-info.ouv-apparait:nth-of-type(4) « 06 33 35 65 45 · Basés à Dourdan (91) » _(390×844 sansJs, 320×568 sansJs)_

### contraste sur image (1)

- **contraste sur image** — `/` — section#debut > div.ouv-texte.conteneur:nth-of-type(3) > p.surtitre.ouv-sur:nth-of-type(1) « DJ · SONORISATION · MISE EN LUMIÈRE » — 2.46:1 sur les 10 % de la photo les moins favorables (minimum 4.5:1) _(390×844 normal)_

### texte coupé (4)

- **texte coupé** — `/` — div.conteneur.nuancier-grille > div.nuancier-pile:nth-of-type(2) > figure.media.nuance:nth-of-type(1) > figcaption.media-legende « Bleu et cyan · Blanche de Castille, Dourdan » — coupé par div.nuancier-cadre > div.conteneur.nuancier-grille > div.nuancier-pile:nth-of-type(2) > figure.media.nuance:nth-of-type(1) « Bleu et cyan · Blanche de Castille, Dourdan » _(320×568 sansJs)_
- **texte coupé** — `/` — div.conteneur.nuancier-grille > div.nuancier-pile:nth-of-type(2) > figure.media.nuance:nth-of-type(2) > figcaption.media-legende « Rouge · Soirée de la Saint-Valentin » — coupé par div.nuancier-cadre > div.conteneur.nuancier-grille > div.nuancier-pile:nth-of-type(2) > figure.media.nuance:nth-of-type(2) « Rouge · Soirée de la Saint-Valentin » _(320×568 sansJs)_
- **texte coupé** — `/` — div.conteneur.nuancier-grille > div.nuancier-pile:nth-of-type(2) > figure.media.nuance:nth-of-type(3) > figcaption.media-legende « Magenta et ambre · Soirée karaoké » — coupé par div.nuancier-cadre > div.conteneur.nuancier-grille > div.nuancier-pile:nth-of-type(2) > figure.media.nuance:nth-of-type(3) « Magenta et ambre · Soirée karaoké » _(320×568 sansJs)_
- **texte coupé** — `/contact` — div.fpe__progression:nth-of-type(1) > ol.fpe__reperes > li.fpe__repere.est-actif:nth-of-type(1) > span.fpe__nom:nth-of-type(2) « Votre événement » — le contenu dépasse de son cadre _(1366×768 normal)_

### accessibilité (axe) : color-contrast (4)

- **accessibilité (axe) : color-contrast** — `/` — .nuancier-texte > .surtitre ; .lieux-grille > div > .surtitre ; a[href$="realisations#partenaires"] — Elements must meet minimum color contrast ratio thresholds _(1366×768 normal, 390×844 normal)_
- **accessibilité (axe) : color-contrast** — `/contact` — .fpe__tete > .surtitre — Elements must meet minimum color contrast ratio thresholds _(390×844 normal, 1366×768 normal)_
- **accessibilité (axe) : color-contrast** — `/mariages` — .accomp-grille > div > .surtitre ; .lien-fleche — Elements must meet minimum color contrast ratio thresholds _(390×844 normal, 1366×768 normal)_
- **accessibilité (axe) : color-contrast** — `/realisations` — .tete-section > .surtitre — Elements must meet minimum color contrast ratio thresholds _(390×844 normal, 1366×768 normal)_

### zone tactile sous 44 px (1)

- **zone tactile sous 44 px** — `/contact` — div.conteneur.ouv-contact-grille > div > p.ouv-apparait.grand-numero:nth-of-type(2) > a « 06 33 35 65 45 » — 204 × 43 px _(844×390 normal)_

### image non chargée (1)

- **image non chargée** — `/realisations` — section#galerie > div.visionneuse:nth-of-type(2) > img — data:image/gif;base64,R0lGODlhAQABAAAAACw= _(390×844 normal, 1366×768 normal, 844×390 normal, 390×844 sansWebgl, 390×844 sansJs, 320×568 sansJs)_

## À regarder

### « à compléter » visible (2)

- **« à compléter » visible** — `contact.html` — 1 fois hors du pied de page : remplacer par une phrase vraie qui oriente le visiteur (« Tarifs selon la saison, donnés à la réservation ») ou retirer l'élément, et le noter dans la fiche du README (sauf sens propre : « dossier à compléter »)
- **« à compléter » visible** — `mariages.html` — 1 fois hors du pied de page : remplacer par une phrase vraie qui oriente le visiteur (« Tarifs selon la saison, donnés à la réservation ») ou retirer l'élément, et le noter dans la fiche du README (sauf sens propre : « dossier à compléter »)

### grille : effet signature qui ne se manipule pas (point 1) (1)

- **grille : effet signature qui ne se manipule pas (point 1)** — `/` — aucun élément data-grille="manipuler" sur l’accueil : objet à attraper, faire tourner ou glisser (module objet-a-faire-tourner, lumiere-au-pointeur…)

### grille : rien ne relie les sections (point 4) (1)

- **grille : rien ne relie les sections (point 4)** — sur aucune page : élément du métier qui relie les sections et les pages (fil dans la marge, objet unique qui change, lumière qui passe, carte, folio, frise), marqué data-grille="fil"

### grille : aucun titre ne fait l’événement (point 5) (1)

- **grille : aucun titre ne fait l’événement (point 5)** — sur aucune page : titre fabriqué par le métier, axe de police animé ou titre joué avec l’image (modules axes-au-defilement, titre-cousu, texte-grave-en-direct), marqué data-grille="typo"

### grille : action principale sans retour physique (point 7) (1)

- **grille : action principale sans retour physique (point 7)** — ajout au panier, réservation, envoi ou filtre : quelque chose de l’objet part, se pose ou se transforme (module envol-vers-le-panier, tampon « reçu »), marqué data-grille="retour"

### grille : objet d’ouverture hors du premier écran (1)

- **grille : objet d’ouverture hors du premier écran** — `/prestations` — 358 × 49 px visibles : l’intro et le voile s’ouvrent depuis le centre de l’écran à cette taille _(390×844)_

### photo moyenne affichée en très grand (4)

- **photo moyenne affichée en très grand** — `/` — div > figure.media.mariage-media > picture > img « Grande salle de mariage éclairée en magenta, invit » — grande-salle (3/5, 99 % de l'écran) : une image notée 4 ou 5 à cette taille _(1366×768 normal)_
- **photo moyenne affichée en très grand** — `/` — div > figure.media.mariage-media > picture > img « Grande salle de mariage éclairée en magenta, invit » — grande-salle (3/5, 100 % de l'écran) : une image notée 4 ou 5 à cette taille _(390×844 normal)_
- **photo moyenne affichée en très grand** — `/prestations` — div.conteneur.presta-bloc-grille > figure.media.presta-bloc-media > picture > img « Grande salle de mariage éclairée en magenta, invit » — grande-salle (3/5, 41 % de l'écran) : une image notée 4 ou 5 à cette taille _(1366×768 normal)_
- **photo moyenne affichée en très grand** — `/prestations` — div.conteneur.presta-bloc-grille > figure.media.presta-bloc-media > picture > img « Piste de danse de la Ferme des Jallots, murs de pi » — piste-jallots (3/5, 41 % de l'écran) : une image notée 4 ou 5 à cette taille _(1366×768 normal)_

### texte de contenu sous 13 px (ordinateur) (5)

- **texte de contenu sous 13 px (ordinateur)** — `/contact` — section#devis > div.fpe__cadre.conteneur > div.fpe__tete:nth-of-type(1) > p.fpe__note:nth-of-type(3) « Démonstration : aucune donnée n'est envoyée. » — 12.8 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal)_
- **texte de contenu sous 13 px (ordinateur)** — `/contact` — div.fpe__carton:nth-of-type(2) > form.fpe__form > div.fpe__progression:nth-of-type(1) > p.fpe__etat « ÉTAPE 1 SUR 5 · VOTRE ÉVÉNEMENT » — 12.5 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal)_
- **texte de contenu sous 13 px (ordinateur)** — `/mariages` — div.playlist-ecran > div.playlist-eq.hors-ecran > span:nth-of-type(1) > b « Variété française » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal)_
- **texte de contenu sous 13 px (ordinateur)** — `/mariages` — div.playlist-ecran > div.playlist-eq.hors-ecran > span:nth-of-type(3) > b « Disco et funk » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal)_
- **texte de contenu sous 13 px (ordinateur)** — `/mariages` — div.playlist-ecran > div.playlist-eq.hors-ecran > span:nth-of-type(4) > b « Pop d'aujourd'hui » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal)_

### retour avant : changement brusque (1)

- **retour avant : changement brusque** — `/prestations` — à 50 ms (différence 62 %) (films/retour-avant-1366.png) _(1366×768 retour avant)_

### rechargement au milieu de la page (2)

- **rechargement au milieu de la page** — `/` — écran différent à la même position après rechargement (5.9 %), voir comparaisons/rechargement-*.png _(1366×768)_
- **rechargement au milieu de la page** — `/mariages` — écran différent à la même position après rechargement (6.8 %), voir comparaisons/rechargement-mariages-*.png _(1366×768)_

## Non lancé

- **fluidite** : browserContext.close: Target page, context or browser has been closed
- **mouvement** : browser.newContext: Target page, context or browser has been closed
- **vitesse** : browser.newContext: Target page, context or browser has been closed
- **captures** : browser.newContext: Target page, context or browser has been closed
- **Safari (WebKit)** : WebKit ne peut pas s’installer ici : vérification à faire dans Safari sur le Mac (liste dans le rapport)

### À vérifier dans Safari sur le Mac (WebKit indisponible ici)

- Ouverture de chaque page : rien qui clignote, intro complète au premier chargement et au rechargement.
- Changement de page : le voile couvre l’écran, pas de page blanche ; retour arrière sans intro ni voile resté.
- Défilement : fluide (natif), en-tête qui se cache et revient sans clignoter, sections épinglées entières.
- Menu sur iPhone (mode Responsive de Safari) : ouverture, fermeture, page bloquée derrière.
- Polices, images, mention « Illustration générée », formulaires et barre fixe du bas.

## Repères

- Numéro de version des fichiers : ?v=1
- Journal v1 : 2 étape(s) notée(s), 14 min de travail pour 30 min de budget, 4 min d’attente de l’utilisateur.
- Audit rapide : étapes lourdes sur /, /contact, /mariages, /prestations, /realisations.
- Accessibilité : axe-core 4.12.1 en plus des contrôles intégrés.
- Balayage des largeurs : non fait en audit rapide.
- Ouverture / (1366×768) : 2892 ms depuis le premier octet
- Ouverture /contact (1366×768) : 2802 ms depuis le premier octet
- Ouverture /mariages (1366×768) : 2791 ms depuis le premier octet
- Ouverture /prestations (1366×768) : 2790 ms depuis le premier octet
- film de l'ouverture /prestations 1366×768 : réussi à la tentative 2 (avant : cdpSession.send: Protocol error (Page.startScreencast): Not attached to an active page)
- Ouverture /realisations (1366×768) : 2866 ms depuis le premier octet
- film de l'ouverture /realisations 1366×768 : réussi à la tentative 2 (avant : cdpSession.send: Protocol error (Page.startScreencast): Not attached to an active page)
- Ouverture / (390×844) : 2875 ms depuis le premier octet
- Ouverture /contact (390×844) : 2787 ms depuis le premier octet
- film de l'ouverture /contact 390×844 : réussi à la tentative 2 (avant : cdpSession.send: Protocol error (Page.startScreencast): Not attached to an active page)
- Ouverture /mariages (390×844) : 2782 ms depuis le premier octet
- Ouverture /prestations (390×844) : 2781 ms depuis le premier octet
- Ouverture /realisations (390×844) : 2883 ms depuis le premier octet
- bords de l’écran / 1366×768 : réussi à la tentative 2 (avant : cdpSession.send: Protocol error (Page.startScreencast): Not attached to an active page)
- Bords de l’écran : 361 images d’intro, 6 de voile et 108 de menu jugées (panneau immobile couvrant tout l’écran), barre de défilement classique de 15 px.
- Changements de hauteur /contact : aucun effet ScrollTrigger, rien à recalculer.
- Aucun parcours propre au projet (_audit/parcours.mjs) : filtres, calculateurs, panier, réservation, fenêtres testés seulement par les contrôles généraux.
- Tient dans l'écran /contact : aucune section épinglée ou plein écran.
- Tient dans l'écran /mariages : aucune section épinglée ou plein écran.
- Tient dans l'écran /prestations : aucune section épinglée ou plein écran.
- Tient dans l'écran /realisations : aucune section épinglée ou plein écran.
- Fluidité / 1366×768 (molette) : 0 % d'images lentes sur 395, tâche la plus longue 53 ms
- Fluidité /contact 1366×768 (molette) : 0 % d'images lentes sur 136, tâche la plus longue 0 ms
- Fluidité /mariages 1366×768 (molette) : 0 % d'images lentes sur 227, tâche la plus longue 0 ms
- Fluidité /prestations 1366×768 (molette) : 0 % d'images lentes sur 376, tâche la plus longue 0 ms
- Fluidité /realisations 1366×768 (molette) : 0 % d'images lentes sur 229, tâche la plus longue 0 ms

## Fichiers

- Captures : `captures/` (téléphone, tablette, ordinateur, écran par écran)
- Films : `films/` (planches contact de l’ouverture, des transitions, des retours, des ancres et des épinglages ; ⚠ = image signalée)
- Comparaisons : `comparaisons/`
- Détail complet : `rapport.json`


## Relancer seulement ce qui a échoué

Après correction, si elle ne touche que ces pages (sinon, relancer l’audit standard en entier) :

```
node _audit/audit.mjs --rapide --seulement=fichiers,mesures,fluidite,mouvement,vitesse,captures
```
