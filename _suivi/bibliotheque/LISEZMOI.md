# Ajout à la bibliothèque : en attente

Le 17 décembre 2026, l'ajout de cette maquette à la bibliothèque a passé toutes les validations sauf une, commune à toute la bibliothèque : `index.json` dépasse son plafond de 160 Ko (163 649 octets avant l'ajout, 163 958 après, pour 163 840 permis).
Il reprendra tel quel dès que le plafond sera relevé ou l'index allégé (mise à jour de la bibliothèque et de la skill, dans une conversation à part) :

1. `cp _suivi/bibliotheque/notes-manuelles.json ../bibliotheque-maquettes/notes-manuelles/aupieddelarcenciel-maquette.json`
2. `node outils/fiche-audit.mjs _suivi/bibliotheque/fiche-audit.json` (86/100, Prête à envoyer)
3. `node outils/ajouter.mjs aupieddelarcenciel-maquette` (inventaire), puis `--sans-inventaire`.

Note wouhaou : pas encore donnée par l'utilisateur (null).
