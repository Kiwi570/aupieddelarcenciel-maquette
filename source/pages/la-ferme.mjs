/* La ferme : ouverture plein cadre (le vieux pont) avec carte posée, frise de l'histoire, habitants, coins de la ferme, bénévoles. */
import { html, brut } from '../../outils/gabarit.mjs';
import { ANIMAUX } from '../gabarits/icones.mjs';

export const page = { cle: 'la-ferme', fichier: 'la-ferme', imagePartage: 'ferme-ouverture-1280.webp' };

const LIEUX = [
  ['lieu-chemin', 'Le chemin le long des chèvres'], ['lieu-boxes', 'Les boxes des chèvres'], ['lieu-prairie', 'La nouvelle prairie'],
  ['lieu-piquenique', 'L’espace pique-nique'], ['lieu-chevaux', 'Les chevaux dans la prairie'], ['lieu-poules', 'Les poules'],
  ['ferme-poney', 'Un des poneys'], ['ferme-chevres', 'Les chèvres à leur porte'],
];

export default (c) => html`
<section class="ouv-plein fond-sapin" id="debut">
  ${c.media({ nom: 'ferme-ouverture', alt: c.s('ferme.alt'), cadrage: '30% 80%', priorite: true, classe: 'ouv-plein-photo', sizes: '100vw', attrs: 'data-fx="parallaxe" data-iris-centre' })}
  <div class="ouv-plein-carte fond-blanc">
    <p class="surtitre" data-anime>${c.t('ferme.surtitre')}</p>
    <h1 data-anime="lignes">${c.t('ferme.titre')}</h1>
    <p class="ouv-intro masque-ecran-bas" data-anime>${c.t('ferme.texte')}</p>
    <p class="ouv-actions" data-anime>${c.lien('contact', { ancre: 'acces', classe: 'bouton', texte: c.t('ferme.action'), attrs: 'data-action-principale' })}</p>
    <p class="ouv-info" data-anime data-info-cle>${c.t('ferme.info')}</p>
  </div>
</section>

<section class="histoire conteneur" id="histoire">
  <div class="section-tete">
    <h2 data-anime="lignes">${c.t('ferme.histoire.titre')}</h2>
    <p data-anime>${c.t('ferme.histoire.texte')}</p>
  </div>
  <ol class="frise" data-effet="frise-ferme">
    <li><b>${c.t('ferme.histoire.e1t')}</b><p>${c.t('ferme.histoire.e1')}</p></li>
    <li><b>${c.t('ferme.histoire.e2t')}</b><p>${c.t('ferme.histoire.e2')}</p></li>
    <li><b>${c.t('ferme.histoire.e3t')}</b><p>${c.t('ferme.histoire.e3')}</p></li>
    <span class="frise-trait" aria-hidden="true"></span>
  </ol>
</section>

<section class="habitants fond-paille vague-haut vague-bas" id="habitants">
  <div class="conteneur habitants-grille">
    <div>
      <h2 data-anime="lignes">${c.t('ferme.habitants.titre')}</h2>
      <p data-anime>${c.t('ferme.habitants.texte')}</p>
      <ul class="compteurs compteurs--ferme" data-anime="cascade">
        <li>${brut(ANIMAUX.poney)}<b data-compteur="12">12</b><span>${c.t('ferme.habitants.poneys')}</span></li>
        <li>${brut(ANIMAUX.chevre)}<b data-compteur="15">15</b><span>${c.t('ferme.habitants.chevres')}</span></li>
        <li>${brut(ANIMAUX.cochon)}<b data-compteur="2">2</b><span>${c.t('ferme.habitants.cochons')}</span></li>
        <li class="compteur-poules">${brut(ANIMAUX.poule)}<span>${c.t('ferme.habitants.poules')}</span></li>
      </ul>
      <p data-anime>${c.t('ferme.habitants.aussi')}</p>
      <p class="panneau-noms" data-anime>${c.t('ferme.habitants.panneau')}</p>
    </div>
    <figure class="bueno" data-effet="bueno-boite">
      ${c.media({ nom: 'ferme-bueno', alt: c.s('ferme.habitants.bueno'), classe: 'bueno-photo', sizes: '(max-width: 760px) 80vw, 34vw' })}
      <figcaption class="bueno-legende"><strong>${c.t('ferme.habitants.bueno')}</strong><span>${c.t('ferme.habitants.buenoTexte')}</span></figcaption>
    </figure>
  </div>
</section>

<section class="lieux" id="lieux">
  <div class="conteneur section-tete">
    <h2 data-anime="lignes">${c.t('ferme.lieux.titre')}</h2>
    <p data-anime>${c.t('ferme.lieux.texte')}</p>
  </div>
  <div class="lieux-cadre" tabindex="0" role="region" aria-label="${c.s('ferme.lieux.titre')}"><ul class="lieux-piste" data-galerie data-effet="lieux-glissent">
    ${LIEUX.map(([nom, legende]) => html`<li class="lieu">${c.media({ nom, alt: c.donnees.images[nom].alt, classe: 'lieu-photo', sizes: '(max-width: 760px) 78vw, 30vw' })}<p>${legende}</p></li>`)}
  </ul></div>
</section>

<section class="benevoles fond-sapin vague-haut vague-bas" id="benevoles">
  <div class="conteneur benevoles-grille">
    <h2 data-anime="lignes">${c.t('ferme.benevoles.titre')}</h2>
    <p data-anime>${c.t('ferme.benevoles.texte')}</p>
  </div>
</section>

<section class="fin-courte conteneur" id="visite">
  <h2 data-anime="lignes">${c.t('ferme.fin.titre')}</h2>
  <p data-anime>${c.t('ferme.fin.texte')} ${c.lien('contact', { classe: 'bouton', texte: c.t('ferme.fin.action') })}</p>
</section>
`;
