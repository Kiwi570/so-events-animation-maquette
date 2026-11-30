/* Page 404 : la piste est vide. */
import { html } from '../../outils/gabarit.mjs';
import { ou } from '../gabarits/blocs.mjs';

export const page = { cle: '404', fichier: '404', langues: ['fr'], partage: false };

export default (c) => {
  const img = ou('grok/page-404', 'salle-bleue');
  return html`
<section class="ouv ouv-404 theme-nuit" id="debut" aria-labelledby="titre-404">
  ${c.media({ nom: img, alt: c.s('introuvable.alt'), cadrage: '50% 55%', priorite: true, classe: 'ouv-404-media', sizes: '100vw', attrs: 'data-fx="zoom" data-iris-centre' })}
  <div class="conteneur ouv-404-texte">
    <p class="surtitre ouv-sur">${c.t('introuvable.surtitre')}</p>
    <h1 id="titre-404"><span class="ligne-masque"><span class="ouv-ligne">${c.t('introuvable.titre1')}</span></span> <span class="ligne-masque"><span class="ouv-ligne"><em>${c.t('introuvable.titre2')}</em></span></span></h1>
    <p class="ouv-apparait" data-info-cle>${c.t('introuvable.texte')}</p>
    <p class="ouv-apparait">${c.lien('accueil', { classe: 'bouton', texte: c.t('introuvable.retour'), attrs: 'data-action-principale' })}</p>
  </div>
</section>`;
};
