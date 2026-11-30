/* Parcours propres à SO Events Animation : filtres et visionneuse des réalisations, nuancier de l'accueil,
   playlist des mariés, demande de devis préremplie par l'adresse (date, événement, prestation). */
export default async function ({ contexte, attendrePret, attendre, BASE, R, T }) {
  const { ctx, page } = await contexte({ taille: T('1366×768') });
  try {
    /* Filtres : le compte suit les photos visibles, le filtre reste dans l'adresse. */
    await page.goto(BASE + '/realisations', { waitUntil: 'load' });
    await attendrePret(page);
    await page.click('[data-filtre="mariages"]');
    await attendre(500);
    const f = await page.evaluate(() => ({
      visibles: [...document.querySelectorAll('.real-item')].filter((i) => !i.hidden).length,
      attendues: [...document.querySelectorAll('.real-item[data-categorie="mariages"]')].length,
      compte: document.querySelector('[data-compte]').textContent,
      adresse: location.search,
    }));
    if (f.visibles !== f.attendues) R.echec('filtres', `${f.visibles} photos visibles au lieu de ${f.attendues}`, { page: '/realisations' });
    if (!f.compte.includes(String(f.attendues))) R.echec('filtres', `compte « ${f.compte} » faux`, { page: '/realisations' });
    if (!f.adresse.includes('filtre=mariages')) R.echec('filtres', 'filtre absent de l’adresse', { page: '/realisations' });
    /* Visionneuse : ouverture, flèche, Échap, focus rendu. */
    await page.click('.real-item:not([hidden]) .real-lien');
    await attendre(400);
    const ouverte = await page.evaluate(() => !document.querySelector('.visionneuse').hidden && document.activeElement.classList.contains('visionneuse-fermer'));
    if (!ouverte) R.echec('visionneuse', 'ne s’ouvre pas ou le focus n’y va pas', { page: '/realisations' });
    const avant = await page.evaluate(() => document.querySelector('.visionneuse-legende').textContent);
    await page.keyboard.press('ArrowRight'); await attendre(200);
    const apres = await page.evaluate(() => document.querySelector('.visionneuse-legende').textContent);
    if (avant === apres) R.echec('visionneuse', 'la flèche droite ne change pas de photo', { page: '/realisations' });
    await page.keyboard.press('Escape'); await attendre(200);
    if (!(await page.evaluate(() => document.querySelector('.visionneuse').hidden))) R.echec('visionneuse', 'Échap ne ferme pas', { page: '/realisations' });

    /* Devis prérempli par l'adresse. */
    await page.goto(BASE + '/contact?date=2027-06-12&evenement=mariage&prestation=photobooth#devis', { waitUntil: 'load' });
    await attendrePret(page);
    const d = await page.evaluate(() => ({
      date: document.querySelector('.fpe input[name="date"]').value,
      ev: document.querySelector('.fpe input[name="evenement"][value="mariage"]').checked,
      pr: document.querySelector('.fpe input[name="prestations"][value="photobooth"]').checked,
    }));
    if (d.date !== '2027-06-12' || !d.ev || !d.pr) R.echec('devis', `préremplissage incomplet ${JSON.stringify(d)}`, { page: '/contact' });

    /* Playlist : le récapitulatif suit les styles choisis, l'envoi simulé l'annonce. */
    await page.goto(BASE + '/mariages#playlist', { waitUntil: 'load' });
    await attendrePret(page);
    await page.locator('.puce input').nth(0).check({ force: true });
    await page.locator('.puce input').nth(3).check({ force: true });
    await attendre(200);
    const recap = await page.evaluate(() => document.querySelector('[data-recap-styles]').textContent);
    if (!recap.includes('2')) R.echec('playlist', `récapitulatif « ${recap} » au lieu de 2 styles`, { page: '/mariages' });
    await page.click('.playlist-form [type="submit"]'); await attendre(300);
    if (await page.evaluate(() => document.querySelector('[data-message-playlist]').hidden)) R.echec('playlist', 'aucun message après l’envoi simulé', { page: '/mariages' });
  } finally { await ctx.close(); }
}
