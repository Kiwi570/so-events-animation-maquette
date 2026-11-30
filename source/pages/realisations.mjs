/* Réalisations : ouverture de nuit avec trois tirages en éventail, galerie filtrable avec visionneuse
   (filtre gardé dans l'adresse, lien direct #photo-…), partenaires, appel final. */
import { html } from '../../outils/gabarit.mjs';
import { appelFinal } from '../gabarits/blocs.mjs';
import { icone } from '../gabarits/icones.mjs';

export const page = { cle: 'realisations', fichier: 'realisations', imagePartage: 'salle-bleue-1024.webp' };

const typeIcone = (t) => (/photo/i.test(t) ? 'appareil' : /flor/i.test(t) ? 'fleur' : 'lieu');

export default (c) => {
  const alt = (n) => c.donnees.images?.[n]?.alt || '';
  const R = c.donnees.realisations;
  const cats = ['tout', 'mariages', 'soirees', 'entreprises'];
  return html`
<section class="ouv ouv-realisations theme-nuit" id="debut" aria-labelledby="titre-real">
  <div class="conteneur ouv-real-grille">
    <div>
      <p class="surtitre ouv-sur">${c.t('realisations.surtitre')}</p>
      <h1 id="titre-real"><span class="ligne-masque"><span class="ouv-ligne">${c.t('realisations.titre1')}</span></span> <span class="ligne-masque"><span class="ouv-ligne"><em>${c.t('realisations.titre2')}</em></span></span></h1>
      <p class="ouv-apparait masque-ecran-bas">${c.t('realisations.texte')}</p>
      <p class="ouv-apparait ouv-actions"><a class="bouton" href="#galerie" data-action-principale>${c.t('realisations.action')}</a></p>
      <p class="ouv-apparait ouv-info-claire" data-info-cle>${c.t('realisations.info')}</p>
    </div>
    <div class="tirages" data-iris-centre>
      ${[['salle-bleue', 'a'], ['scene-lumiere', 'b'], ['stand-salon', 'c']].map(([n, k], i) => c.media({ nom: n, alt: c.s('realisations.imprimes.' + k), cadrage: '50% 50%', priorite: i === 0, classe: 'tirage tirage--' + k, sizes: '(max-width: 760px) 60vw, 26vw', attrs: 'data-effet="ouverture-realisations"' }))}
    </div>
  </div>
</section>

<section class="galerie-section" id="galerie" aria-labelledby="titre-galerie">
  <div class="conteneur">
    <div class="galerie-barre">
      <h2 id="titre-galerie" data-anime="lignes">${c.t('realisations.galerieTitre')}</h2>
      <div class="filtres" role="group" aria-label="${c.s('realisations.filtres')}">
        ${cats.map((k) => html`<button type="button" class="filtre" data-filtre="${k}" aria-pressed="${k === 'tout' ? 'true' : 'false'}">${c.t('realisations.' + k)}</button>`)}
      </div>
      <p class="galerie-compte" data-compte data-modele="${c.s('realisations.nb')}" aria-live="polite">${c.s('realisations.nb', { n: R.length })}</p>
    </div>
    <ul class="galerie-real" data-anime="cascade">
      ${R.map((r, i) => html`<li class="real-item${i === 0 ? ' real-item--large' : ''}" id="photo-${r.cle}" data-categorie="${r.categorie}" data-titre="${r.titre}">
        <a class="real-lien" href="#photo-${r.cle}" data-sans-transition aria-label="${c.s('realisations.ouvrir', { t: r.titre })}">
          ${c.media({ nom: r.image, alt: alt(r.image), cadrage: r.cadrage, classe: 'real-media', sizes: '(max-width: 760px) 100vw, 33vw' })}
        </a>
        <p class="real-titre">${r.titre}</p>
      </li>`)}
    </ul>
  </div>
  <div class="visionneuse" role="dialog" aria-modal="true" aria-label="${c.s('realisations.galerieTitre')}" data-recouvrement hidden>
    <p class="visionneuse-legende" aria-live="polite"></p>
    <button type="button" class="visionneuse-fermer" aria-label="${c.s('realisations.fermer')}">×</button>
    <button type="button" class="visionneuse-prec" aria-label="${c.s('realisations.precedent')}">←</button>
    <button type="button" class="visionneuse-suiv" aria-label="${c.s('realisations.suivant')}">→</button>
  </div>
</section>

<section class="partenaires theme-champagne" id="partenaires" aria-labelledby="titre-part">
  <div class="conteneur">
    <div class="tete-section">
      <p class="surtitre">${c.t('realisations.partenaires.surtitre')}</p>
      <h2 id="titre-part" data-anime="lignes">${c.t('realisations.partenaires.titre1')} <em>${c.t('realisations.partenaires.titre2')}</em></h2>
      <p data-anime>${c.t('realisations.partenaires.texte')}</p>
    </div>
    <ul class="part-liste" data-anime="cascade" data-visuel>
      ${c.donnees.partenaires.map((p) => html`<li>${icone(typeIcone(p.type), 'part-icone')}<div><h3>${p.nom}</h3><p>${p.type}</p><p class="part-ville">${p.ville} (${p.dep})</p></div></li>`)}
    </ul>
  </div>
</section>

${appelFinal(c)}
`;
};
