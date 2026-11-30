/* Blocs partagés entre les pages : appel final de nuit, titres à deux lignes, images de repli. */
import { existsSync, readdirSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { html } from '../../outils/gabarit.mjs';

const racine = join(dirname(fileURLToPath(import.meta.url)), '..', '..');

/* Une image produite existe-t-elle (assets/images/<nom>-<largeur>.webp) ? Sert aux images Grok pas encore reçues. */
export function existe(nom) {
  const dossier = join(racine, 'assets/images', dirname(nom));
  const base = nom.split('/').pop();
  return existsSync(dossier) && readdirSync(dossier).some((f) => f.startsWith(base + '-') && /-\d+\.webp$/.test(f) && !f.slice(base.length + 1).startsWith('mobile'));
}
export const ou = (nom, repli) => (existe(nom) ? nom : repli);

/* Titre sur deux lignes, la seconde en italique couleur d'accent. Les lignes ne portent pas data-anime :
   elles s'animent par une classe (règle des projets passés). */
export const titre = (c, base, { niveau = 'h2', classe = '', anime = 'lignes', attrs = '' } = {}) => {
  const contenu = html`${c.t(base + '1')} <em>${c.t(base + '2')}</em>`;
  if (niveau === 'h1') return html`<h1 class="${classe}">${contenu}</h1>`;
  return html`<h2 class="${classe}"${anime ? html` data-anime="${anime}"` : ''}>${contenu}</h2>`;
};

/* Appel final de nuit, en fin de chaque page : la date choisie mène à la demande de devis préremplie. */
export const appelFinal = (c) => html`
<section class="appel theme-nuit" id="appel" aria-labelledby="appel-titre">
  <canvas class="facettes" data-facettes data-effet="facettes" data-visuel aria-hidden="true"></canvas>
  <div class="conteneur appel-grille">
    <h2 id="appel-titre" data-anime="lignes">${c.t('appel.titre1')} <em>${c.t('appel.titre2')}</em></h2>
    <div class="appel-corps" data-anime>
      <p>${c.t('appel.texte')}</p>
      <form class="appel-form" action="${c.url('contact')}" method="get" data-appel-date>
        <label for="appel-date">${c.t('appel.date')}</label>
        <div class="appel-ligne">
          <input id="appel-date" name="date" type="date" required>
          <button class="bouton" type="submit">${c.t('appel.action')}</button>
        </div>
      </form>
      <p class="appel-tel">${c.t('appel.ou')} <a href="tel:${c.site.contact.telephoneLien}">${c.site.contact.telephone}</a></p>
    </div>
  </div>
</section>`;
