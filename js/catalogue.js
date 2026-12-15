const listeCours = document.getElementById("liste-cours");
const filtre = document.getElementById("filtre");
const recherche = document.getElementById("recherche");
let tousLesCours = [];

function afficherCours(cours) {
  if (!listeCours) return;
  listeCours.innerHTML = cours
    .map(
      (c) => `
      <article class="carte-cours">
        <h3>${c.titre}</h3>
        <p>${c.formateur} · ${c.categorie} · ${c.niveau}</p>
        <p>${c.description}</p>
        <p>Durée : ${c.duree} h</p>
      </article>`
    )
    .join("");
}

function appliquerFiltres() {
  const terme = (recherche ? recherche.value : "").trim().toLowerCase();
  const resultat = tousLesCours.filter((c) => {
    const categorieOk = filtre.value === "toutes" || c.categorie === filtre.value;
    const rechercheOk = terme === "" || c.titre.toLowerCase().includes(terme);
    return categorieOk && rechercheOk;
  });
  afficherCours(resultat);
}

fetch("data/cours.json")
  .then((reponse) => reponse.json())
  .then((cours) => {
    tousLesCours = cours;
    afficherCours(cours);
  })
  .catch(() => {
    if (listeCours) listeCours.innerHTML = "<p>Impossible de charger le catalogue.</p>";
  });

if (filtre) filtre.addEventListener("change", appliquerFiltres);
if (recherche) recherche.addEventListener("input", appliquerFiltres);
