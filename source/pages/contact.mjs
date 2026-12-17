/* Contact & accès : ouverture « numéro en très grand » avec Tiffany, formulaire, plan d'accès dessiné, soutenir l'ASBL. */
import { html, brut } from '../../outils/gabarit.mjs';

export const page = { cle: 'contact', fichier: 'contact', imagePartage: 'contact-ouverture-1280.webp' };

const plan = (c) => brut(`<svg class="acces-svg" viewBox="0 0 600 420" aria-hidden="true" data-effet="trace-acces">
  <rect width="600" height="420" rx="24" fill="#E2EBCB"/>
  <path class="acces-riviere" d="M-10 300 C 120 280 200 340 300 330 S 480 380 620 360"/>
  <path class="acces-rue" d="M60 -10 C 90 120 150 200 250 230 S 470 250 610 210"/>
  <path class="acces-rue acces-rue--2" d="M250 230 C 270 270 300 300 330 330"/>
  <path class="acces-trajet" pathLength="1" d="M60 -10 C 90 120 150 200 250 230 C 270 270 300 300 318 318"/>
  <text x="430" y="216" class="acces-nom">${c.s('contact.acces.rue2')}</text>
  <text x="186" y="300" class="acces-nom">${c.s('contact.acces.rue1')}</text>
  <g transform="translate(318 318)"><g class="acces-pin"><circle r="26" fill="#B53A27"/><circle r="9" fill="#F7EBCB"/></g></g>
  <text x="318" y="384" class="acces-ferme">${c.s('contact.acces.ferme')}</text>
</svg>`);

const POSTES = [['soutien-amenagement', 'p1'], ['soutien-foin', 'p2'], ['soutien-prairie', 'p3'], ['soutien-veto', 'p4']];

export default (c) => html`
<section class="ouv-tel" id="debut">
  <div class="ouv-texte">
    <p class="surtitre" data-anime>${c.t('contact.surtitre')}</p>
    <h1 data-anime="lignes">${c.t('contact.titre')}</h1>
    <p class="tel-geant" data-anime><a href="tel:${c.site.contact.telephoneLien}" data-action-principale>${c.site.contact.telephone}</a></p>
    <p class="ouv-intro" data-anime>${c.t('contact.texte')}</p>
    <p class="contact-lignes" data-anime><a href="mailto:${c.site.contact.email}">${c.site.contact.email}</a><br>${c.site.contact.adresse}</p>
    <p class="ouv-info" data-anime data-info-cle>${c.t('contact.info')}</p>
  </div>
  ${c.media({ nom: 'contact-ouverture', alt: c.s('contact.alt'), priorite: true, classe: 'ouv-photo ouv-photo--ronde', sizes: '(max-width: 760px) 70vw, 34vw', attrs: 'data-fx="zoom" data-iris-centre="disque"' })}
</section>

<section class="ecrire fond-paille" id="ecrire">
  <div class="conteneur inscription-grille">
    <div class="inscription-intro">
      <h2 data-anime="lignes">${c.t('contact.ecrire.titre')}</h2>
      <p data-anime>${c.t('contact.texte')}</p>
    </div>
    <form data-formulaire class="formulaire" action="#" novalidate>
      <div class="champ"><label for="f-sujet">${c.t('contact.ecrire.sujet')}</label>
        <select id="f-sujet" name="sujet">${['stage', 'biberon', 'balade', 'anniversaire', 'soutien', 'autre'].map((k, i) => html`<option value="${k}">${c.t(`contact.ecrire.s${i + 1}`)}</option>`)}</select></div>
      <div class="champ"><label for="f-nom">${c.t('formulaire.nom')}</label><input id="f-nom" name="nom" autocomplete="name" required></div>
      <div class="champs-2">
        <div class="champ"><label for="f-email">${c.t('formulaire.email')}</label><input id="f-email" name="email" type="email" autocomplete="email" required></div>
        <div class="champ"><label for="f-tel">${c.t('formulaire.tel')}</label><input id="f-tel" name="tel" type="tel" autocomplete="tel"></div>
      </div>
      <div class="champ"><label for="f-message">${c.t('formulaire.message')}</label><textarea id="f-message" name="message" rows="4" required></textarea></div>
      <p class="mention-donnees">${c.t('formulaire.donnees')}</p>
      <button type="submit" class="bouton">${c.t('formulaire.envoyer')}</button>
      <p class="mention-donnees">${c.t('formulaire.simule')}</p>
      <p data-message-envoi role="status" tabindex="-1" hidden></p>
    </form>
  </div>
</section>

<section class="acces conteneur" id="acces">
  <div class="acces-texte">
    <h2 data-anime="lignes">${c.t('contact.acces.titre')}</h2>
    <p data-anime>${c.t('contact.acces.texte')}</p>
    <p data-anime><a class="bouton bouton--contour" href="https://www.google.com/maps/search/?api=1&amp;query=Rue+des+Prairies+27+1340+Ottignies-Louvain-la-Neuve" target="_blank" rel="noopener">${c.t('contact.acces.maps')}</a></p>
  </div>
  <div class="acces-plan">${plan(c)}</div>
</section>

<section class="soutenir-page fond-sapin" id="soutenir">
  <div class="conteneur">
    <div class="section-tete">
      <h2 data-anime="lignes">${c.t('contact.soutenir.titre')}</h2>
      <p data-anime>${c.t('contact.soutenir.texte')}</p>
    </div>
    <ul class="postes" data-anime="cascade">
      ${POSTES.map(([nom, k]) => html`<li class="poste">${c.media({ nom, alt: c.donnees.images[nom].alt, classe: 'poste-photo', sizes: '(max-width: 760px) 44vw, 22vw' })}<p><b>100 %</b> ${c.t(`contact.soutenir.${k}`)}</p></li>`)}
    </ul>
    <div class="dons">
      <div class="don fond-blanc" data-anime>
        <h3>${c.t('contact.soutenir.virement')}</h3>
        <p class="iban"><span>${c.t('contact.soutenir.iban')}</span> <b data-iban>BE51 0018 3956 2762</b></p>
        <p>${c.t('contact.soutenir.communication')}</p>
        <button type="button" class="bouton bouton--contour" data-copier-iban data-copie="${c.s('contact.soutenir.copie')}">${c.t('contact.soutenir.copier')}</button>
      </div>
      <div class="don fond-blanc" data-anime>
        <h3>${c.t('contact.soutenir.bancontact')}</h3>
        <p>${c.t('contact.soutenir.bancontactTexte')}</p>
        <p class="don-note">${c.t('contact.soutenir.benevole')}</p>
      </div>
    </div>
  </div>
</section>
`;
