/* Accueil SO Events Animation : direction « La salle s'allume ».
   Ouverture de nuit (la salle s'allume, boule à facettes), publics, huit prestations, image qui s'ouvre en plein écran,
   nuancier de lumière (trois vraies photos de la même salle), équipe et musiciens, partenaires sur un plan schématique,
   appel final. Chaque section a au moins un effet au défilement ou qui bouge seul. */
import { html, brut } from '../../outils/gabarit.mjs';
import { appelFinal, titre, ou } from '../gabarits/blocs.mjs';
import { icone } from '../gabarits/icones.mjs';

export const page = { cle: 'accueil', fichier: 'index', imagePartage: 'ouverture-accueil-1280.webp' };

/* Plan schématique : projection simple (longitude corrigée par le cosinus de la latitude), 1° de latitude = 111 km. */
const K = 560, LON0 = 1.3, LAT0 = 49.05, COS = Math.cos((48.7 * Math.PI) / 180);
const px = (lon) => +(((lon - LON0) * COS) * K).toFixed(1);
const py = (lat) => +((LAT0 - lat) * K).toFixed(1);
const KM = K / 111;

function plan(c) {
  const D = { x: px(2.011), y: py(48.529) }, P = { x: px(2.352), y: py(48.857) };
  const anneaux = [20, 40, 60];
  return html`<figure class="plan" data-visuel>
  <svg viewBox="0 0 560 440" role="img" aria-label="${c.s('accueil.lieux.planAlt')}" data-fx="trace">
    ${anneaux.map((km) => html`<circle class="plan-anneau" cx="${D.x}" cy="${D.y}" r="${(km * KM).toFixed(1)}" fill="none" data-fx-trait/>
    <text class="plan-km" x="${(D.x + km * KM * 0.71 + 4).toFixed(1)}" y="${(D.y - km * KM * 0.71 - 4).toFixed(1)}">${c.s('accueil.lieux.km', { n: km })}</text>`)}
    <circle class="plan-paris" cx="${P.x}" cy="${P.y}" r="5"/>
    <text class="plan-ville plan-ville--paris" x="${P.x + 9}" y="${P.y + 4}">${c.s('accueil.lieux.paris')}</text>
    ${c.donnees.partenaires.map((p, i) => html`<g class="plan-point" style="--i:${i}"><circle class="plan-halo" cx="${px(p.lon)}" cy="${py(p.lat)}" r="11"/><circle class="plan-pastille" cx="${px(p.lon)}" cy="${py(p.lat)}" r="5"/></g>`)}
    <circle class="plan-base" cx="${D.x}" cy="${D.y}" r="9"/>
    <text class="plan-ville plan-ville--base" x="${D.x - 14}" y="${D.y + 26}">${c.s('accueil.lieux.dourdan')}</text>
  </svg>
  <figcaption>${c.t('accueil.lieux.plan')}</figcaption>
</figure>`;
}

export default (c) => html`
<section class="ouv ouv-accueil theme-nuit" id="debut" aria-labelledby="titre-accueil">
  <div class="ouv-scene">
    ${c.media({ nom: 'ouverture-accueil-eteinte', alt: '', cadrage: '42% 45%', cadrageMobile: '50% 45%', priorite: true, classe: 'ouv-eteinte', sizes: '100vw' })}
    ${c.media({ nom: 'ouverture-accueil', alt: c.donnees.images?.['ouverture-accueil']?.alt || '', cadrage: '42% 45%', cadrageMobile: '50% 45%', priorite: true, classe: 'ouv-allumee', sizes: '100vw', attrs: 'data-effet="allumage"' })}
    <span class="lueur" aria-hidden="true" data-boucle-css></span><span class="poursuite" aria-hidden="true" data-boucle-css></span>
    <div class="faisceaux" aria-hidden="true" data-boucle-css><span></span><span></span><span></span><span></span><span></span></div>
    <canvas class="facettes facettes--ouv" data-facettes="ouverture" data-effet="facettes" aria-hidden="true"></canvas>
  </div>
  <div class="boule" data-iris-centre="disque" role="img" aria-label="${c.s('accueil.hero.boule')}">
    <span class="boule-fil" aria-hidden="true"></span>
    <svg viewBox="0 0 100 100" aria-hidden="true">
      <defs>
        <radialGradient id="boule-reflet" cx="35%" cy="30%" r="75%"><stop offset="0" stop-color="#ffffff"/><stop offset=".45" stop-color="#b9b3c6"/><stop offset="1" stop-color="#3b3248"/></radialGradient>
        <clipPath id="boule-cercle"><circle cx="50" cy="50" r="46"/></clipPath>
      </defs>
      <circle cx="50" cy="50" r="46" fill="url(#boule-reflet)"/>
      <g clip-path="url(#boule-cercle)"><g class="boule-facettes">${brut(Array.from({ length: 12 }, (_, r) => Array.from({ length: 22 }, (_, k) => {
        const x = k * 9 - 2 + (r % 2) * 4.5, y = r * 9 - 4;
        const t = (r * 7 + k * 13) % 10;
        const f = t > 8 ? '#ffffff' : t > 6 ? '#ff7ac2' : t > 4 ? '#7fe6ee' : t > 2 ? 'rgba(255,255,255,.35)' : 'rgba(40,30,55,.35)';
        return `<rect x="${x}" y="${y}" width="7.6" height="7.6" fill="${f}"/>`;
      }).join('')).join(''))}</g></g>
      <circle cx="50" cy="50" r="46" fill="none" stroke="rgba(255,255,255,.5)" stroke-width="1"/>
    </svg>
  </div>
  <div class="ouv-texte conteneur">
    <p class="surtitre ouv-sur">${c.t('accueil.hero.surtitre')}</p>
    <h1 class="ouv-titre" id="titre-accueil">
      <span class="ligne-masque"><span class="ouv-ligne">${c.t('accueil.hero.titre1')}</span></span>
      <span class="ligne-masque"><span class="ouv-ligne">${c.t('accueil.hero.titre2a')} <em>${c.t('accueil.hero.titre2b')}</em></span></span>
    </h1>
    <p class="ouv-intro ouv-apparait masque-ecran-tres-bas">${c.t('accueil.hero.texte')}</p>
    <p class="ouv-actions ouv-apparait">
      ${c.lien('contact', { ancre: 'devis', classe: 'bouton', texte: c.t('accueil.hero.action'), attrs: 'data-action-principale data-survol="magnetique"' })}
      ${c.lien('prestations', { classe: 'bouton bouton--contour masque-ecran-tres-bas', texte: c.t('accueil.hero.secondaire') })}
    </p>
    <p class="ouv-info ouv-apparait" data-info-cle><a href="tel:${c.site.contact.telephoneLien}">${c.site.contact.telephone}</a> · ${c.t('accueil.hero.info')}</p>
  </div>
</section>

<section class="publics" id="publics">
  <div class="conteneur publics-grille">
    <div class="publics-tete">
      ${titre(c, 'accueil.pourqui.titre')}
      <ul class="publics-liste" data-anime="cascade">
        ${['particuliers', 'entreprises', 'collectivites'].map((k) => html`<li>
          ${icone(k, 'publics-icone')}
          <h3>${c.t('accueil.pourqui.' + k)}</h3>
          <p>${c.t('accueil.pourqui.' + k + 'Texte')}</p>
        </li>`)}
      </ul>
    </div>
    <div class="chiffres" data-visuel>
      <div class="egaliseur" aria-hidden="true" data-boucle-css data-effet="egaliseur">${brut('<span></span>'.repeat(14))}</div>
      <p class="chiffre-bloc"><span class="chiffre-pre">${c.t('accueil.pourqui.plusDe')}</span> <strong class="chiffre" data-compteur="15">15</strong> <span>${c.t('accueil.pourqui.ans')}</span></p>
      <p class="chiffre-bloc"><strong class="chiffre" data-compteur="4">4</strong> <span>${c.t('accueil.pourqui.metiers')}</span></p>
      <p class="chiffre-bloc"><strong class="chiffre" data-compteur="8">8</strong> <span>${c.t('accueil.pourqui.prestations')}</span></p>
    </div>
  </div>
</section>

<section class="prestas" id="prestations">
  <div class="conteneur">
    <div class="tete-section">
      <p class="surtitre">${c.t('accueil.prestations.surtitre')}</p>
      ${titre(c, 'accueil.prestations.titre')}
      <p class="tete-texte" data-anime>${c.t('accueil.prestations.texte')}</p>
    </div>
    <ul class="prestas-grille" data-anime="cascade">
      ${c.donnees.prestations.map((p) => html`<li class="presta-carte">
        ${c.media({ nom: ou(p.image, p.repli), alt: '', cadrage: p.cadrage, classe: 'presta-media', sizes: '(max-width: 760px) 30vw, 25vw' })}
        <div class="presta-texte">
          <h3>${p.titre}</h3>
          <p>${p.court}</p>
          ${c.lien('prestations', { ancre: p.cle, classe: 'lien-fleche', texte: c.t('accueil.prestations.voir'), attrs: `aria-label="${c.s('accueil.prestations.voir')} : ${p.titre}"` })}
        </div>
      </li>`)}
    </ul>
  </div>
</section>

<section class="mariage-plein theme-nuit" id="mariage" data-fx="plein-ecran" data-entete-cache>
  <div data-collant>
    ${c.media({ nom: ou('grok/mariages-salle', 'grande-salle'), alt: c.donnees.images?.[ou('grok/mariages-salle', 'grande-salle')]?.alt || '', cadrage: '50% 50%', classe: 'mariage-media', sizes: '100vw', attrs: 'data-fx-cible' })}
    <p class="mariage-mots" aria-hidden="true"><span data-fx-ecarte="g">${c.t('accueil.mariage.mot1')}</span> <span data-fx-ecarte="d">${c.t('accueil.mariage.mot2')}</span></p>
    <div class="mariage-legende" data-fx-apres>
      <h2>${c.t('accueil.mariage.titre')}</h2>
      <p>${c.t('accueil.mariage.texte')}</p>
      ${c.lien('mariages', { classe: 'bouton', texte: c.t('accueil.mariage.action') })}
    </div>
  </div>
</section>

<section class="nuancier theme-champagne" id="lumiere" data-scene>
  <div class="nuancier-cadre" data-collant>
    <div class="conteneur nuancier-grille">
      <div class="nuancier-texte">
        <p class="surtitre">${c.t('accueil.nuancier.surtitre')}</p>
        <h2>${c.t('accueil.nuancier.titre1')} <em>${c.t('accueil.nuancier.titre2')}</em></h2>
        <p class="masque-ecran-bas nuancier-intro">${c.t('accueil.nuancier.texte')}</p>
        <div class="nuancier-pastilles" role="group" aria-label="${c.s('accueil.nuancier.groupe')}">
          ${c.donnees.nuancier.map((n, i) => html`<button type="button" class="pastille" data-nuance="${i}" data-legende="${n.nom} · ${n.legende}" aria-pressed="${i === 0 ? 'true' : 'false'}" style="--teinte:${n.couleur}"><span class="pastille-rond" aria-hidden="true"></span><span>${n.nom}</span></button>`)}
        </div>
        <p class="nuancier-legende" data-nuance-legende aria-live="polite">${c.donnees.nuancier[0].nom} · ${c.donnees.nuancier[0].legende}</p>
        <p class="nuancier-aide masque-ecran-bas">${c.t('accueil.nuancier.aide')}</p>
      </div>
      <div class="nuancier-pile" data-effet="nuancier" style="--teinte:${c.donnees.nuancier[0].couleur}">
        ${c.donnees.nuancier.map((n, i) => c.media({ nom: n.image, alt: c.donnees.images?.[n.image]?.alt || '', cadrage: n.cadrage, classe: 'nuance' + (i === 0 ? ' est-active' : ''), sizes: '(max-width: 760px) 100vw, 55vw', attrs: `data-index="${i}"` }))}
      </div>
    </div>
  </div>
</section>

<section class="equipe" id="equipe">
  <div class="conteneur equipe-grille">
    ${c.media({ nom: 'salon-dj', alt: c.donnees.images?.['salon-dj']?.alt || '', cadrage: '50% 50%', classe: 'equipe-media', sizes: '(max-width: 760px) 100vw, 45vw', legende: c.t('accueil.equipe.legende'), attrs: 'data-anime="rideau"' })}
    <div class="equipe-texte">
      <p class="surtitre">${c.t('accueil.equipe.surtitre')}</p>
      ${titre(c, 'accueil.equipe.titre')}
      <p data-anime>${c.t('accueil.equipe.texte')}</p>
      <ul class="equipe-liste" data-anime="cascade">
        ${c.donnees.equipe.map((m) => html`<li>${icone(m.icone, 'equipe-icone')}<div><h3>${m.titre}</h3><p>${m.texte}</p></div></li>`)}
      </ul>
    </div>
  </div>
  <div class="styles" data-fx="mots-geants" aria-hidden="true" data-ruban data-visuel>
    <p data-fx-rangee>${c.t('accueil.equipe.styles')} ${c.t('accueil.equipe.styles')} ${c.t('accueil.equipe.styles')}</p>
  </div>
  <p class="conteneur styles-texte" data-anime>${c.t('accueil.equipe.live')}</p>
</section>

<section class="lieux theme-champagne" id="lieux">
  <div class="conteneur lieux-grille">
    ${plan(c)}
    <div>
      <p class="surtitre">${c.t('accueil.lieux.surtitre')}</p>
      ${titre(c, 'accueil.lieux.titre')}
      <p data-anime>${c.t('accueil.lieux.texte')}</p>
      <ul class="lieux-liste" data-anime="cascade">
        ${c.donnees.partenaires.map((p) => html`<li><strong>${p.nom}</strong><span>${p.type} · ${p.ville} (${p.dep})</span></li>`)}
      </ul>
      <p>${c.lien('realisations', { ancre: 'partenaires', classe: 'lien-fleche', texte: c.t('accueil.lieux.tous') })}</p>
    </div>
  </div>
</section>

${appelFinal(c)}
`;
