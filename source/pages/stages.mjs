/* Stages vacances : ouverture scindée (titre, photo et pastille 12), périodes, douze empreintes, journées, pré-inscription. */
import { html, brut } from '../../outils/gabarit.mjs';
import { SAISONS, BOTTE } from '../gabarits/icones.mjs';

export const page = { cle: 'stages', fichier: 'stages', imagePartage: 'stages-ouverture-1280.webp' };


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
    ${c.donnees.stages.periodes.map((p) => html`<li class="saison saison--${p.cle}" id="${p.cle}" data-survol="incline"><span class="saison-icone">${brut(SAISONS[p.cle])}</span><h3>${p.nom}</h3><p class="saison-nom">${p.saison}</p><p class="saison-dates">${c.t('stages.periodes.bientot')}</p>${c.lien('stages', { ancre: 'inscription', params: `periode=${p.cle}`, classe: 'lien-fleche', texte: c.t('stages.action'), attrs: `aria-label="${c.s('stages.action')} : ${p.nom}"` })}</li>`)}
  </ol>
</section>

<section class="douze fond-sapin vague-haut vague-bas" id="douze">
  <div class="conteneur douze-grille">
    <div>
      <h2 data-anime="lignes">${c.t('stages.douze.titre')}</h2>
      <p data-anime>${c.t('stages.douze.texte')}</p>
    </div>
    <div class="douze-visuel" data-effet="douze-empreintes"><p class="douze-compteur" aria-hidden="true"><b data-douze-n>12</b><span>/ 12</span></p>${brut(`<svg class="douze-piste" viewBox="0 0 1000 200" aria-hidden="true" focusable="false"><defs><symbol id="botte-douze" viewBox="-7 -11 14 22">${BOTTE}</symbol></defs><g transform="translate(60 122) rotate(111)"><g class="pas-douze"><use href="#botte-douze" x="-21" y="-33" width="42" height="66"/></g></g><g transform="translate(140 125) rotate(103)"><g class="pas-douze"><use href="#botte-douze" x="-21" y="-33" width="42" height="66"/></g></g><g transform="translate(220 155) rotate(85)"><g class="pas-douze"><use href="#botte-douze" x="-21" y="-33" width="42" height="66"/></g></g><g transform="translate(300 113) rotate(71)"><g class="pas-douze"><use href="#botte-douze" x="-21" y="-33" width="42" height="66"/></g></g><g transform="translate(380 107) rotate(71)"><g class="pas-douze"><use href="#botte-douze" x="-21" y="-33" width="42" height="66"/></g></g><g transform="translate(460 65) rotate(85)"><g class="pas-douze"><use href="#botte-douze" x="-21" y="-33" width="42" height="66"/></g></g><g transform="translate(540 96) rotate(104)"><g class="pas-douze"><use href="#botte-douze" x="-21" y="-33" width="42" height="66"/></g></g><g transform="translate(620 99) rotate(111)"><g class="pas-douze"><use href="#botte-douze" x="-21" y="-33" width="42" height="66"/></g></g><g transform="translate(700 149) rotate(103)"><g class="pas-douze"><use href="#botte-douze" x="-21" y="-33" width="42" height="66"/></g></g><g transform="translate(780 131) rotate(85)"><g class="pas-douze"><use href="#botte-douze" x="-21" y="-33" width="42" height="66"/></g></g><g transform="translate(860 136) rotate(71)"><g class="pas-douze"><use href="#botte-douze" x="-21" y="-33" width="42" height="66"/></g></g><g transform="translate(940 82) rotate(71)"><g class="pas-douze"><use href="#botte-douze" x="-21" y="-33" width="42" height="66"/></g></g></svg>`)}</div>
  </div>
</section>

<section class="faire-page conteneur" id="journees">
  <div class="faire-page-texte">
    <h2 data-anime="lignes">${c.t('stages.faire.titre')}</h2>
    <p data-anime>${c.t('stages.faire.texte')}</p>
    <figure class="citation-courte" data-anime><blockquote><p>${c.t('stages.avis.texte')}</p></blockquote><figcaption><strong>${c.t('stages.avis.nom')}</strong>, ${c.t('stages.avis.role')}</figcaption></figure>
  </div>
  <ul class="faire-page-grille" data-anime="cascade">
    ${c.donnees.stages.activites.map((a, i) => html`<li class="faire-carte polaroid" style="--r:${['-1.4deg', '1.2deg', '1deg', '-1.5deg', '-0.8deg', '1.4deg'][i]}" data-effet="polaroids" data-survol="incline">${c.media({ nom: a.image, alt: a.alt, classe: 'faire-carte-photo', sizes: '(max-width: 760px) 44vw, 26vw' })}<h3>${a.titre}</h3></li>`)}
  </ul>
</section>

<section class="inscription fond-paille vague-haut vague-bas" id="inscription">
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
