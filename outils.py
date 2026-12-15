"""Fonctions métier partagées de la plateforme Saadaoui Learning."""
from __future__ import annotations

import re
from typing import Iterable


def filtrer_cours(cours: Iterable[dict], critere: str, recherche: str = "") -> list[dict]:
    """Filtre les cours par catégorie et par texte dans le titre."""
    terme = recherche.strip().lower()
    resultat = []
    for c in cours:
        if critere not in ("", "toutes") and c.get("categorie") != critere:
            continue
        if terme and terme not in c.get("titre", "").lower():
            continue
        resultat.append(c)
    return resultat


def valider_email(courriel: str) -> bool:
    """Vérifie qu'une adresse courriel contient une partie locale, @ et un domaine."""
    return bool(re.fullmatch(r"[^\s@]+@[^\s@]+\.[^\s@]+", courriel.strip()))


def calculer_progression(terminees: int, total: int) -> int:
    """Calcule le pourcentage de leçons terminées."""
    if total <= 0:
        return 0
    return max(0, min(100, round(terminees * 100 / total)))
