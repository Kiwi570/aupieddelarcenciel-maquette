/* Page 404 aux couleurs de la ferme. */
import { html } from '../../outils/gabarit.mjs';

export const page = { cle: '404', fichier: '404', langues: ['fr'], partage: false };

export default (c) => html`
<section class="page-tete introuvable conteneur" id="debut">
  <div class="introuvable-texte">
    <p class="surtitre introuvable-code" data-anime>404</p>
    <h1 data-anime="lignes">${c.t('introuvable.titre')}</h1>
    <p data-anime data-info-cle>${c.t('introuvable.texte')}</p>
    <p data-anime>${c.lien('accueil', { classe: 'bouton', texte: c.t('introuvable.retour'), attrs: 'data-action-principale' })}</p>
  </div>
  ${c.media({ nom: 'introuvable', alt: c.s('introuvable.alt'), priorite: true, classe: 'introuvable-media', sizes: '(max-width: 760px) 86vw, 40vw', attrs: 'data-iris-centre data-fx="zoom"' })}
</section>
`;
