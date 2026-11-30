/* Mariages : grand titre puis bandeau photo qui s'ouvre, accompagnement, déroulé de la soirée (frise de nuit
   parcourue par un point de lumière), outil « Votre playlist » (espace mariés simulé), appel final. */
import { html, brut } from '../../outils/gabarit.mjs';
import { appelFinal, titre, ou } from '../gabarits/blocs.mjs';

export const page = { cle: 'mariages', fichier: 'mariages', imagePartage: 'ouverture-mariages-1280.webp' };

export default (c) => {
  const alt = (n) => c.donnees.images?.[n]?.alt || '';
  const details = ou('grok/mariages-details', 'salle-bleue');
  const pl = c.donnees.playlist;
  return html`
<section class="ouv ouv-mariages" id="debut" aria-labelledby="titre-mariages">
  <div class="conteneur ouv-mariages-tete">
    <p class="surtitre ouv-sur">${c.t('mariages.surtitre')}</p>
    <h1 id="titre-mariages"><span class="ligne-masque"><span class="ouv-ligne">${c.t('mariages.titre1')}</span></span> <span class="ligne-masque"><span class="ouv-ligne"><em>${c.t('mariages.titre2')}</em></span></span></h1>
    <div class="ouv-mariages-bas">
      <p class="ouv-apparait masque-ecran-bas">${c.t('mariages.texte')}</p>
      <p class="ouv-apparait ouv-actions">${c.lien('contact', { ancre: 'devis', params: 'evenement=mariage', classe: 'bouton', texte: c.t('mariages.action'), attrs: 'data-action-principale data-survol="magnetique"' })}</p>
      <p class="ouv-apparait ouv-info-claire" data-info-cle>${c.t('mariages.info')}</p>
    </div>
  </div>
  ${c.media({ nom: 'ouverture-mariages', alt: alt('ouverture-mariages'), cadrage: '40% 45%', cadrageMobile: '50% 45%', priorite: true, classe: 'bandeau', sizes: '100vw', attrs: 'data-iris-centre data-effet="ouverture-mariages"' })}
</section>

<section class="accompagnement theme-champagne" id="accompagnement" aria-labelledby="titre-accomp">
  <div class="conteneur accomp-grille">
    ${c.media({ nom: details, alt: alt(details), cadrage: '50% 50%', classe: 'accomp-media', sizes: '(max-width: 760px) 100vw, 42vw', attrs: 'data-fx="parallaxe"' })}
    <div>
      <p class="surtitre">${c.t('mariages.accompagnement.surtitre')}</p>
      <h2 id="titre-accomp" data-anime="lignes">${c.t('mariages.accompagnement.titre1')} <em>${c.t('mariages.accompagnement.titre2')}</em></h2>
      <p data-anime>${c.t('mariages.accompagnement.texte')}</p>
      <ul class="accomp-liste" data-anime="cascade">${c.s('mariages.accompagnement.points').split('|').map((x) => html`<li>${x}</li>`)}</ul>
      <p>${c.lien('realisations', { ancre: 'partenaires', classe: 'lien-fleche', texte: c.t('mariages.accompagnement.action') })}</p>
    </div>
  </div>
</section>

<section class="deroule theme-nuit" id="deroule" aria-labelledby="titre-deroule">
  <div class="conteneur deroule-grille">
    <div class="deroule-tete">
      <p class="surtitre">${c.t('mariages.deroule.surtitre')}</p>
      <h2 id="titre-deroule" data-anime="lignes">${c.t('mariages.deroule.titre1')} <em>${c.t('mariages.deroule.titre2')}</em></h2>
      <p class="deroule-note">${c.t('mariages.deroule.note')}</p>
    </div>
    <div class="deroule-frise" data-visuel>
      <span class="deroule-point" data-effet="deroule" aria-hidden="true"></span>
      <ol class="deroule-liste">
        ${c.donnees.deroule.map((e) => html`<li class="deroule-etape"><h3>${e.titre}</h3><p>${e.texte}</p></li>`)}
      </ol>
    </div>
  </div>
</section>

<section class="playlist" id="playlist" aria-labelledby="titre-playlist">
  <div class="conteneur playlist-grille">
    <div class="playlist-tete">
      <p class="surtitre">${c.t('mariages.playlist.surtitre')}</p>
      <h2 id="titre-playlist" data-anime="lignes">${c.t('mariages.playlist.titre1')} <em>${c.t('mariages.playlist.titre2')}</em></h2>
      <p data-anime>${c.t('mariages.playlist.texte')}</p>
      <div class="playlist-ecran" data-visuel>
        <p class="playlist-ecran-titre">${c.t('mariages.playlist.egaliseur')}</p>
        <div class="playlist-eq" aria-hidden="true" data-boucle-css>${pl.styles.map((s, i) => html`<span style="--i:${i}"><i data-effet="playlist"></i><b>${s}</b></span>`)}</div>
        <p class="playlist-recap" data-recap-styles tabindex="-1" aria-live="polite" data-modele="${c.s('mariages.playlist.recap')}" data-vide="${c.s('mariages.playlist.vide')}">${c.t('mariages.playlist.vide')}</p>
      </div>
    </div>
    <form class="playlist-form" action="#" novalidate>
      <fieldset class="playlist-groupe">
        <legend>${c.t('mariages.playlist.styles')}</legend>
        <div class="puces">${pl.styles.map((s, i) => html`<label class="puce"><input type="checkbox" name="style" value="${i}"><span>${s}</span></label>`)}</div>
      </fieldset>
      <fieldset class="playlist-groupe">
        <legend>${c.t('mariages.playlist.moments')}</legend>
        <div class="playlist-moments">${pl.moments.map((m) => html`<div class="champ"><label for="pl-${m.cle}">${m.titre}</label><input id="pl-${m.cle}" name="${m.cle}" placeholder="${c.s('mariages.playlist.placeholderMoment')}"></div>`)}</div>
      </fieldset>
      <div class="playlist-listes">
        <div class="champ"><label for="pl-passer">${c.t('mariages.playlist.aPasser')}</label><textarea id="pl-passer" name="passer" rows="4" placeholder="${c.s('mariages.playlist.placeholderListe')}"></textarea></div>
        <div class="champ"><label for="pl-eviter">${c.t('mariages.playlist.aEviter')}</label><textarea id="pl-eviter" name="eviter" rows="4" placeholder="${c.s('mariages.playlist.placeholderListe')}"></textarea></div>
      </div>
      <p class="mention-donnees">${c.t('mariages.playlist.donnees')}</p>
      <button class="bouton" type="submit">${c.t('mariages.playlist.envoyer')}</button>
      <p class="playlist-message" data-message-playlist role="status" tabindex="-1" hidden>${c.t('mariages.playlist.envoye')}</p>
    </form>
  </div>
</section>

${appelFinal(c)}
`;
};
