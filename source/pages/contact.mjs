/* Contact : le numéro en très grand sous un projecteur qui balaie, la demande de devis en quatre étapes
   (module formulaire-par-etapes, préremplie par l'adresse : date, evenement, prestation), les autres façons de joindre. */
import { html } from '../../outils/gabarit.mjs';
import { icone } from '../gabarits/icones.mjs';

export const page = { cle: 'contact', fichier: 'contact', imagePartage: 'piste-jallots-1024.webp' };

const D = 'contact.devis.';

export default (c) => {
  const k = c.site.contact;
  const carte = (val, ic) => html`<label class="fpe__carte"><input type="radio" name="evenement" value="${val}"${val === 'mariage' ? ' required' : ''}>${icone(ic, 'fpe__icone')}<span class="fpe__carte-titre">${c.t(D + val)}</span><span class="fpe__carte-texte">${c.t(D + val + 'T')}</span></label>`;
  return html`
<section class="ouv ouv-contact theme-nuit" id="debut" aria-labelledby="titre-contact">
  <div class="conteneur ouv-contact-grille">
    <div>
      <p class="surtitre ouv-sur">${c.t('contact.surtitre')}</p>
      <h1 id="titre-contact"><span class="ligne-masque"><span class="ouv-ligne">${c.t('contact.titre1')}</span></span> <span class="ligne-masque"><span class="ouv-ligne"><em>${c.t('contact.titre2')}</em></span></span></h1>
      <p class="ouv-apparait grand-numero" data-info-cle><span class="projecteur" data-effet="ouverture-contact" aria-hidden="true"></span><a href="tel:${k.telephoneLien}">${k.telephone}</a></p>
      <p class="ouv-apparait ouv-contact-email"><span class="visuellement-cache">${c.t('commun.emailLibelle')} : </span><span class="email-texte">${k.email}</span></p>
      <p class="ouv-apparait masque-ecran-bas">${c.t('contact.texte')}</p>
      <p class="ouv-apparait ouv-actions"><a class="bouton" href="#devis" data-action-principale>${c.t('contact.action')}</a></p>
    </div>
    ${c.media({ nom: 'piste-jallots', alt: c.s('contact.photoAlt'), cadrage: '50% 40%', priorite: true, classe: 'ouv-contact-media', sizes: '(max-width: 760px) 100vw, 40vw', attrs: 'data-iris-centre data-fx="zoom"' })}
  </div>
</section>

<section class="fpe devis" id="devis" data-module="formulaire-par-etapes" aria-labelledby="titre-devis">
  <div class="fpe__cadre conteneur">
    <div class="fpe__tete">
      <p class="surtitre">${c.t(D + 'surtitre')}</p>
      <h2 class="fpe__h2" id="titre-devis" data-anime="lignes">${c.t(D + 'titre1')} <em>${c.t(D + 'titre2')}</em></h2>
      <p class="fpe__intro" data-anime>${c.t(D + 'intro')}</p>
      <p class="fpe__note">${c.t(D + 'note')}</p>
      <div class="devis-eq" aria-hidden="true" data-boucle-css data-visuel>${Array.from({ length: 18 }, () => html`<span data-effet="egaliseur"></span>`)}</div>
    </div>
    <div class="fpe__carton">
      <form class="fpe__form" action="#" method="post" novalidate>
        <div class="fpe__progression">
          <ol class="fpe__reperes" aria-label="Progression"></ol>
          <div class="fpe__barre" aria-hidden="true"><span></span></div>
          <p class="fpe__etat" aria-live="polite"></p>
        </div>
        <fieldset class="fpe__etape" data-etape="${c.s(D + 'e1')}">
          <legend class="fpe__legende"><h3 class="fpe__titre">${c.t(D + 'e1q')}</h3></legend>
          <div class="fpe__groupe fpe__cartes" data-libelle="${c.s(D + 'e1')}">
            ${carte('mariage', 'alliances')}${carte('anniversaire', 'particuliers')}${carte('entreprise', 'entreprises')}${carte('collectivite', 'collectivites')}${carte('theme', 'projecteur')}${carte('autre', 'bulle')}
          </div>
        </fieldset>
        <fieldset class="fpe__etape" data-etape="${c.s(D + 'e2')}">
          <legend class="fpe__legende"><h3 class="fpe__titre">${c.t(D + 'e2q')}</h3></legend>
          <div class="fpe__grille">
            <div class="fpe__champ"><label for="dv-date">${c.t(D + 'date')} <i aria-hidden="true">*</i></label><input id="dv-date" name="date" type="date" required></div>
            <div class="fpe__champ"><label for="dv-invites">${c.t(D + 'invites')}</label><input id="dv-invites" name="invites" type="number" min="1" max="2000" inputmode="numeric"></div>
          </div>
          <div class="fpe__champ"><label for="dv-lieu">${c.t(D + 'lieu')} <i aria-hidden="true">*</i></label><input id="dv-lieu" name="lieu" required aria-describedby="dv-lieu-aide"><p class="fpe__aide" id="dv-lieu-aide">${c.t(D + 'lieuAide')}</p></div>
        </fieldset>
        <fieldset class="fpe__etape" data-etape="${c.s(D + 'e3')}">
          <legend class="fpe__legende"><h3 class="fpe__titre">${c.t(D + 'e3q')}</h3></legend>
          <fieldset class="fpe__groupe" data-libelle="${c.s(D + 'e3')}">
            <legend class="visuellement-cache">${c.t(D + 'e3q')}</legend>
            <div class="fpe__puces">
              ${c.donnees.prestations.map((p) => html`<label class="fpe__puce"><input type="checkbox" name="prestations" value="${p.cle}"><span class="fpe__choix-texte">${p.titre}</span></label>`)}
              <label class="fpe__puce"><input type="checkbox" name="prestations" value="location"><span class="fpe__choix-texte">${c.t(D + 'location')}</span></label>
            </div>
          </fieldset>
          <div class="fpe__champ"><label for="dv-message">${c.t(D + 'message')}</label><textarea id="dv-message" name="message" rows="4" placeholder="${c.s(D + 'messagePh')}"></textarea></div>
        </fieldset>
        <fieldset class="fpe__etape" data-etape="${c.s(D + 'e4')}">
          <legend class="fpe__legende"><h3 class="fpe__titre">${c.t(D + 'e4q')}</h3></legend>
          <div class="fpe__grille">
            <div class="fpe__champ"><label for="dv-prenom">${c.t(D + 'prenom')} <i aria-hidden="true">*</i></label><input id="dv-prenom" name="prenom" autocomplete="given-name" required></div>
            <div class="fpe__champ"><label for="dv-nom">${c.t(D + 'nom')} <i aria-hidden="true">*</i></label><input id="dv-nom" name="nom" autocomplete="family-name" required></div>
            <div class="fpe__champ"><label for="dv-email">${c.t(D + 'email')} <i aria-hidden="true">*</i></label><input id="dv-email" name="email" type="email" autocomplete="email" required></div>
            <div class="fpe__champ"><label for="dv-tel">${c.t(D + 'tel')}</label><input id="dv-tel" name="tel" type="tel" inputmode="tel" autocomplete="tel" pattern="[0-9 +().\\-]{8,20}"></div>
          </div>
          <label class="fpe__case"><input type="checkbox" name="accord" value="oui" required data-libelle="Accord" data-hors-recap><span class="fpe__choix-texte">${c.t(D + 'accord')} <i aria-hidden="true">*</i></span></label>
          <p class="fpe__aide">${c.t(D + 'obligatoires')}</p>
          <p class="mention-donnees">${c.t(D + 'donnees')}</p>
        </fieldset>
        <fieldset class="fpe__etape" data-etape="${c.s(D + 'recap')}" data-recap>
          <legend class="fpe__legende"><h3 class="fpe__titre">${c.t(D + 'recapq')}</h3></legend>
          <div class="fpe__recap"><p>${c.t(D + 'recap')}</p></div>
        </fieldset>
        <div class="fpe__nav">
          <button class="fpe__bouton fpe__bouton--ligne" type="button" data-precedent>${c.t(D + 'retour')}</button>
          <button class="fpe__bouton" type="button" data-suivant data-retour="${c.s(D + 'revenir')}">${c.t(D + 'continuer')}</button>
          <button class="fpe__bouton" type="submit">${c.t(D + 'envoyer')}</button>
        </div>
      </form>
      <div class="fpe__fin" hidden>
        <svg class="fpe__coche" viewBox="0 0 64 64" aria-hidden="true"><circle cx="32" cy="32" r="28"/><path d="M20 33l8 8 16-17"/></svg>
        <h3>${c.t(D + 'merci')}</h3>
        <p data-resume></p>
        <p>${c.t(D + 'simule')}</p>
        <div class="fpe__fin-actions"><button class="fpe__bouton fpe__bouton--ligne" type="button" data-recommencer>${c.t(D + 'nouvelle')}</button></div>
      </div>
    </div>
  </div>
</section>

<section class="joindre theme-champagne" id="joindre" aria-labelledby="titre-joindre">
  <div class="conteneur">
    <h2 id="titre-joindre" data-anime="lignes">${c.t('contact.autres.titre')}</h2>
    <ul class="joindre-liste" data-anime="cascade" data-visuel>
      <li>${icone('telephone', 'joindre-icone')}<h3>${c.t('contact.autres.telephone')}</h3><p><a href="tel:${k.telephoneLien}">${k.telephone}</a></p></li>
      <li>${icone('courriel', 'joindre-icone')}<h3>${c.t('contact.autres.email')}</h3><p class="email-texte">${k.email}</p></li>
      <li>${icone('bulle', 'joindre-icone')}<h3>${c.t('contact.autres.facebook')}</h3><p><a href="${k.facebook}" target="_blank" rel="noopener" aria-label="${c.s('commun.facebook')}">facebook.com/soeventsanimation</a></p></li>
      <li>${icone('lieu', 'joindre-icone')}<h3>${c.t('contact.autres.adresse')}</h3><p>${k.adresse}</p></li>
    </ul>
    <p class="joindre-zone" data-anime>${c.t('contact.zone')}</p>
  </div>
</section>
`;
};
