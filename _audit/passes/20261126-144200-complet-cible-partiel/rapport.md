# Rapport d’audit

Projet : `so-events-animation-maquette` · 26/11/2026 15:43:14 · 1 min · 1 page(s) · audit complet ciblé sur / (étapes : fichiers, mesures)

## Résumé

- Statut : **2 échec(s)**
- Passe : `20261126-144200-complet-cible-partiel` · version ?v=1
- Échecs : **2**
- À regarder : **5**
- Non lancé : **0**
- Contrôles passés : vercel.json (1), .vercelignore (1), robots.txt (1), numéro de version (1), langues (1), mesures (39), balayage (1)

## Passes de cette version (?v=1)

Chaque passe garde son rapport dans `_audit/passes/` : une relance ciblée ne fait pas disparaître la preuve d’une passe plus large.

| Passe | Niveau | Pages | Étapes | Échecs | À regarder | Non lancé | Statut |
|---|---|---|---|---:|---:|---:|---|
| 20261126-140029-rapide-cible | rapide | /,/prestations,/mariages,/realisations,/contact | toutes | 33 | 19 | 5 | échecs |
| 20261126-141146-standard | standard | toutes | toutes | 3 | 22 | 1 | échecs |
| 20261126-143321-complet-partiel | complet | toutes | fichiers, mesures, ecran | 1 | 11 | 0 | échecs |
| **20261126-144200-complet-cible-partiel** (celle-ci) | complet | / | fichiers, mesures | 2 | 5 | 0 | échecs |

## Échecs

### textes qui se chevauchent (2)

- **textes qui se chevauchent** — `/` — section#mariage > div > p.mariage-mots > span:nth-of-type(1) « Votre » — avec section#mariage > div > div.mariage-legende > h2 « Mariages chics dans des sites de prestige » _(844×390 sansJs, 1024×768 sansJs, 1000×560 sansJs, 1280×720 sansJs, 1366×768 sansJs, 1440×900 sansJs, +3)_
- **textes qui se chevauchent** — `/` — section#mariage > div > p.mariage-mots > span:nth-of-type(2) « mariage » — avec section#mariage > div > div.mariage-legende > h2 « Mariages chics dans des sites de prestige » _(844×390 sansJs, 1024×768 sansJs, 1000×560 sansJs, 1280×720 sansJs, 1366×768 sansJs, 1440×900 sansJs, +3)_

## À regarder

### « à compléter » visible (2)

- **« à compléter » visible** — `contact.html` — 1 fois hors du pied de page : remplacer par une phrase vraie qui oriente le visiteur (« Tarifs selon la saison, donnés à la réservation ») ou retirer l'élément, et le noter dans la fiche du README (sauf sens propre : « dossier à compléter »)
- **« à compléter » visible** — `mariages.html` — 1 fois hors du pied de page : remplacer par une phrase vraie qui oriente le visiteur (« Tarifs selon la saison, donnés à la réservation ») ou retirer l'élément, et le noter dans la fiche du README (sauf sens propre : « dossier à compléter »)

### photo moyenne affichée en très grand (3)

- **photo moyenne affichée en très grand** — `/` — div > figure.media.mariage-media > picture > img « Grande salle de mariage éclairée en magenta, invit » — grande-salle (3/5, 100 % de l'écran) : une image notée 4 ou 5 à cette taille _(390×844 normal)_
- **photo moyenne affichée en très grand** — `/` — div > figure.media.mariage-media > picture > img « Grande salle de mariage éclairée en magenta, invit » — grande-salle (3/5, 99 % de l'écran) : une image notée 4 ou 5 à cette taille _(1366×768 normal, 1920×1080 normal)_
- **photo moyenne affichée en très grand** — `/` — div.nuancier-pile:nth-of-type(2) > figure.media.nuance:nth-of-type(2) > picture > img « La salle de Blanche de Castille en rouge pour une  » — salle-rouge (3/5, 43 % de l'écran) : une image notée 4 ou 5 à cette taille _(1366×768 normal)_

## Non lancé

Tout a été lancé.


## Repères

- Numéro de version des fichiers : ?v=1
- Journal v1 : 2 étape(s) notée(s), 14 min de travail pour 30 min de budget, 4 min d’attente de l’utilisateur.
- Accessibilité : axe-core 4.12.1 en plus des contrôles intégrés.

## Fichiers

- Captures : `captures/` (téléphone, tablette, ordinateur, écran par écran)
- Films : `films/` (planches contact de l’ouverture, des transitions, des retours, des ancres et des épinglages ; ⚠ = image signalée)
- Comparaisons : `comparaisons/`
- Détail complet : `rapport.json`


## Relancer seulement ce qui a échoué

Après correction, si elle ne touche que ces pages (sinon, relancer l’audit standard en entier) :

```
node _audit/audit.mjs --complet --pages=/ --seulement=fichiers,mesures
```
