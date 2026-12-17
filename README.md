# Au Pied de l’Arc-en-Ciel · maquette v1

Maquette du site de la ferme pédagogique Au Pied de l’Arc-en-Ciel (ASBL, Ottignies-Louvain-la-Neuve).
Adresse prévue : https://aupieddelarcenciel-maquette.vercel.app

Direction « Le sentier » : fond prairie, paille, vert sapin, rouge grange ; Bricolage Grotesque (titres) et DM Sans (texte).
Moment de l’accueil : « Suivez les bottes », le tour de la ferme au défilement, en six haltes et vraies photos.

## Pages
- Accueil : ouverture (arc-en-ciel qui se peint), tour de la ferme, stages 2027, activités, Tiffany, avis, soutenir, appel.
- Stages vacances : quatre périodes, 12 enfants au plus, ce que font les enfants, pré-inscription simulée.
- Activités : biberon à 30 €, balades avec les poneys et les ânes, anniversaire, réservation simulée.
- La ferme : histoire, habitants (Lipton, Bueno, Ralph, Ginny), coins de la ferme, bénévoles.
- Contact & accès : téléphone, formulaire simulé, plan d’accès dessiné, soutenir l’ASBL.
- 404.

## Régénérer
`node outils/generer.mjs`, puis `node _biblio/images/partage.mjs` (outils copiés de la skill), puis l’audit : `node _audit/audit.mjs`.
Textes : `donnees/textes/fr.json` ; données : `donnees/activites.json`, `donnees/stages.json`, `donnees/site.json`.

## À fournir par le client (à compléter)
- Mentions légales : nom légal de l’ASBL, numéro d’entreprise (BCE), siège social, responsable de la publication.
- Politique de confidentialité (RGPD), à relier depuis les formulaires et le pied de page.
- Hébergeur : Vercel Inc., 440 N Barranca Ave #4133, Covina, CA 91723, États-Unis (adresse à vérifier au moment de la mise en ligne).
- Assurance responsabilité civile de l’ASBL, si elle doit être citée.
- Crédits : deux illustrations générées par IA (gâteau d’anniversaire, bottes) ; la mention « Illustration générée » doit rester sur le site final.

## Retiré ou remplacé faute d’information
- Dates des stages 2027 (site actuel : « d’ici fin 2026 ») : remplacées par « Dates 2027 annoncées très bientôt » (Stages, accueil).
- Prix des stages, des balades avec les poneys et les ânes et des anniversaires : non affichés (Accueil, Activités).
- Âges des enfants, horaires d’un stage, matériel à prévoir : non affichés (Stages).
- Horaires d’ouverture : « Visites et activités uniquement sur réservation » (Contact, accueil).
- Accès en train, bus, voiture et parking : non affichés ; plan dessiné et lien Google Maps (Contact).
- QR code Bancontact : décrit, pas affiché (Contact).
- Texte exact des trois avis : résumés, marqués « résumés ici » (Accueil, Stages) ; à remplacer par le texte exact et l’accord des auteurs.
- « Week-end portes ouvertes » (titre de la page Activités actuelle, sans contenu) : non repris.

## Photos à demander au client
- Les originaux des photos du site (Wix sert des JPEG recompressés), surtout : le garçon aux canetons (ouverture), le vieux pont, les enfants à poney.
- Une vraie photo d’un anniversaire à la ferme (remplacerait l’illustration générée).
- Des photos des lapins, des canards, de l’espace pique-nique en saison.
- Lipton, Ralph et Ginny en portrait (seul Bueno est identifié avec certitude).

## Incohérences relevées sur le site actuel
- Trois images de l’accueil et la scène d’anniversaire de la page Activités sont générées par IA et présentées comme la ferme : écartées.
- Le cachet « 12 ans d’existence » ne correspond pas à une création en 2015 (11 ans en 2026).
- Le nom s’écrit de deux façons ; le titre de partage du site est « Site 2027 ».

## À la mise en ligne définitive
- Retirer : `noindex` (balise robots dans `source/gabarits/commun.mjs` et en-tête X-Robots-Tag dans `vercel.json`), formulaires et réservations simulés, mentions « à compléter » du pied de page, phrases d’attente (dates des stages).
- Garder : la mention « Illustration générée » sur les images créées par IA.
