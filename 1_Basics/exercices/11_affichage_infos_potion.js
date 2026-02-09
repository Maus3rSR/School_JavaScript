// Affichons les informations de la potion

// Variable de l'exercice précédent (modifie selon tes valeurs)
const potion_soin = {
  nom: "Potion de soin",
  prix: 50,
  stock: 10,
};

console.log("Nom de la potion (notation pointée) :", potion_soin.nom);
console.log("Prix de la potion (notation crochet) :", potion_soin["prix"]);

// Avec la notation crochet on peut accéder à une propriété dynamiquement
const propriete = "stock";
console.log(`Stock de la potion : ${potion_soin[propriete]}`);
