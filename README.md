# Saadaoui Learning — Plateforme e-learning

Plateforme e-learning statique présentée dans le cadre du module **Gestion de Projet & Travail Collaboratif**.
Elle propose une page d'accueil, un catalogue de cours filtrable, un formulaire de contact et le calcul de la progression de l'apprenant.

## Équipe

- **Ahmed Amin Saadaoui** — Product Owner et développement
- **Artyum** (compte GitHub `artyumautomation8N8`) — Scrum Master et revue de code

## Prérequis

- Python 3.10 ou plus récent (serveur local et tests unitaires)
- Un navigateur web récent

## Lancer le site en local

Le catalogue charge `data/cours.json` avec `fetch()` : les pages doivent être servies par un serveur HTTP (ouvrir `index.html` directement en fichier local est bloqué par le navigateur).

```bash
python3 -m http.server 8000
```

Ouvrir ensuite <http://localhost:8000> dans le navigateur.

## Lancer les tests

```bash
python3 -m unittest discover -s tests -v
```

## Structure du projet

- `index.html` — page d'accueil
- `cours.html` — catalogue des cours
- `contact.html` — formulaire de contact
- `css/style.css` — feuille de style commune
- `js/` — logique du catalogue, du formulaire et de la progression
- `data/cours.json` — données des 6 cours
- `outils.py` — fonctions métier (filtrage, validation, progression)
- `tests/` — tests unitaires Python

## Convention de commits

Les messages suivent **Conventional Commits** : `type(portée): sujet`, avec un sujet à l'impératif, en minuscules, sans point final et de moins de 60 caractères.
Types utilisés : `feat`, `fix`, `refactor`, `style`, `docs`, `test`, `chore`.
