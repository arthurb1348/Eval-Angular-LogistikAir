# LogistikAir

LogistikAir est une application Angular 22 qui permet d’affecter des colis à deux véhicules électriques. Le Cargo-Bike accepte jusqu’à 150 kg et l’e-Van jusqu’à 500 kg. L’application calcule le poids embarqué et refuse toute affectation qui dépasserait la capacité du véhicule choisi.

## Installation et lancement

Depuis la racine du projet, avec Node.js et npm installés :

| Action | Commande |
|---|---|
| Installer les dépendances | `npm install` |
| Démarrer l’application | `npx ng serve` |
| Lancer les tests unitaires | `npx ng test` |
| Compiler pour la production | `npx ng build` |

Avec `ng serve`, ouvrir l’adresse locale indiquée dans le terminal.
Le préfixe `npx` utilise la version d’Angular CLI installée dans le projet.

## Jeu d’essai

Au démarrage, 2 colis sont en attente et 120 kg sont embarqués. Le colis PKG-104 est ramené de -10 kg à 1 kg. Son véhicule étant inconnu, il rejoint la liste des colis à affecter.

| Scénario | Manipulation | Résultat attendu |
|---|---|---|
| Dépassement de la charge maximale | Lancer les tests. Le test de surcharge tente d’ajouter un colis de 131 kg au Cargo-Bike, déjà chargé à 20 kg. | L’affectation est refusée. Le message indique 151 kg pour une capacité de 150 kg. Le colis reste en attente et le total embarqué reste à 120 kg. |
| Non-exécution du balisage XSS | Observer le destinataire de PKG-103 dans la liste d’attente, puis affecter ce colis au Cargo-Bike et observer sa carte. | La balise image apparaît comme du texte dans les deux vues. Aucun élément image n’est créé à partir du destinataire et aucun script n’est exécuté. |

## Technical note

- `@Service()` makes the dispatch service available to Angular.
- The main component uses `inject()` to get this service.
- A `signal` stores the parcels and updates when an assignment changes.
- `computed()` calculates the remaining parcel count and the total loaded weight.
- Each vehicle card uses `input()` to receive its vehicle, parcels and load.
- The card uses `output()` to send a parcel ID to the parent for removal.
- Angular displays recipient names as text with `{{ }}`, so HTML in a name cannot run as code.