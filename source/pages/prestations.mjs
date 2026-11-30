/* Prestations : ouverture scindée (texte à gauche, cabine DJ à droite sous un faisceau qui balaie au défilement),
   les huit prestations en rangées alternées, la location de packs, l'appel final. */
import { html } from '../../outils/gabarit.mjs';
import { appelFinal, titre, ou } from '../gabarits/blocs.mjs';
import { icone } from '../gabarits/icones.mjs';

export const page = { cle: 'prestations', fichier: 'prestations', imagePartage: 'cabine-dj-1400.webp' };

export default (c) => {
  const ouv = ou('grok/ouverture-prestations', 'salle-bleue');
  const alt = (n) => c.donnees.images?.[n]?.alt || '';
  return html`
<section class="ouv ouv-prestations" id="debut" aria-labelledby="titre-prestations">
  <div class="conteneur ouv-scindee">
    <div class="ouv-scindee-texte">
      <p class="surtitre ouv-sur">${c.t('prestations.surtitre')}</p>
      <h1 id="titre-prestations"><span class="ligne-masque"><span class="ouv-ligne">${c.t('prestations.titre1')}</span></span> <span class="ligne-masque"><span class="ouv-ligne"><em>${c.t('prestations.titre2')}</em></span></span></h1>
      <p class="ouv-apparait masque-ecran-bas">${c.t('prestations.texte')}</p>
      <p class="ouv-apparait ouv-actions">${c.lien('contact', { ancre: 'devis', classe: 'bouton', texte: c.t('prestations.action'), attrs: 'data-action-principale data-survol="magnetique"' })}</p>
      <p class="ouv-apparait ouv-info-claire" data-info-cle>${c.t('prestations.info')} · ${c.t('commun.devisSurDevis')}</p>
      <nav class="sommaire-puces ouv-apparait masque-ecran-tres-bas" aria-label="${c.s('prestations.sommaire')}">
        <ul>${c.donnees.prestations.map((p) => html`<li><a href="#${p.cle}">${p.titre}</a></li>`)}<li><a href="#location">${c.t('prestations.location.surtitre')}</a></li></ul>
      </nav>
    </div>
    <div class="ouv-figure-cadre">
      ${c.media({ nom: ouv, alt: alt(ouv), cadrage: '50% 50%', priorite: true, classe: 'ouv-figure', sizes: '(max-width: 760px) 100vw, 42vw', attrs: 'data-iris-centre' })}
      <span class="faisceau-balaye" data-effet="ouverture-prestations" aria-hidden="true"></span>
    </div>
  </div>
</section>

${c.donnees.prestations.map((p, i) => {
  const img = ou(p.image, p.repli);
  return html`<section class="presta-bloc${i % 2 ? ' presta-bloc--inverse' : ''}${i % 4 === 3 ? ' theme-champagne' : ''}" id="${p.cle}" aria-labelledby="t-${p.cle}">
  <div class="conteneur presta-bloc-grille">
    ${c.media({ nom: img, alt: alt(img), cadrage: p.cadrage, classe: 'presta-bloc-media', sizes: '(max-width: 760px) 100vw, 50vw', attrs: 'data-fx="parallaxe"' })}
    <div class="presta-bloc-texte">
      <h2 id="t-${p.cle}" data-anime="lignes">${p.titre}</h2>
      <p data-anime>${p.long}</p>
      <p class="presta-bloc-actions" data-anime>
        ${c.lien('contact', { ancre: 'devis', params: `prestation=${p.cle}&evenement=${p.evenement}`, classe: 'bouton bouton--contour', texte: c.t('prestations.devis'), attrs: `aria-label="${c.s('prestations.devis')} : ${p.titre}"` })}
        <span class="presta-tarif">${c.t('commun.devisSurDevis')}</span>
      </p>
    </div>
  </div>
</section>`;
})}

<section class="location theme-nuit" id="location" aria-labelledby="titre-location">
  <canvas class="facettes" data-facettes data-effet="facettes" aria-hidden="true"></canvas>
  <div class="conteneur">
    <div class="location-tete">
      <div>
        <p class="surtitre">${c.t('prestations.location.surtitre')}</p>
        <h2 id="titre-location" data-anime="lignes">${c.t('prestations.location.titre1')} <em>${c.t('prestations.location.titre2')}</em></h2>
        <p data-anime>${c.t('prestations.location.texte')}</p>
      </div>
      ${c.media({ nom: ou('grok/location-materiel', 'salon-dj'), alt: alt(ou('grok/location-materiel', 'salon-dj')), cadrage: '50% 50%', classe: 'location-media', sizes: '(max-width: 760px) 100vw, 45vw', attrs: 'data-anime="rideau"' })}
    </div>
    <ul class="packs" data-anime="cascade">
      ${c.donnees.packs.map((k) => html`<li class="pack">${icone(k.icone, 'pack-icone')}<h3>${k.titre}</h3><p>${k.texte}</p></li>`)}
    </ul>
    <p class="location-note">${c.t('prestations.location.zilok')}</p>
    <p>${c.lien('contact', { ancre: 'devis', params: 'prestation=location', classe: 'bouton', texte: c.t('prestations.location.action') })}</p>
  </div>
</section>

${appelFinal(c)}
`;
};
