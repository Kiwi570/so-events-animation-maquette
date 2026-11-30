/* Effets propres à SO Events Animation (direction « La salle s'allume »).
   Le socle gère l'ouverture, le voile, l'en-tête, le menu, les boucles, les mesures et la bibliothèque d'effets.
   Effets du plan (data-effet) : allumage, facettes, nuancier, egaliseur, deroule, playlist,
   ouverture-prestations, ouverture-mariages, ouverture-realisations, ouverture-contact. */
import { demarrer, boucle, versObjet, partir, quand } from './socle/index.js?v=2';
import { init as initFormulaire } from './modules/formulaire-par-etapes.js?v=2';

const gsap = window.gsap;
const ST = window.ScrollTrigger;
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];

/* ---------- Reflets de boule à facettes (canvas) ---------- */
function facettes() {
  $$('[data-facettes]').forEach((cv) => {
    const ctx = cv.getContext('2d');
    const ouverture = cv.dataset.facettes === 'ouverture';
    const N = ouverture ? 90 : 90;
    const couleurs = ['255,255,255', '255,107,181', '127,230,238', '255,255,255'];
    const pts = Array.from({ length: N }, (_, i) => ({
      a: (i / N) * Math.PI * 2 + (i % 7) * 0.4, r: 0.25 + ((i * 37) % 100) / 100 * 0.95,
      v: (ouverture ? 0.12 : 0.05) + ((i * 13) % 10) / 100, t: (i * 0.71) % 6.28, c: couleurs[i % couleurs.length], s: (ouverture ? 2.6 : 1.6) + (i % 4) * (ouverture ? 1.4 : 0.9),
    }));
    let W = 0, H = 0, dpr = 1, centre = { x: 0.82, y: -0.05 };
    const mesurer = () => {
      dpr = Math.min(window.devicePixelRatio || 1, window.innerWidth < 761 ? 1 : 1.25);
      W = cv.clientWidth; H = cv.clientHeight;
      cv.width = Math.round(W * dpr); cv.height = Math.round(H * dpr);
      const b = ouverture ? $('.boule') : null;
      if (b) { const r = b.getBoundingClientRect(), p = cv.getBoundingClientRect(); centre = { x: (r.left + r.width / 2 - p.left) / W, y: (r.top + r.height / 2 - p.top) / H }; }
    };
    new ResizeObserver(mesurer).observe(cv);
    mesurer();
    let vitesse = 0, dernierY = window.scrollY;
    boucle(cv, (dt, t) => {
      const y = window.scrollY; vitesse += ((y - dernierY) * 0.002 - vitesse) * 0.2; dernierY = y;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, W, H);
      const cx = centre.x * W, cy = centre.y * H, R = Math.max(W, H);
      for (const p of pts) {
        p.a += (p.v + vitesse) * dt;
        const x = cx + Math.cos(p.a) * p.r * R * 0.9, yy = cy + Math.sin(p.a) * p.r * R * 0.45 + p.r * H * 0.25;
        if (x < -10 || x > W + 10 || yy < -10 || yy > H + 10) continue;
        const al = 0.2 + 0.5 * (0.5 + 0.5 * Math.sin(t * 1.7 + p.t));
        ctx.fillStyle = `rgba(${p.c},${al.toFixed(3)})`;
        ctx.beginPath(); ctx.ellipse(x, yy, p.s * 1.6, p.s, p.a, 0, Math.PI * 2); ctx.fill();
      }
    });
  });
}

/* ---------- Nuancier : la même salle change de couleur au défilement ---------- */
function nuancier() {
  const sec = $('.nuancier'); if (!sec || !gsap || !ST) return;
  const pile = $('.nuancier-pile', sec), figs = $$('.nuance', pile), boutons = $$('[data-nuance]', sec);
  const teintes = boutons.map((b) => getComputedStyle(b).getPropertyValue('--teinte').trim());
  let cur = 0, z = 2;
  figs.forEach((f, i) => gsap.set(f, { clipPath: i ? 'inset(100% 0% 0% 0%)' : 'inset(0% 0% 0% 0%)', zIndex: i ? 0 : 1 }));
  const choisir = (i, instant) => {
    if (i === cur) return;
    cur = i;
    boutons.forEach((b, k) => b.setAttribute('aria-pressed', String(k === i)));
    const leg = $('[data-nuance-legende]', sec); if (leg) leg.textContent = boutons[i].dataset.legende;
    pile.style.setProperty('--teinte', teintes[i]);
    gsap.killTweensOf(figs[i]);
    gsap.set(figs[i], { zIndex: ++z });
    if (instant) gsap.set(figs[i], { clipPath: 'inset(0% 0% 0% 0%)' });
    else gsap.fromTo(figs[i], { clipPath: 'inset(100% 0% 0% 0%)' }, { clipPath: 'inset(0% 0% 0% 0%)', duration: 0.9, ease: 'power3.inOut' });
  };
  const st = ST.create({
    trigger: sec, start: 'top top', end: 'bottom bottom',
    onUpdate: (s) => choisir(Math.min(figs.length - 1, Math.floor(s.progress * figs.length * 0.999))),
    onRefresh: (s) => choisir(Math.min(figs.length - 1, Math.floor(s.progress * figs.length * 0.999)), true),
  });
  boutons.forEach((b, i) => b.addEventListener('click', () => {
    choisir(i);
    const y = st.start + ((i + 0.5) / figs.length) * (st.end - st.start);
    window.scrollTo({ top: y, behavior: 'smooth' });
  }));
}

/* ---------- Déroulé du mariage : un point de lumière descend la frise ---------- */
function deroule() {
  const f = $('.deroule'); if (!f || !gsap || !ST) return;
  const point = $('.deroule-point', f), etapes = $$('.deroule-etape', f);
  gsap.fromTo(point, { top: '0%' }, { top: '100%', ease: 'none', scrollTrigger: { trigger: $('.deroule-liste', f), start: 'top 65%', end: 'bottom 65%', scrub: 0.4 } });
  etapes.forEach((e) => ST.create({ trigger: e, start: 'top 68%', end: 'bottom 30%', toggleClass: { targets: e, className: 'est-allumee' } }));
}

/* ---------- Playlist des mariés : égaliseur qui suit les styles choisis ---------- */
function playlist() {
  const zone = $('.playlist'); if (!zone) return;
  const cases = $$('input[name="style"]', zone), barres = $$('.playlist-eq span', zone), recap = $('[data-recap-styles]', zone);
  const form = $('form', zone), msg = $('[data-message-playlist]', zone);
  const maj = () => {
    const n = cases.filter((c) => c.checked).length;
    cases.forEach((c, i) => barres[i] && barres[i].classList.toggle('est-choisi', c.checked));
    zone.style.setProperty('--energie', String(Math.min(1, 0.25 + n / 6)));
    if (recap) recap.textContent = n ? recap.dataset.modele.replace('{n}', n) : recap.dataset.vide;
  };
  cases.forEach((c) => c.addEventListener('change', maj));
  maj();
  form && form.addEventListener('submit', (e) => {
    e.preventDefault();
    if (!cases.some((c) => c.checked)) { recap && recap.focus(); return; }
    const b = form.querySelector('[type="submit"]'); b.disabled = true;
    msg.hidden = false; msg.focus();
    setTimeout(() => { b.disabled = false; }, 1500);
  });
}

/* ---------- Galerie des réalisations : filtres dans l'adresse, visionneuse ---------- */
function galerie() {
  const g = $('.galerie-real'); if (!g) return;
  const items = $$('.real-item', g), filtres = $$('[data-filtre]'), compte = $('[data-compte]');
  const appliquer = (f, pousser) => {
    filtres.forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.filtre === f)));
    let n = 0;
    items.forEach((it) => { const ok = f === 'tout' || it.dataset.categorie === f; it.hidden = !ok; if (ok) n++; });
    if (compte) compte.textContent = compte.dataset.modele.replace('{n}', n);
    if (pousser) { const u = new URL(location.href); if (f === 'tout') u.searchParams.delete('filtre'); else u.searchParams.set('filtre', f); history.replaceState(history.state, '', u); }
    if (gsap) gsap.fromTo(items.filter((i) => !i.hidden), { opacity: 0, y: 14 }, { opacity: 1, y: 0, duration: 0.45, stagger: 0.04, ease: 'power2.out', clearProps: 'transform,opacity' });
    if (ST) ST.refresh();
  };
  filtres.forEach((b) => b.addEventListener('click', () => appliquer(b.dataset.filtre, true)));
  const depart = new URLSearchParams(location.search).get('filtre');
  if (depart && filtres.some((b) => b.dataset.filtre === depart)) appliquer(depart, false);

  /* Visionneuse : dialogue accessible, flèches, glissement, Échap, lien direct #photo-… */
  const v = $('.visionneuse'); if (!v) return;
  let img = null; const leg = $('.visionneuse-legende', v);
  let i = 0, retour = null;
  const visibles = () => items.filter((it) => !it.hidden);
  const montrer = (k) => {
    const liste = visibles(); i = (k + liste.length) % liste.length;
    const it = liste[i], src = $('img', it);
    if (!img) { img = document.createElement('img'); v.prepend(img); }
    img.src = src.currentSrc || src.src; img.alt = src.alt; leg.textContent = it.dataset.titre;
    history.replaceState(history.state, '', '#' + it.id);
  };
  const ouvrir = (it) => {
    retour = document.activeElement;
    v.hidden = false; document.documentElement.classList.add('defilement-bloque');
    montrer(visibles().indexOf(it));
    $('.visionneuse-fermer', v).focus();
  };
  const fermer = () => {
    v.hidden = true; document.documentElement.classList.remove('defilement-bloque');
    history.replaceState(history.state, '', location.pathname + location.search);
    retour && retour.focus();
  };
  items.forEach((it) => $('.real-lien', it).addEventListener('click', (e) => { e.preventDefault(); e.stopPropagation(); ouvrir(it); }));
  $('.visionneuse-fermer', v).addEventListener('click', fermer);
  $('.visionneuse-prec', v).addEventListener('click', () => montrer(i - 1));
  $('.visionneuse-suiv', v).addEventListener('click', () => montrer(i + 1));
  v.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') fermer();
    else if (e.key === 'ArrowLeft') montrer(i - 1);
    else if (e.key === 'ArrowRight') montrer(i + 1);
    else if (e.key === 'Tab') {
      const f = $$('button', v); const pr = f[0], de = f[f.length - 1];
      if (e.shiftKey && document.activeElement === pr) { e.preventDefault(); de.focus(); }
      else if (!e.shiftKey && document.activeElement === de) { e.preventDefault(); pr.focus(); }
    }
  });
  let x0 = null;
  v.addEventListener('touchstart', (e) => { x0 = e.touches[0].clientX; }, { passive: true });
  v.addEventListener('touchend', (e) => { if (x0 == null) return; const dx = e.changedTouches[0].clientX - x0; if (Math.abs(dx) > 40) montrer(i + (dx < 0 ? 1 : -1)); x0 = null; });
  const h = location.hash.slice(1);
  if (h.startsWith('photo-')) { const it = document.getElementById(h); if (it) quand('pret', () => ouvrir(it)); }
}

/* ---------- Formulaires : demande de devis (module), date de l'appel final ---------- */
function formulaires() {
  $$('[data-appel-date]').forEach((f) => f.addEventListener('submit', (e) => {
    const d = f.querySelector('input').value; if (!d) return;
    e.preventDefault();
    const u = new URL(f.getAttribute('action'), location.href); u.searchParams.set('date', d); u.hash = 'devis';
    partir(u, f.dataset.libelle || 'Contact');
  }));
  const devis = $('.fpe');
  if (devis) {
    const p = new URLSearchParams(location.search);
    const date = p.get('date'); if (date && /^\d{4}-\d{2}-\d{2}$/.test(date)) { const ch = $('input[name="date"]', devis); if (ch) ch.value = date; }
    const ev = p.get('evenement'); if (ev) { const r = $(`input[name="evenement"][value="${CSS.escape(ev)}"]`, devis); if (r) r.checked = true; }
    const pr = p.get('prestation'); if (pr) { const r = $(`input[name="prestations"][value="${CSS.escape(pr)}"]`, devis); if (r) r.checked = true; }
    initFormulaire(devis, {});
    document.addEventListener('formulaire:envoye', () => { const fin = $('.fpe__fin', devis); if (fin) setTimeout(() => fin.scrollIntoView({ block: 'center' }), 600); });
  }
}

/* ---------- Ouvertures des pages : intro (jouer) et arrivée par le voile ---------- */
const O = {
  accueil: $('.ouv-accueil'), prestations: $('.ouv-prestations'), mariages: $('.ouv-mariages'),
  realisations: $('.ouv-realisations'), contact: $('.ouv-contact'), introuvable: $('.ouv-404'),
};
function ouverturePage(tl, t) {
  if (O.accueil) {
    tl.fromTo('.ouv-scene', { '--a': -5 }, { '--a': 130, duration: 1.25, ease: 'power2.inOut' }, t - 0.35)
      .fromTo('.faisceaux span', { opacity: 0, scaleY: 0.3 }, { opacity: 0.7, scaleY: 1, duration: 0.9, stagger: 0.06, ease: 'power2.out', clearProps: 'transform' }, t - 0.2)
      .fromTo('.ouv-sur', { opacity: 0, y: 12 }, { opacity: 1, y: 0, duration: 0.5 }, t)
      .fromTo('.ouv-accueil .ouv-ligne', { y: 0, yPercent: 140 }, { y: 0, yPercent: 0, duration: 0.85, stagger: 0.12, ease: 'power3.out' }, t + 0.05)
      .fromTo('.ouv-accueil .ouv-apparait', { opacity: 0, y: 16 }, { opacity: 1, y: 0, duration: 0.55, stagger: 0.08 }, t + 0.3);
  }
  const generique = (racine) => {
    tl.fromTo($$('.ouv-ligne', racine), { y: 0, yPercent: 140 }, { y: 0, yPercent: 0, duration: 0.85, stagger: 0.12, ease: 'power3.out' }, t)
      .fromTo($$('.ouv-sur, .ouv-apparait', racine), { opacity: 0, y: 14 }, { opacity: 1, y: 0, duration: 0.5, stagger: 0.07 }, t + 0.2);
  };
  if (O.prestations) {
    generique(O.prestations);
    tl.fromTo('.ouv-prestations .ouv-figure', { clipPath: 'inset(0% 0% 0% 100% round 18px)' }, { clipPath: 'inset(0% 0% 0% 0% round 18px)', duration: 1, ease: 'power3.inOut' }, t - 0.3);
  }
  if (O.mariages) {
    generique(O.mariages);
    tl.fromTo('.ouv-mariages .bandeau', { clipPath: 'inset(0% 50% 0% 50% round 18px)' }, { clipPath: 'inset(0% 14% 0% 14% round 18px)', duration: 1.1, ease: 'power3.inOut' }, t - 0.2);
  }
  if (O.realisations) {
    generique(O.realisations);
    tl.fromTo('.tirage', { opacity: 0, y: 60, rotate: 0 }, { opacity: 1, y: 0, rotate: (i) => [-7, 3, 9][i] || 0, duration: 0.9, stagger: 0.12, ease: 'back.out(1.4)' }, t - 0.1);
  }
  if (O.contact) generique(O.contact);
  if (O.introuvable) generique(O.introuvable);
  return tl;
}
function etatFinalOuverture() {
  if (!gsap) return;
  gsap.set('.ouv-scene', { '--a': 130 });
  gsap.set('.faisceaux span', { opacity: 0.7 });
  gsap.set('.ouv-ligne', { y: 0, yPercent: 0 });
  gsap.set('.ouv-sur, .ouv-apparait', { opacity: 1, y: 0 });
  gsap.set('.ouv-prestations .ouv-figure', { clipPath: 'inset(0% 0% 0% 0% round 18px)' });
  gsap.set('.ouv-mariages .bandeau', { clipPath: 'inset(0% 14% 0% 14% round 18px)' });
  gsap.set('.tirage', { opacity: 1, y: 0, rotate: (i) => [-7, 3, 9][i] || 0 });
}

/* Mouvements des ouvertures au défilement (ils comptent comme effet de la première section). */
function ouverturesAuDefilement() {
  if (!gsap || !ST) return;
  if (O.accueil) gsap.to('.ouv-scene .media', { yPercent: 8, ease: 'none', scrollTrigger: { trigger: O.accueil, start: 'top top', end: 'bottom top', scrub: true } });
  if (O.prestations) gsap.fromTo('.ouv-prestations .faisceau-balaye', { rotate: -18 }, { rotate: 14, ease: 'none', scrollTrigger: { trigger: O.prestations, start: 'top top', end: 'bottom top', scrub: true } });
  if (O.mariages) gsap.fromTo('.ouv-mariages .bandeau', { clipPath: 'inset(0% 14% 0% 14% round 18px)' }, { clipPath: 'inset(0% 0% 0% 0% round 0px)', ease: 'none', immediateRender: false, scrollTrigger: { trigger: '.ouv-mariages .bandeau', start: 'top 85%', end: 'bottom 60%', scrub: true } });
  if (O.realisations) gsap.to('.tirage', { y: (i) => [-40, -90, -20][i] || 0, rotate: (i) => [-12, 6, 15][i] || 0, ease: 'none', immediateRender: false, scrollTrigger: { trigger: O.realisations, start: 'top top', end: 'bottom top', scrub: true } });
}

demarrer({
  preparer() {
    facettes();
    nuancier();
    deroule();
    playlist();
    galerie();
    formulaires();
    ouverturesAuDefilement();
  },
  /* Intro (moins de 3 s) : le trait se dessine sous le logo, le logo glisse jusqu'à l'objet d'ouverture
     (la boule à facettes sur l'accueil) et le panneau s'ouvre en cercle depuis lui ; la salle s'allume. */
  jouer() {
    if (!gsap) return null;
    const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });
    tl.fromTo('.ouverture-trait', { scaleX: 0 }, { scaleX: 1, duration: 0.55 })
      .fromTo('.ouverture-ligne', { opacity: 0, y: 8 }, { opacity: 1, y: 0, duration: 0.4 }, 0.15)
      .to('.ouverture-ligne, .ouverture-trait', { opacity: 0, duration: 0.25 }, 0.8);
    versObjet(tl, { a: 0.85 });
    return ouverturePage(tl, 1.65);
  },
  etatFinal() { etatFinalOuverture(); },
  arrivee() {
    if (!gsap) return;
    ouverturePage(gsap.timeline({ defaults: { ease: 'power3.out' } }), 0.45);
  },
});
