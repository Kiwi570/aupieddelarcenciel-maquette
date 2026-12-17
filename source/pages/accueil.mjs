/* Accueil · direction « Le sentier ». Le moment (data-moment) : le tour de la ferme, empreintes de bottes sur le plan dessiné. */
import { html, brut } from '../../outils/gabarit.mjs';
import { ANIMAUX, SAISONS, anneau, herbe } from '../gabarits/icones.mjs';

export const page = { cle: 'accueil', fichier: 'index', imagePartage: 'ouverture-1280.webp' };

/* Plan dessiné de la ferme (viewBox 1000 × 700, pas à l'échelle). Positions des haltes sur le chemin. */
const HALTES = [
  { cle: 'entree', x: 90, y: 640, lx: 0, ly: 52 },
  { cle: 'pont', x: 232, y: 522, lx: 64, ly: 10 },
  { cle: 'chevres', x: 420, y: 380, lx: 0, ly: 56 },
  { cle: 'anes', x: 610, y: 500, lx: 0, ly: 56 },
  { cle: 'poneys', x: 835, y: 360, lx: 0, ly: 56 },
  { cle: 'cochons', x: 650, y: 170, lx: 0, ly: -38 },
];
const PHOTOS = ['halte-entree', 'halte-pont', 'halte-chevres', 'halte-anes', 'halte-poneys', 'halte-cochons'];
const CHEMIN = 'M 90 640 C 140 600 180 560 232 522 C 290 480 360 430 420 380 C 480 330 560 430 610 500 C 660 570 780 450 835 360 C 880 280 760 170 650 170';

function carte(c) {
  const t = (k) => c.s(`accueil.tour.carte.${k}`);
  const arbres = [[300, 210, 34], [352, 182, 40], [398, 226, 30], [330, 262, 36], [262, 250, 26], [420, 180, 24], [380, 290, 22]];
  return brut(`<svg class="tour-svg" viewBox="0 0 1000 700" preserveAspectRatio="xMidYMid meet" aria-hidden="true" focusable="false" data-audit-ignorer>
  <defs>
    <symbol id="botte" viewBox="-7 -11 14 22"><path d="M0-10c4 0 6 3 6 7 0 3-2 5-2 7H-4c0-2-2-4-2-7 0-4 2-7 6-7z"/><path d="M-3.6 6h7.2c.4 0 .6.3.6.7C4 9 2.4 10.5 0 10.5S-4 9-4.2 6.7c0-.4.2-.7.6-.7z"/></symbol>
  </defs>
  <rect class="carte-fond" x="0" y="0" width="1000" height="700" rx="28"/>
  <g class="carte-prairies">
    <rect x="715" y="240" width="250" height="235" rx="44"/>
    <rect x="535" y="455" width="160" height="125" rx="32"/>
    <rect x="455" y="250" width="132" height="96" rx="26"/>
    <rect x="575" y="88" width="160" height="124" rx="32"/>
  </g>
  <g class="carte-riviere"><path d="M -40 330 C 90 360 170 430 232 522 S 330 700 400 760"/><path class="riviere-reflet" d="M -40 330 C 90 360 170 430 232 522 S 330 700 400 760"/></g>
  <g class="carte-bois">${arbres.map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}"/>`).join('')}</g>
  <g class="carte-piquenique" transform="translate(318 618)"><rect x="-22" y="-8" width="44" height="10" rx="3"/><rect x="-26" y="6" width="10" height="5" rx="2"/><rect x="16" y="6" width="10" height="5" rx="2"/></g>
  <path class="tour-chemin" id="tour-chemin" d="${CHEMIN}"/>
  <path class="tour-chemin-trace" d="${CHEMIN}" pathLength="1"/>
  <g class="tour-pas"></g>
  <rect class="carte-pont" x="214" y="508" width="40" height="28" rx="4" transform="rotate(-38 232 522)"/>
  <g class="carte-etiquettes">
    <text x="70" y="375">${t('riviere')}</text>
    <text x="340" y="130">${t('bois')}</text>
    <text x="318" y="666">${t('piquenique')}</text>
  </g>
  ${HALTES.map((h, i) => `<g class="halte" data-i="${i}" transform="translate(${h.x} ${h.y})"><g class="halte-corps"><circle class="halte-anneau" r="34"/><circle class="halte-rond" r="22"/><text class="halte-num" y="8">${i + 1}</text></g><text class="halte-nom" x="${h.lx}" y="${h.ly}">${t(h.cle)}</text></g>`).join('')}
</svg>`);
}

export default (c) => html`
<section class="hero ecran" id="debut">
  <div class="hero-texte">
    <p class="surtitre hero-sur">${c.t('accueil.hero.surtitre')}</p>
    <h1 class="hero-titre"><span class="ligne-masque"><span class="hero-ligne">${c.t('accueil.hero.l1')}</span></span><span class="ligne-masque"><span class="hero-ligne"><em class="mot-accent">${c.t('accueil.hero.l2a')}</em>${c.t('accueil.hero.l2b')}</span></span><span class="ligne-masque"><span class="hero-ligne">${c.t('accueil.hero.l3')}</span></span></h1>
    <p class="hero-intro masque-ecran-bas">${c.t('accueil.hero.texte')}</p>
    <p class="hero-actions">
      ${c.lien('stages', { classe: 'bouton', texte: c.t('accueil.hero.action'), attrs: 'data-action-principale data-survol="magnetique"' })}
      <a class="lien-fleche masque-ecran-tres-bas" href="#tour" data-sans-transition>${c.t('accueil.hero.action2')}</a>
    </p>
    <p class="hero-info" data-info-cle><span class="pastille-12">12</span>${c.t('accueil.hero.info')}</p>
  </div>
  <div class="hero-visuel">
    <div class="arche">
      ${brut(anneau('hero-arc', 'data-effet="arc-peint"'))}
      ${c.media({ nom: 'ouverture', alt: c.s('accueil.hero.alt'), cadrage: '56% 40%', priorite: true, classe: 'hero-media', sizes: '(max-width: 760px) 80vw, 36vw', attrs: 'data-iris-centre data-effet="arche-respire"' })}
      <span class="plume plume--1" aria-hidden="true"></span><span class="plume plume--2" aria-hidden="true"></span><span class="plume plume--3" aria-hidden="true"></span>
    </div>
  </div>
  ${brut(herbe())}
</section>

<section class="tour" id="tour" data-moment data-scene data-entete-cache data-masque-barre aria-labelledby="tour-titre">
  <div class="tour-cadre" data-collant>
    <header class="tour-tete">
      <p class="surtitre">${c.t('accueil.tour.surtitre')}</p>
      <h2 id="tour-titre">${c.t('accueil.tour.titre')}</h2>
      <p class="tour-intro masque-ecran-bas">${c.t('accueil.tour.intro')}</p>
    </header>
    <div class="tour-carte" data-effet="tour-ferme">${carte(c)}</div>
    <p class="tour-compteur" aria-hidden="true"><span class="tour-compteur-mot">${c.t('accueil.tour.halte')}</span> <b data-halte-n>1</b> <span>${c.t('accueil.tour.sur')} 6</span></p>
    <ol class="tour-fiches">
      ${[1, 2, 3, 4, 5, 6].map((n) => html`<li class="tour-fiche${n === 1 ? ' actif' : ''}" data-i="${n - 1}">
        ${c.media({ nom: PHOTOS[n - 1], alt: c.donnees.images[PHOTOS[n - 1]].alt, classe: 'tour-photo', sizes: '(max-width: 760px) 92vw, 36vw' })}
        <div class="tour-fiche-texte">
          <p class="tour-puce">${c.t(`accueil.tour.h${n}.puce`)}</p>
          <h3><span class="tour-num">${n}</span>${c.t(`accueil.tour.h${n}.titre`)}</h3>
          <p>${c.t(`accueil.tour.h${n}.texte`)}</p>
          ${n === 6 ? html`<p class="tour-suite">${c.lien('stages', { classe: 'lien-fleche', texte: c.t('accueil.tour.finAction') })} ${c.lien('activites', { classe: 'lien-fleche', texte: c.t('accueil.activites.lien') })}</p>` : ''}
        </div>
      </li>`)}
    </ol>
  </div>
</section>

<section class="stages-accueil fond-paille vague-bas" id="stages">
  <div class="conteneur stages-grille">
    <div class="stages-texte">
      <p class="surtitre" data-anime>${c.t('accueil.stages.surtitre')}</p>
      <h2 data-anime="lignes">${c.t('accueil.stages.titre')}</h2>
      <p data-anime>${c.t('accueil.stages.texte')}</p>
      <ul class="periodes" data-anime="cascade">${c.donnees.stages.periodes.map((p) => html`<li class="periode periode--${p.cle}">${brut(SAISONS[p.cle])}<span><span class="periode-nom">${p.nom}</span><span class="periode-saison">${p.saison}</span></span></li>`)}</ul>
      <p class="stages-dates" data-anime>${c.t('accueil.stages.dates')}</p>
      <p class="stages-actions" data-anime>${c.lien('stages', { ancre: 'inscription', classe: 'bouton', texte: c.t('accueil.stages.action') })} ${c.lien('stages', { classe: 'lien-fleche', texte: c.t('accueil.stages.lien') })}</p>
    </div>
    <div class="stages-photos">
      <p class="stages-faire">${c.t('accueil.stages.faire')}</p>
      <ul class="faire-grille" data-anime="cascade">${c.donnees.stages.activites.map((a, i) => html`<li class="faire polaroid" style="--r:${['-1.6deg', '1.2deg', '-0.8deg', '1.5deg', '-1.2deg', '0.9deg'][i]}" data-effet="polaroids"${brut(' data-survol="incline"')}>${c.media({ nom: a.image, alt: a.alt, classe: 'faire-photo', sizes: '(max-width: 760px) 44vw, 16vw' })}<span>${a.titre}</span></li>`)}</ul>
    </div>
  </div>
</section>

<section class="activites-accueil" id="activites">
  <div class="conteneur">
    <div class="section-tete">
      <p class="surtitre" data-anime>${c.t('accueil.activites.surtitre')}</p>
      <h2 data-anime="lignes">${c.t('accueil.activites.titre')}</h2>
      <p data-anime>${c.t('accueil.activites.texte')}</p>
    </div>
    <ul class="activites-grille" data-anime="cascade" data-galerie>
      ${c.donnees.activites.map((a) => html`<li class="activite activite--${a.cle}" data-survol="incline">
        ${c.media({ nom: a.image, alt: a.alt, classe: 'activite-photo', sizes: '(max-width: 760px) 92vw, 24vw' })}
        ${a.cle === 'biberon' ? brut('<svg class="biberon" viewBox="0 0 40 92" aria-hidden="true" data-effet="lait-baisse"><path class="biberon-tetine" d="M14 20c0-8 2-15 6-15s6 7 6 15z"/><rect class="biberon-bague" x="9" y="19" width="22" height="9" rx="3"/><rect class="biberon-verre" x="8" y="27" width="24" height="60" rx="8"/><clipPath id="lait-clip"><rect x="9.5" y="28.5" width="21" height="57" rx="6.5"/></clipPath><g clip-path="url(#lait-clip)"><rect class="biberon-lait" x="8" y="28" width="24" height="60"/></g><path class="biberon-grad" d="M24 40h6M26 50h4M24 60h6M26 70h4"/></svg>') : ''}
        <div class="activite-texte">
          ${a.prix ? html`<p class="activite-prix" data-prix>${a.prix}</p>` : ''}
          <h3>${a.titre}</h3>
          <p class="activite-info">${a.duree} · ${a.quand}</p>
          <p>${a.texte}</p>
          ${c.lien('activites', { params: `activite=${a.cle}`, ancre: 'reserver', classe: 'lien-fleche', texte: c.t('accueil.activites.reserver'), attrs: `aria-label="${c.s('accueil.activites.reserver')} : ${a.titre}"` })}
        </div>
      </li>`)}
    </ul>
    <p class="centre" data-anime>${c.lien('activites', { classe: 'bouton bouton--contour', texte: c.t('accueil.activites.lien') })}</p>
  </div>
</section>

<section class="tiffany fond-sapin vague-haut vague-bas" id="tiffany">
  <div class="conteneur tiffany-grille">
    ${c.media({ nom: 'tiffany', alt: c.s('accueil.tiffany.surtitre') + ' : Tiffany, près du poney blanc', classe: 'tiffany-photo', sizes: '(max-width: 760px) 92vw, 40vw', attrs: 'data-anime="rideau"' })}
    <div class="tiffany-texte">
      <p class="surtitre" data-anime>${c.t('accueil.tiffany.surtitre')}</p>
      <h2 data-anime="lignes">${c.t('accueil.tiffany.titre')}</h2>
      <p class="tiffany-citation" data-anime>${c.t('accueil.tiffany.citation')}</p>
      <p data-anime>${c.t('accueil.tiffany.texte')}</p>
      <p class="tiffany-benevoles" data-anime>${c.t('accueil.tiffany.benevoles')}</p>
      <div class="signature" data-effet="signature">${c.media({ nom: 'signature-tiffany', alt: 'Signature de Tiffany', classe: 'signature-img', sizes: '220px' })}</div>
      <p data-anime>${c.lien('la-ferme', { classe: 'lien-fleche', texte: c.t('accueil.tiffany.lien') })}</p>
    </div>
  </div>
</section>

<section class="avis" id="avis">
  <div class="conteneur">
    <div class="section-tete">
      <h2 data-anime="lignes">${c.t('accueil.avis.titre')}</h2>
      <p class="avis-note" data-anime><span class="etoiles" aria-hidden="true"></span>${c.t('accueil.avis.note')}</p>
    </div>
    <ul class="avis-liste" data-anime="cascade">
      ${['a1', 'a2', 'a3'].map((k) => html`<li class="avis-carte"><svg class="guillemet" viewBox="0 0 60 44" aria-hidden="true" data-effet="guillemets"><path pathLength="1" d="M24 6C12 10 6 18 6 28c0 6 4 10 9 10s9-4 9-9-4-8-9-8c0-5 3-9 10-12M54 6C42 10 36 18 36 28c0 6 4 10 9 10s9-4 9-9-4-8-9-8c0-5 3-9 10-12"/></svg><p>${c.t(`accueil.avis.${k}.texte`)}</p><p class="avis-nom"><strong>${c.t(`accueil.avis.${k}.nom`)}</strong>, ${c.t(`accueil.avis.${k}.role`)}</p></li>`)}
    </ul>
    <p class="avis-source">${c.t('accueil.avis.source')}</p>
  </div>
</section>

<section class="soutenir-bande fond-paille vague-haut" id="soutenir">
  <div class="conteneur soutenir-grille">
    <div>
      <h2 data-anime="lignes">${c.t('accueil.soutenir.titre')}</h2>
      <p data-anime>${c.t('accueil.soutenir.texte')}</p>
      <p data-anime>${c.lien('contact', { ancre: 'soutenir', classe: 'bouton', texte: c.t('accueil.soutenir.action') })}</p>
    </div>
    <ul class="compteurs" data-effet="compteurs-animaux">
      <li>${brut(ANIMAUX.poney)}<b data-compteur="12">12</b><span>${c.t('accueil.soutenir.poneys')}</span></li>
      <li>${brut(ANIMAUX.chevre)}<b data-compteur="15">15</b><span>${c.t('accueil.soutenir.chevres')}</span></li>
      <li>${brut(ANIMAUX.cochon)}<b data-compteur="2">2</b><span>${c.t('accueil.soutenir.cochons')}</span></li>
      <li class="compteur-poules">${brut(ANIMAUX.poule)}<span>${c.t('accueil.soutenir.poules')}</span></li>
    </ul>
  </div>
</section>

<section class="appel fond-sapin" id="appel">
  ${c.media({ nom: 'appel-calin', alt: c.s('accueil.appel.alt'), classe: 'appel-photo', sizes: '100vw', attrs: 'data-fx="parallaxe"' })}
  <div class="conteneur appel-texte">
    <h2 data-anime="lignes">${c.t('accueil.appel.titre')}</h2>
    <p data-anime>${c.t('accueil.appel.texte')}</p>
    <p class="appel-actions" data-anime><a class="bouton" href="tel:${c.site.contact.telephoneLien}">${c.t('commun.appeler')} ${c.site.contact.telephone}</a> ${c.lien('contact', { ancre: 'ecrire', classe: 'bouton bouton--contour', texte: c.t('accueil.appel.ecrire') })}</p>
    <p class="appel-adresse" data-anime>${c.t('accueil.appel.adresse')}<br>${c.t('accueil.appel.reserve')}</p>
  </div>
</section>
`;
