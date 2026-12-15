const CLE_PROGRESSION = "saadaoui-progression";

function lireProgression() {
  try {
    return JSON.parse(localStorage.getItem(CLE_PROGRESSION)) || {};
  } catch (erreur) {
    return {};
  }
}

function enregistrerProgression(idCours, terminees, total) {
  const donnees = lireProgression();
  const pourcentage = total > 0 ? Math.min(100, Math.max(0, Math.round((terminees * 100) / total))) : 0;
  donnees[idCours] = pourcentage;
  localStorage.setItem(CLE_PROGRESSION, JSON.stringify(donnees));
  return pourcentage;
}
