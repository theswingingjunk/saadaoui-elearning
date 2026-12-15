const formulaire = document.getElementById("formulaire-contact");
const courriel = document.getElementById("courriel");
const retour = document.getElementById("retour");

function validerCourriel(valeur) {
  return valeur.trim().length >= 5;
}

if (formulaire) {
  formulaire.addEventListener("submit", (evenement) => {
    evenement.preventDefault();
    if (!validerCourriel(courriel.value)) {
      retour.className = "message-erreur";
      retour.textContent = "Veuillez saisir une adresse courriel valide.";
      return;
    }
    retour.className = "message-succes";
    retour.textContent = "Merci, votre message a bien été envoyé.";
    formulaire.reset();
  });
}
