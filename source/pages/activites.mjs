/* Activités : ouverture « prix en très grand », quatre fiches alternées, bon à savoir, réservation simulée. */
import { html, brut } from '../../outils/gabarit.mjs';

export const page = { cle: 'activites', fichier: 'activites', imagePartage: 'activites-ouverture-1280.webp' };

export default (c) => html`
<section class="ouv-prix" id="debut">
  <div class="ouv-texte">
    <p class="surtitre" data-anime>${c.t('activites.surtitre')}</p>
    <p class="prix-geant" data-prix data-effet="prix-tampon"><span>${c.t('activites.prix')}</span></p>
    <h1 data-anime="lignes">${c.t('activites.titre')}</h1>
    <p class="ouv-intro masque-ecran-bas" data-anime>${c.t('activites.texte')}</p>
    <p class="ouv-actions" data-anime><a class="bouton" href="#reserver" data-sans-transition data-choix-activite="biberon" data-action-principale>${c.t('activites.action')}</a></p>
    <p class="ouv-info" data-anime data-info-cle>${c.t('activites.info')}</p>
  </div>
  ${c.media({ nom: 'activites-ouverture', alt: c.s('activites.alt'), priorite: true, classe: 'ouv-photo ouv-photo--fenetre', sizes: '(max-width: 760px) 80vw, 38vw', attrs: 'data-fx="zoom" data-iris-centre' })}
</section>

<section class="fiches-activites conteneur" id="liste">
  <div class="section-tete">
    <h2 data-anime="lignes">${c.t('activites.liste.titre')}</h2>
    <p data-anime>${c.t('activites.liste.texte')}</p>
  </div>
  ${c.donnees.activites.map((a, i) => html`<article class="fiche-activite${i % 2 ? ' fiche-activite--inverse' : ''}" id="${a.cle}">
    ${c.media({ nom: a.image, alt: a.alt, classe: 'fiche-activite-photo', sizes: '(max-width: 760px) 92vw, 44vw', attrs: 'data-anime="rideau"' })}
    <div class="fiche-activite-texte">
      <p class="fiche-num" aria-hidden="true">${String(i + 1)}<span>/ 4</span></p>
      <h3>${a.titre}</h3>
      ${a.prix ? html`<p class="fiche-prix" data-prix>${a.prix}</p>` : ''}
      <ul class="fiche-infos"><li>${a.duree}</li><li>${a.quand}</li><li>${a.reservation}</li></ul>
      <p>${a.texte}</p>
      <a class="lien-fleche" href="#reserver" data-sans-transition data-choix-activite="${a.cle}" aria-label="${c.s('activites.reserver')} : ${a.titre}">${c.t('activites.reserver')}</a>
    </div>
  </article>`)}
</section>

<section class="bon-a-savoir fond-sapin vague-haut" id="bon-a-savoir">
  <div class="conteneur">
    <h2 data-anime="lignes">${c.t('activites.bon.titre')}</h2>
    <ul class="bon-liste" data-anime="cascade"><li>${c.t('activites.bon.b1')}</li><li>${c.t('activites.bon.b2')}</li><li>${c.t('activites.bon.b3')}</li></ul>
  </div>
</section>

<section class="reserver fond-paille vague-haut vague-bas" id="reserver">
  <div class="conteneur inscription-grille">
    <div class="inscription-intro">
      <h2 data-anime="lignes">${c.t('activites.form.titre')}</h2>
      <p data-anime>${c.t('activites.form.texte')}</p>
      <p class="reserver-tel" data-anime><a href="tel:${c.site.contact.telephoneLien}">${c.site.contact.telephone}</a></p>
    </div>
    <form data-formulaire class="formulaire" action="#" novalidate>
      <div class="champ"><label for="f-activite">${c.t('activites.form.activite')}</label>
        <select id="f-activite" name="activite">${c.donnees.activites.map((a) => html`<option value="${a.cle}">${a.titre}</option>`)}</select></div>
      <div class="champs-2">
        <div class="champ"><label for="f-date">${c.t('activites.form.date')}</label><input id="f-date" name="date" type="date"></div>
        <div class="champ"><label for="f-personnes">${c.t('activites.form.personnes')}</label><input id="f-personnes" name="personnes" inputmode="numeric" autocomplete="off"></div>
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

<section class="fin-courte conteneur" id="stages-lien">
  <h2 data-anime="lignes">${c.t('activites.fin.titre')}</h2>
  <p data-anime>${c.t('activites.fin.texte')} ${c.lien('stages', { classe: 'bouton', texte: c.t('activites.fin.action') })}</p>
</section>
`;
