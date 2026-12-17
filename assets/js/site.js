/* Au Pied de l'Arc-en-Ciel : effets propres au projet. Le socle gère ouverture, voile, en-tête, menu, boucles et
   bibliothèque d'effets. Chaque effet propre porte data-effet="nom-du-plan". */
import { demarrer, boucle, etat, versObjet, quand } from './socle/index.js?v=2';

const gsap = window.gsap;
const ST = window.ScrollTrigger;
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const telephone = () => window.matchMedia('(max-width: 760px)').matches;

/* ---------- Le moment : le tour de la ferme ---------- */
function tourFerme() {
  const sec = $('[data-moment]');
  if (!sec || !ST) return;
  const svg = $('.tour-svg', sec), chemin = $('#tour-chemin', sec), groupePas = $('.tour-pas', sec);
  const trace = $('.tour-chemin-trace', sec);
  const haltes = $$('.halte', sec), fiches = $$('.tour-fiche', sec), compteur = $('[data-halte-n]', sec);
  const n = haltes.length;
  const L = chemin.getTotalLength();
  /* Table de points (une fois) : position et direction le long du chemin. */
  const M = 240, table = [];
  for (let i = 0; i <= M; i++) { const p = chemin.getPointAtLength((L * i) / M); table.push([p.x, p.y]); }
  const point = (l) => { const f = Math.max(0, Math.min(1, l / L)) * M, i = Math.min(M - 1, Math.floor(f)), t = f - i; return [table[i][0] + (table[i + 1][0] - table[i][0]) * t, table[i][1] + (table[i + 1][1] - table[i][1]) * t]; };
  /* Longueur de chaque halte : point du chemin le plus proche. */
  const Lh = haltes.map((h) => {
    const m = h.getAttribute('transform').match(/translate\(([-\d.]+) ([-\d.]+)\)/); const hx = +m[1], hy = +m[2];
    let best = 0, d0 = Infinity;
    table.forEach(([x, y], i) => { const d = (x - hx) ** 2 + (y - hy) ** 2; if (d < d0) { d0 = d; best = i; } });
    return (best / M) * L;
  });
  /* Empreintes de bottes, gauche et droite, tous les 22 unités. */
  const pas = [], ns = 'http://www.w3.org/2000/svg', ecart = 22;
  for (let l = 14, k = 0; l < L - 6; l += ecart, k++) {
    const [x1, y1] = point(l), [x2, y2] = point(l + 2);
    const ang = Math.atan2(y2 - y1, x2 - x1), cote = k % 2 ? 1 : -1;
    const ox = Math.cos(ang + Math.PI / 2) * 7 * cote, oy = Math.sin(ang + Math.PI / 2) * 7 * cote;
    const g = document.createElementNS(ns, 'g');
    g.setAttribute('transform', `translate(${(x1 + ox).toFixed(1)} ${(y1 + oy).toFixed(1)}) rotate(${((ang * 180) / Math.PI + 90).toFixed(1)})`);
    const u = document.createElementNS(ns, 'use');
    u.setAttribute('href', '#botte'); u.setAttribute('x', '-7'); u.setAttribute('y', '-11'); u.setAttribute('width', '14'); u.setAttribute('height', '22');
    u.setAttribute('class', 'pas');
    g.appendChild(u); groupePas.appendChild(g); pas.push({ l, el: u });
  }
  let poses = 0, actif = -1, vb = null;
  const total = n - 1 + 0.45;
  const ease = (t) => t * t * (3 - 2 * t);
  function maj(p) {
    const u = p * total, k = Math.min(n - 1, Math.floor(u)), f = u - k;
    const t = k >= n - 1 ? 0 : ease(Math.max(0, Math.min(1, (f - 0.45) / 0.55)));
    const l = k >= n - 1 ? Lh[n - 1] : Lh[k] + (Lh[k + 1] - Lh[k]) * t;
    /* Empreintes posées jusqu'à l. */
    let c = 0; while (c < pas.length && pas[c].l <= l) c++;
    if (c !== poses) { pas.forEach((s, i) => s.el.classList.toggle('pose', i < c)); poses = c; }
    trace.style.strokeDasharray = `${(l / L).toFixed(4)} 1`;
    const a = t > 0.55 ? k + 1 : k;
    haltes.forEach((h, i) => { h.classList.toggle('atteinte', Lh[i] <= l + 2); h.classList.toggle('courante', i === a); });
    if (a !== actif) {
      const secours = document.documentElement.classList.contains('secours');
      fiches.forEach((fi, i) => { fi.classList.toggle('actif', i === a); fi.inert = !secours && i !== a; });
      if (compteur) compteur.textContent = String(a + 1);
      actif = a;
    }
    /* Téléphone : la vue suit les bottes, cadrée à la forme de la carte. */
    if (telephone()) {
      const boite = svg.getBoundingClientRect();
      const ratio = boite.height / Math.max(1, boite.width);
      const w = 560, h = Math.min(700, w * ratio), [px, py] = point(l);
      const x = Math.max(0, Math.min(1000 - w, px - w / 2)), y = Math.max(0, Math.min(700 - h, py - h / 2));
      const nv = `${x.toFixed(1)} ${y.toFixed(1)} ${w} ${h.toFixed(1)}`;
      if (nv !== vb) { svg.setAttribute('viewBox', nv); svg.setAttribute('preserveAspectRatio', 'xMidYMid slice'); vb = nv; }
    } else if (vb) { svg.setAttribute('viewBox', '0 0 1000 700'); svg.setAttribute('preserveAspectRatio', 'xMidYMid meet'); vb = null; }
  }
  ST.create({ trigger: sec, start: 'top top', end: 'bottom bottom', onUpdate: (s) => maj(s.progress), onRefresh: (s) => maj(s.progress) });
  maj(0);
}

/* ---------- Petites animations ---------- */
function arcPeint(peint) {
  const arc = $('.hero-arc');
  if (!arc) return;
  if (peint) { arc.classList.add('peint'); return; }
  if (gsap) gsap.fromTo($$('path', arc), { strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: 0.7, stagger: 0.08, ease: 'power2.out', onComplete: () => arc.classList.add('peint') });
}

function archeRespire() {
  const img = $('.hero-media img');
  const plumes = $$('.plume');
  if (!img) return;
  /* Le premier écran bouge tout seul : la photo respire, deux plumes tombent en se balançant. */
  boucle(img.closest('.hero'), (dt, t) => {
    img.style.transform = `scale(${(1.03 + Math.sin(t * 0.6) * 0.025).toFixed(4)})`;
    plumes.forEach((p, i) => {
      const cyc = ((t * 0.08 + i * 0.37) % 1);
      const y = -40 + cyc * 260, x = Math.sin(t * 1.3 + i * 2) * 22;
      p.style.transform = `translate(${x.toFixed(1)}px, ${y.toFixed(1)}px) rotate(${(Math.sin(t * 1.3 + i * 2) * 28).toFixed(1)}deg)`;
      p.style.opacity = String(cyc < 0.1 ? cyc * 10 : cyc > 0.85 ? (1 - cyc) / 0.15 : 1);
    });
  });
}

/* Polaroïds : chaque colonne glisse à sa vitesse pendant le défilement (propriété translate, distincte du transform
   de la cascade et de l'inclinaison au survol). */
function polaroids() {
  if (!gsap || !ST) return;
  $$('.faire-grille, .faire-page-grille').forEach((grille) => {
    const cols = telephone() ? 2 : (grille.classList.contains('faire-grille') ? 3 : 2);
    const amplitude = [[18, -14], [46, -38], [8, -26]];
    $$('[data-effet="polaroids"]', grille).forEach((el, i) => {
      const [a, b] = amplitude[i % cols];
      gsap.fromTo(el, { '--py': a }, { '--py': b, ease: 'none', scrollTrigger: { trigger: grille, start: 'top bottom', end: 'bottom top', scrub: 0.6 } });
    });
  });
}

function laitBaisse() {
  const b = $('[data-effet="lait-baisse"]');
  if (!b || !gsap || !ST) return;
  gsap.fromTo(b, { '--lait': 1 }, { '--lait': 0.18, ease: 'none', scrollTrigger: { trigger: b.closest('section'), start: 'top 70%', end: 'bottom 40%', scrub: 0.6 } });
}

function signature() {
  const s = $('[data-effet="signature"]');
  if (!s || !ST) return;
  let fait = false;
  ST.create({ trigger: s.closest('section'), start: 'top 55%', onEnter: () => { if (!fait) { fait = true; s.classList.add('ecrite'); } } });
}

function guillemets() {
  const g = $$('[data-effet="guillemets"]');
  if (!g.length || !ST) return;
  let fait = false;
  ST.create({ trigger: g[0].closest('section'), start: 'top 70%', onEnter: () => { if (fait) return; fait = true; g.forEach((el, i) => setTimeout(() => el.classList.add('trace'), 250 + i * 220)); } });
}

function compteursAnimaux() {
  const liste = $('[data-effet="compteurs-animaux"]');
  if (!liste || !gsap || !ST) return;
  const cases = $$('li', liste);
  gsap.fromTo(cases, { y: 40, rotate: (i) => (i % 2 ? 2 : -2) }, { y: 0, rotate: 0, stagger: 0.08, ease: 'none', scrollTrigger: { trigger: liste.closest('section'), start: 'top 85%', end: 'top 35%', scrub: 0.8 } });
}


/* ---------- Pages intérieures ---------- */
function unefois(section, fn, debut = 'top 70%') {
  if (!section || !ST) return;
  let fait = false;
  ST.create({ trigger: section, start: debut, onEnter: () => { if (!fait) { fait = true; fn(); } } });
}
function douzeEmpreintes() {
  const zone = $('[data-effet="douze-empreintes"]');
  if (!zone) return;
  const n = $('[data-douze-n]', zone), pas = $$('.pas-douze', zone);
  const h = document.documentElement;
  if (!h.classList.contains('secours') && h.dataset.arrivee !== 'retour' && n) n.textContent = '0';
  unefois(zone.closest('section'), () => pas.forEach((p, i) => setTimeout(() => { p.classList.add('pose'); if (n) n.textContent = String(i + 1); }, 150 + i * 150)), 'top 60%');
}
function badgeDouze() {
  const b = $('[data-effet="badge-douze"]');
  if (!b) return;
  /* La pastille se balance doucement : le premier écran bouge tout seul. */
  boucle(b, (dt, t) => { b.style.transform = `rotate(${(Math.sin(t * 1.1) * 7).toFixed(2)}deg) scale(${(1 + Math.sin(t * 2.2) * 0.025).toFixed(3)})`; });
}
function prixTampon() {
  const p = $('[data-effet="prix-tampon"]');
  if (!p || !gsap || !ST) return;
  const span = $('span', p);
  gsap.fromTo(span, { rotate: 0, y: 0 }, { rotate: -6, y: 24, ease: 'none', scrollTrigger: { trigger: p.closest('section'), start: 'top top', end: 'bottom top', scrub: 0.5 } });
  boucle(p, (dt, t) => { span.style.scale = String((1 + Math.sin(t * 1.6) * 0.03).toFixed(3)); });
}
function friseFerme() {
  const f = $('[data-effet="frise-ferme"]');
  if (!f || !gsap || !ST) return;
  gsap.fromTo($('.frise-trait', f), { scaleX: 0 }, { scaleX: 1, ease: 'none', scrollTrigger: { trigger: f, start: 'top 80%', end: 'top 30%', scrub: 0.6 } });
}
function buenoBoite() {
  const b = $('[data-effet="bueno-boite"]');
  if (!b || !gsap || !ST) return;
  gsap.fromTo($('.bueno-photo', b), { rotate: -3, y: 40 }, { rotate: 2, y: -20, ease: 'none', scrollTrigger: { trigger: b.closest('section'), start: 'top bottom', end: 'bottom top', scrub: 0.8 } });
}
function lieuxGlissent() {
  const piste = $('[data-effet="lieux-glissent"]');
  if (!piste || !gsap || !ST || telephone()) return;
  piste.classList.add('glisse');
  gsap.fromTo(piste, { x: 0 }, { x: () => -Math.max(0, piste.scrollWidth - window.innerWidth + 40), ease: 'none', scrollTrigger: { trigger: piste.closest('section'), start: 'top 80%', end: 'bottom 20%', scrub: 0.6, invalidateOnRefresh: true } });
}
function traceAcces() {
  const svg = $('[data-effet="trace-acces"]');
  if (!svg) return;
  unefois(svg.closest('section'), () => $('.acces-trajet', svg).classList.add('trace'), 'top 65%');
}
function choixActivite() {
  $$('[data-choix-activite]').forEach((a) => a.addEventListener('click', () => { const s = $('#f-activite'); if (s) s.value = a.dataset.choixActivite; }));
}
function copierIban() {
  const b = $('[data-copier-iban]');
  if (!b) return;
  b.addEventListener('click', async () => {
    const iban = ($('[data-iban]') || {}).textContent || '';
    try { await navigator.clipboard.writeText(iban.replace(/\s/g, ' ')); } catch {}
    const avant = b.textContent; b.textContent = b.dataset.copie; b.classList.add('copie');
    setTimeout(() => { b.textContent = avant; b.classList.remove('copie'); }, 2200);
  });
}

/* États de départ en CSS (classe .peint, .ecrite, .trace) : rien d'autre à rétablir au retour arrière. */
function etatFinalProjet() {
  arcPeint(true);
  $$('[data-effet="signature"]').forEach((s) => s.classList.add('ecrite'));
  $$('[data-effet="guillemets"]').forEach((s) => s.classList.add('trace'));
  $$('.pas-douze').forEach((p) => p.classList.add('pose'));
  $$('[data-douze-n]').forEach((n) => { n.textContent = '12'; });
  $$('.acces-trajet').forEach((t) => t.classList.add('trace'));
}

demarrer({
  preparer() {
    try { tourFerme(); } catch (e) { console.error('[tour]', e); }
    archeRespire(); polaroids(); laitBaisse(); signature(); guillemets(); compteursAnimaux();
    douzeEmpreintes(); badgeDouze(); prixTampon(); friseFerme(); buenoBoite(); lieuxGlissent(); traceAcces(); copierIban(); choixActivite();
  },
  /* Intro : l'arc-en-ciel se peint bande par bande, le nom apparaît à son pied, puis l'arc glisse vers la page. */
  jouer() {
    if (!gsap) return null;
    const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });
    const bandes = $$('.ouverture-logo .arc-bande');
    tl.fromTo(bandes, { strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: 0.5, stagger: 0.07, ease: 'power2.out' }, 0.05)
      .fromTo('.ouverture-nom', { y: 14, opacity: 0 }, { y: 0, opacity: 1, duration: 0.45 }, 0.45)
      .fromTo('.ouverture-ligne', { opacity: 0 }, { opacity: 1, duration: 0.35 }, 0.6)
      .to('.ouverture-nom, .ouverture-ligne', { opacity: 0, duration: 0.25 }, 1.0);
    const accueil = !!$('.hero-arc');
    let o = { a: 1.05 };
    if (accueil) {
      /* L'arc de l'intro a la même forme que celui de la page : il s'y pose exactement, à la bonne taille. */
      const r = $('.hero-arc').getBoundingClientRect().width / Math.max(1, $('.ouverture-logo').getBoundingClientRect().width);
      o = { a: 1.05, cible: '.hero-arc', echelleMin: r, echelleMax: r };
    }
    versObjet(tl, o);
    if (accueil) {
      tl.call(() => arcPeint(true), null, 1.56)
        .fromTo('.hero-ligne', { yPercent: 110, y: 0 }, { yPercent: 0, y: 0, duration: 0.8, stagger: 0.1 }, 1.6)
        .fromTo('.hero-sur, .hero-intro, .hero-actions, .hero-info', { y: 16, opacity: 0 }, { y: 0, opacity: 1, duration: 0.6, stagger: 0.08 }, 1.75)
        .call(() => document.documentElement.classList.add('hero-fini'), null, 2.4);
    }
    return tl;
  },
  etatFinal() {
    document.documentElement.classList.add('hero-fini');
    if (gsap) gsap.set('.hero-ligne, .hero-sur, .hero-intro, .hero-actions, .hero-info', { clearProps: 'transform,opacity' });
    etatFinalProjet();
  },
  arrivee() {
    document.documentElement.classList.add('hero-fini');
    if (!gsap || !$('.hero-ligne')) return;
    arcPeint(false);
    gsap.fromTo('.hero-ligne', { yPercent: 110, y: 0 }, { yPercent: 0, y: 0, duration: 0.8, stagger: 0.1, ease: 'power3.out', delay: 0.15 });
    gsap.fromTo('.hero-sur, .hero-intro, .hero-actions, .hero-info', { y: 16, opacity: 0 }, { y: 0, opacity: 1, duration: 0.6, stagger: 0.08, delay: 0.3 });
  },
});
