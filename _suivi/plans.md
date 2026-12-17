# Plans · Au Pied de l'Arc-en-Ciel · direction A « Le sentier »

Palette : fond prairie #F1F5E6 · paille #F7EBCB · vert sapin #1F3B2D · rouge grange #B53A27 (boutons, texte blanc 5,8:1).
Polices : Bricolage Grotesque (titres) · DM Sans (texte). Un mot en rouge sur trois titres au plus.
Voile : « vague » (bord ondulé comme une crête de prairie), vert sapin, arc-en-ciel au centre.

## Plan du site (v1)
- **Accueil** (8 sections + moment, environ 13 écrans sur ordinateur)
  1. Ouverture : titre « Des rencontres vécues, pas regardées de loin », photo du garçon aux canetons en grand cadre arrondi en haut (arche), l'arc-en-ciel qui se peint en six traits au-dessus. Info clé : « Stages 2027 · 12 enfants au plus ». Boucle : l'arche respire, deux plumes tombent.
  2. **Le tour de la ferme** (moment, data-moment) : remplace le bloc « la ferme ». Plan dessiné des 3 ha (rivière, petit bois, prairies), chemin pointillé, empreintes de bottes qui s'impriment au défilement, six haltes (entrée, vieux pont, chèvres et Bueno, ânes, poneys et Lipton, cour des cochons et Ralph) ; à chaque halte la vraie photo s'ouvre avec une fiche (habitants, effectif réel).
  3. Les stages 2027 : quatre périodes (carnaval, Pâques, juillet-août, Toussaint), 12 enfants au plus, ce que font les enfants (six vraies photos) ; brins de paille qui tombent sur les cartes.
  4. Activités : biberon (30 €, environ 45 min, dès décembre), balade à poney, balade avec les ânes, anniversaire ; la carte du biberon a un petit lait qui baisse.
  5. Tiffany : portrait, citation, signature qui s'écrit.
  6. Les familles en parlent : trois avis, guillemets qui se dessinent.
  7. Soutenir : bande paille courte, « 100 % des dons pour les animaux », compteurs 12 / 15 / 2.
  8. Venir au Pinchart + grand appel : photo du câlin au poney, plan d'accès schématique dans le pied.
- **Stages vacances** : ouverture scindée (titre + photo de la balade), les quatre périodes en calendrier de saisons, « 12 enfants, pas un de plus » (12 empreintes), ce que font les enfants (six photos), pré-inscription simulée (période, enfant, contact) avec les bottes (Grok), avis de Lauranne.
- **Activités** : ouverture « prix en très grand » (30 € · biberon, chevreau blanc dans le foin), les quatre activités en fiches alternées, réservation simulée (activité préremplie par l'adresse), questions pratiques.
- **La ferme** : ouverture plein cadre (le vieux pont), histoire 2015 → Pinchart (frise courte qui se trace), les habitants (12 poneys, 15 chèvres, 2 cochons, quelques poules ; Lipton, Bueno, Ralph, Ginny), les lieux (galerie de 8 photos), les bénévoles (Michel et Martine).
- **Contact & accès** : ouverture « numéro en très grand » avec Tiffany, formulaire simulé, plan d'accès dessiné, soutenir l'ASBL (IBAN, Bancontact, quatre postes à 100 % avec photos).
- **404** : « Même Ginny ne trouve pas cette page » (photo des poules).

## Plan d'animation
- Intro (2,3 s) : 0,3 s fond sapin, l'arc-en-ciel se peint bande par bande (six traits) ; 1 s le nom apparaît au pied de l'arc ; 1,6 s l'arc glisse vers l'arche de la photo (versObjet) ; 2,3 s le panneau s'ouvre sur la photo, le titre monte ligne à ligne.
- Voile : vague verte, arc-en-ciel et nom de la page.
- Effets propres (data-effet) : `arc-peint` (intro et ouverture), `tour-ferme` (moment), `paille-tombe` (stages), `lait-baisse` (carte biberon), `signature` (Tiffany), `guillemets` (avis), `compteurs-animaux` (soutenir), `douze-empreintes` (stages), `frise-ferme` (la ferme), `trace-acces` (plan d'accès), `poules-picorent` (404 et pied de page).
- Chaque autre section : effets de la bibliothèque (lignes, cascade, rideau, parallaxe, zoom, trace).
