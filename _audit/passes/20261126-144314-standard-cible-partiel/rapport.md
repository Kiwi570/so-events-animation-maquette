# Rapport d’audit

Projet : `so-events-animation-maquette` · 26/11/2026 15:48:00 · 5 min · 3 page(s) · audit standard ciblé sur /prestations,/404,/mariages (étapes : fichiers, mesures, mouvement, parcours)

## Résumé

- Statut : **tout a tourné, aucun échec**
- Passe : `20261126-144314-standard-cible-partiel` · version ?v=1
- Échecs : **0**
- À regarder : **7**
- Non lancé : **0**
- Contrôles passés : vercel.json (1), .vercelignore (1), robots.txt (1), numéro de version (1), langues (1), mesures (33), balayage (2), intro accélérable et passable (7), menu (1), clavier (3), liens et boutons (3), liens profonds (16), liens vers la page en cours (2), changements de hauteur (2), parcours du projet (1), mouvement (4), effets du plan (10), souris immobile (2)

## Passes de cette version (?v=1)

Chaque passe garde son rapport dans `_audit/passes/` : une relance ciblée ne fait pas disparaître la preuve d’une passe plus large.

| Passe | Niveau | Pages | Étapes | Échecs | À regarder | Non lancé | Statut |
|---|---|---|---|---:|---:|---:|---|
| 20261126-140029-rapide-cible | rapide | /,/prestations,/mariages,/realisations,/contact | toutes | 33 | 19 | 5 | échecs |
| 20261126-141146-standard | standard | toutes | toutes | 3 | 22 | 1 | échecs |
| 20261126-143321-complet-partiel | complet | toutes | fichiers, mesures, ecran | 1 | 11 | 0 | échecs |
| 20261126-144200-complet-cible-partiel | complet | / | fichiers, mesures | 2 | 5 | 0 | échecs |
| **20261126-144314-standard-cible-partiel** (celle-ci) | standard | /prestations,/404,/mariages | fichiers, mesures, mouvement, parcours | 0 | 7 | 0 | complet |

## Échecs

Aucun.

## À regarder

### « à compléter » visible (2)

- **« à compléter » visible** — `contact.html` — 1 fois hors du pied de page : remplacer par une phrase vraie qui oriente le visiteur (« Tarifs selon la saison, donnés à la réservation ») ou retirer l'élément, et le noter dans la fiche du README (sauf sens propre : « dossier à compléter »)
- **« à compléter » visible** — `mariages.html` — 1 fois hors du pied de page : remplacer par une phrase vraie qui oriente le visiteur (« Tarifs selon la saison, donnés à la réservation ») ou retirer l'élément, et le noter dans la fiche du README (sauf sens propre : « dossier à compléter »)

### photo moyenne affichée en très grand (4)

- **photo moyenne affichée en très grand** — `/prestations` — div.conteneur.presta-bloc-grille > figure.media.presta-bloc-media > picture > img « Grande salle de mariage éclairée en magenta, invit » — grande-salle (3/5, 41 % de l'écran) : une image notée 4 ou 5 à cette taille _(1366×768 normal)_
- **photo moyenne affichée en très grand** — `/prestations` — div.conteneur.presta-bloc-grille > figure.media.presta-bloc-media > picture > img « Piste de danse de la Ferme des Jallots, murs de pi » — piste-jallots (3/5, 41 % de l'écran) : une image notée 4 ou 5 à cette taille _(1366×768 normal)_
- **photo moyenne affichée en très grand** — `/prestations` — div.conteneur.presta-bloc-grille > figure.media.presta-bloc-media > picture > img « Photobooth installé devant un rideau doré, tapis r » — photobooth (3/5, 41 % de l'écran) : une image notée 4 ou 5 à cette taille _(1366×768 normal)_
- **photo moyenne affichée en très grand** — `/prestations` — div.conteneur.presta-bloc-grille > figure.media.presta-bloc-media > picture > img « La salle de Blanche de Castille en rouge pour une  » — salle-rouge (3/5, 41 % de l'écran) : une image notée 4 ou 5 à cette taille _(1366×768 normal)_

### rechargement au milieu de la page (1)

- **rechargement au milieu de la page** — `/mariages` — écran différent à la même position après rechargement (6.8 %), voir comparaisons/rechargement-mariages-*.png _(1366×768)_

## Non lancé

Tout a été lancé.


## Repères

- Numéro de version des fichiers : ?v=1
- Journal v1 : 2 étape(s) notée(s), 14 min de travail pour 30 min de budget, 4 min d’attente de l’utilisateur.
- Audit standard : étapes lourdes sur /mariages, /prestations.
- Accessibilité : axe-core 4.12.1 en plus des contrôles intégrés.

## Fichiers

- Captures : `captures/` (téléphone, tablette, ordinateur, écran par écran)
- Films : `films/` (planches contact de l’ouverture, des transitions, des retours, des ancres et des épinglages ; ⚠ = image signalée)
- Comparaisons : `comparaisons/`
- Détail complet : `rapport.json`
