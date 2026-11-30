# SO Events Animation · maquette

Maquette du futur site de SO Events Animation (DJ, sonorisation, mise en lumière, Dourdan, Essonne).
Adresse de démonstration : https://so-events-animation-maquette.vercel.app

Direction « La salle s'allume » : fond nappe et champagne, nuit pour l'ouverture, les scènes et l'appel final, magenta du logo pour les boutons, cyan pour la lumière. Titres Playfair Display, texte Outfit (polices hébergées avec le site).

## Pages de la v1

- Accueil : la pyramide de coupes de la Ferme des Jallots s'allume à l'intro, boule à facettes, publics, huit prestations, « Votre mariage » en plein écran, nuancier (la même salle de Blanche de Castille en trois couleurs), équipe et musiciens, partenaires sur un plan schématique, appel final.
- Prestations : les huit prestations et la location de packs.
- Mariages : accompagnement, déroulé de la soirée, outil « Votre playlist » (espace mariés simulé).
- Réalisations : galerie filtrable avec visionneuse, partenaires.
- Contact : téléphone, demande de devis en quatre étapes (simulée), autres façons de joindre.
- 404.

Pages du site actuel non reprises en v1 (disponibles en v2) : Présentation (reprise en section de l'accueil), Partenaires (repris dans Réalisations), Location (reprise dans Prestations), Espace Mariés (remplacé par l'outil playlist de la page Mariages).

## À fournir par le client (à compléter)

- Mentions légales : à compléter (éditeur, directeur de la publication, SIRET 819 863 812 00015 et RCS Évry déjà connus).
- Politique de confidentialité : à compléter (formulaires de devis et de playlist).
- Hébergeur : Vercel Inc., 440 N Barranca Ave #4133, Covina, CA 91723, États-Unis (adresse vérifiée le 26 novembre 2026 dans les conditions publiées par Vercel).
- Assurance : RC Pro MMA Entreprise (affichée telle que sur le site actuel, à confirmer).
- Crédits des illustrations générées : huit images marquées « Illustration générée » ont été créées par IA (Grok) : « Votre mariage », ouverture de Prestations, Décoration de salle, Bar, Concert, location de matériel, détail de table (Mariages), 404. La mention reste sur le site final.

Retiré ou remplacé faute d'information :
- Tarifs : aucun prix sur le site actuel ; « Tarifs sur devis » partout (Prestations, packs de location).
- Descriptions des huit prestations : le site actuel n'en donne que les intitulés ; les textes de la maquette décrivent la prestation sans chiffre ni promesse, à relire et valider.
- Prestation Bar : contenu exact inconnu, « se précise au moment du devis ».
- Composition des packs de location (Sono, Éclairages, DJ, à la carte) : à fournir.
- Équipe : aucun prénom ni portrait ; les quatre métiers sont présentés sans nom. Photos d'équipe bienvenues.
- Horaires et adresse postale : seuls 91410 Dourdan et le téléphone sont affichés ; pas d'« ouvert maintenant ».
- Avis et témoignages : aucun sur le site actuel, aucun affiché.
- Déroulé de la soirée de mariage : exemple générique, signalé comme tel à l'écran.
- Photos : celles du site actuel ont été recadrées pour retirer le filigrane « So Events / www.soevents.fr ». Des photos en meilleure définition, sans filigrane, amélioreraient nettement le site.

Incohérences relevées sur le site actuel : deux domaines (so-events-animation.com pour le site, soevents.fr pour l'e-mail et les photos), page Location cachée sous « Plus… », Espace Mariés fermé sans explication.

## À la mise en ligne définitive

À retirer : la consigne noindex (balise robots dans `source/gabarits/commun.mjs`, en-tête X-Robots-Tag dans `vercel.json`), les formulaires simulés (devis, playlist, date de l'appel final) à brancher sur un vrai envoi, les mentions « à compléter » du pied de page et des formulaires, la ligne « Maquette de démonstration » du pied de page.
À garder : la mention « Illustration générée » sur les images créées par IA.

## Travailler sur la maquette

- Textes : `donnees/textes/fr.json` ; contenus : `donnees/*.json` ; pages : `source/pages/*.mjs` ; style : `assets/css/site.css` ; effets : `assets/js/site.js`.
- Générer les pages : `node outils/generer.mjs` (ne jamais modifier les `.html` à la main).
- Images : plan dans `_suivi/plan-images.json`, recadrage des photos du client dans `_outils/recadrer.py`.
- Audit : `node _audit/audit.mjs` (rapport dans `_audit/rapport/rapport.md`).
