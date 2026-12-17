/* Stages vacances : ouverture scindée (titre, photo et pastille 12), périodes, douze empreintes, journées, pré-inscription. */
import { html, brut } from '../../outils/gabarit.mjs';

export const page = { cle: 'stages', fichier: 'stages', imagePartage: 'stages-ouverture-1280.webp' };

const botte = '<svg viewBox="-7 -11 14 22" aria-hidden="true"><path d="M0-10c4 0 6 3 6 7 0 3-2 5-2 7H-4c0-2-2-4-2-7 0-4 2-7 6-7z"/><path d="M-3.6 6h7.2c.4 0 .6.3.6.7C4 9 2.4 10.5 0 10.5S-4 9-4.2 6.7c0-.4.2-.7.6-.7z"/></svg>';
const ICONES = {
  carnaval: '<svg viewBox="0 0 48 48" aria-hidden="true"><path d="M6 20c6-4 12-4 18 0 6-4 12-4 18 0-1 9-6 14-11 14-3 0-5-2-7-5-2 3-4 5-7 5-5 0-10-5-11-14z"/><circle cx="15" cy="23" r="3"/><circle cx="33" cy="23" r="3"/></svg>',
  paques: '<svg viewBox="0 0 48 48" aria-hidden="true"><path d="M24 6c8 0 14 12 14 21s-6 15-14 15-14-6-14-15S16 6 24 6z"/><path d="M12 26l6-4 6 4 6-4 6 4" fill="none"/></svg>',
  ete: '<svg viewBox="0 0 48 48" aria-hidden="true"><circle cx="24" cy="24" r="9"/><path d="M24 4v7M24 37v7M4 24h7M37 24h7M10 10l5 5M33 33l5 5M38 10l-5 5M15 33l-5 5" fill="none"/></svg>',
  toussaint: '<svg viewBox="0 0 48 48" aria-hidden="true"><path d="M24 4c6 8 14 10 14 20 0 9-6 15-14 18C16 39 10 33 10 24 10 14 18 12 24 4z"/><path d="M24 12v32" fill="none"/></svg>',
};

export default (c) => html`
<section class="ouv-scindee" id="debut">
  <div class="ouv-texte">
    <p class="surtitre" data-anime>${c.t('stages.surtitre')}</p>
    <h1 data-anime="lignes">${c.t('stages.titre1')} ${c.t('stages.titre2')} <span class="mot-accent">${c.t('stages.titre3')}</span></h1>
    <p class="ouv-intro masque-ecran-bas" data-anime>${c.t('stages.texte')}</p>
    <p class="ouv-actions" data-anime><a class="bouton" href="#inscription" data-action-principale data-sans-transition>${c.t('stages.action')}</a></p>
    <p class="ouv-info" data-anime data-info-cle>${c.t('stages.info')}</p>
  </div>
  <div class="ouv-visuel">
    ${c.media({ nom: 'stages-ouverture', alt: c.s('stages.alt'), priorite: true, classe: 'ouv-photo ouv-photo--arrondie', sizes: '(max-width: 760px) 92vw, 48vw', attrs: 'data-fx="parallaxe" data-iris-centre' })}
    <p class="pastille-douze" data-effet="badge-douze"><b>12</b><span>${c.t('stages.badge')}</span></p>
  </div>
</section>

<section class="periodes-page conteneur" id="periodes">
  <div class="section-tete">
    <h2 data-anime="lignes">${c.t('stages.periodes.titre')}</h2>
    <p data-anime>${c.t('stages.periodes.texte')}</p>
  </div>
  <ol class="saisons" data-anime="cascade">
    ${c.donnees.stages.periodes.map((p) => html`<li class="saison saison--${p.cle}" id="${p.cle}"><span class="saison-icone">${brut(ICONES[p.cle])}</span><h3>${p.nom}</h3><p class="saison-nom">${p.saison}</p><p class="saison-dates">${c.t('stages.periodes.bientot')}</p>${c.lien('stages', { ancre: 'inscription', params: `periode=${p.cle}`, classe: 'lien-fleche', texte: c.t('stages.action'), attrs: `aria-label="${c.s('stages.action')} : ${p.nom}"` })}</li>`)}
  </ol>
</section>

<section class="douze fond-sapin" id="douze">
  <div class="conteneur douze-grille">
    <div>
      <h2 data-anime="lignes">${c.t('stages.douze.titre')}</h2>
      <p data-anime>${c.t('stages.douze.texte')}</p>
    </div>
    <ul class="douze-bottes" data-effet="douze-empreintes" aria-hidden="true">${brut(Array.from({ length: 12 }, (_, i) => `<li style="--i:${i}">${botte}</li>`).join(''))}</ul>
  </div>
</section>

<section class="faire-page conteneur" id="journees">
  <div class="section-tete">
    <h2 data-anime="lignes">${c.t('stages.faire.titre')}</h2>
    <p data-anime>${c.t('stages.faire.texte')}</p>
  </div>
  <ul class="faire-page-grille" data-anime="cascade">
    ${c.donnees.stages.activites.map((a) => html`<li class="faire-carte">${c.media({ nom: a.image, alt: a.alt, classe: 'faire-carte-photo', sizes: '(max-width: 760px) 92vw, 30vw' })}<h3>${a.titre}</h3></li>`)}
  </ul>
  <figure class="citation-courte" data-anime><blockquote><p>${c.t('stages.avis.texte')}</p></blockquote><figcaption><strong>${c.t('stages.avis.nom')}</strong>, ${c.t('stages.avis.role')}</figcaption></figure>
</section>

<section class="inscription fond-paille" id="inscription">
  <div class="conteneur inscription-grille">
    <div class="inscription-intro">
      <h2 data-anime="lignes">${c.t('stages.inscription.titre')}</h2>
      <p data-anime>${c.t('stages.inscription.texte')}</p>
      ${c.media({ nom: 'grok/bottes-enfant', alt: c.s('stages.inscription.alt'), classe: 'inscription-photo', sizes: '(max-width: 760px) 60vw, 26vw', attrs: 'data-fx="zoom"' })}
    </div>
    <form data-formulaire class="formulaire" action="#" novalidate>
      <div class="champ"><label for="f-periode">${c.t('stages.inscription.periode')}</label>
        <select id="f-periode" name="periode">${c.donnees.stages.periodes.map((p) => html`<option value="${p.cle}">${p.nom} 2027</option>`)}</select></div>
      <div class="champs-2">
        <div class="champ"><label for="f-enfant">${c.t('stages.inscription.enfant')}</label><input id="f-enfant" name="enfant" required autocomplete="off"></div>
        <div class="champ"><label for="f-age">${c.t('stages.inscription.age')}</label><input id="f-age" name="age" inputmode="numeric" autocomplete="off"></div>
      </div>
      <div class="champ"><label for="f-nom">${c.t('formulaire.nom')}</label><input id="f-nom" name="nom" autocomplete="name" required></div>
      <div class="champs-2">
        <div class="champ"><label for="f-email">${c.t('formulaire.email')}</label><input id="f-email" name="email" type="email" autocomplete="email" required></div>
        <div class="champ"><label for="f-tel">${c.t('formulaire.tel')}</label><input id="f-tel" name="tel" type="tel" autocomplete="tel"></div>
      </div>
      <div class="champ"><label for="f-message">${c.t('formulaire.message')}</label><textarea id="f-message" name="message" rows="3"></textarea></div>
      <p class="mention-donnees">${c.t('formulaire.donnees')}</p>
      <button type="submit" class="bouton">${c.t('formulaire.envoyer')}</button>
      <p class="mention-donnees">${c.t('formulaire.simule')}</p>
      <p data-message-envoi role="status" tabindex="-1" hidden></p>
    </form>
  </div>
</section>

<section class="fin-courte conteneur" id="question">
  <h2 data-anime="lignes">${c.t('stages.fin.titre')}</h2>
  <p data-anime>${c.t('stages.fin.texte')} <a class="bouton" href="tel:${c.site.contact.telephoneLien}">${c.t('commun.appeler')} ${c.site.contact.telephone}</a></p>
</section>
`;
