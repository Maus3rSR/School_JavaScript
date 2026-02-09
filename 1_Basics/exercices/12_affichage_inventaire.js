// Aventurier, regarde tout ce que je vends !

// Variable de l'exercice précédent (modifie selon tes valeurs)
const inventaire = [
  { nom: "Potion de soin", prix: 50, stock: 10 },
  { nom: "Potion de mana", prix: 30, stock: 5 },
  { nom: "Potion d'endurance", prix: 40, stock: 7 },
];

console.log("=== Inventaire de la boutique (boucle for classique) ===");
for (let i = 0; i < inventaire.length; i++) {
  console.log(`Nom: ${inventaire[i].nom}`);
  console.log(`Prix: ${inventaire[i].prix}`);
  console.log(`Stock: ${inventaire[i].stock}`);
  console.log("---");
}

console.log("\n=== Affichage dynamique avec for...in ===");
for (let i = 0; i < inventaire.length; i++) {
  console.log(`Potion ${i + 1}:`);
  for (let propriete in inventaire[i]) {
    console.log(`  ${propriete}: ${inventaire[i][propriete]}`);
  }
  console.log("---");
}
