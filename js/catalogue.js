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

function filtrerCours(cours, critere, terme) {
  const rechercheTexte = terme.trim().toLowerCase();
  return cours.filter((c) => {
    const categorieOk = critere === "toutes" || c.categorie === critere;
    const rechercheOk = rechercheTexte === "" || c.titre.toLowerCase().includes(rechercheTexte);
    return categorieOk && rechercheOk;
  });
}

function appliquerFiltres() {
  const terme = recherche ? recherche.value : "";
  afficherCours(filtrerCours(tousLesCours, filtre.value, terme));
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
