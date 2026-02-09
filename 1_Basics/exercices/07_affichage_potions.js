// Affichage des potions

// Variable de l'exercice précédent (modifie selon tes valeurs)
const potions = ["Potion de soin", "Potion de mana", "Potion d'endurance"];

console.log("Première potion :", potions[0]);
console.log("Dernière potion :", potions[potions.length - 1]);

console.log("\nListe complète des potions :");

for (let i = 0; i < potions.length; i++) {
  console.log(`Nous avons de la ${potions[i]} !`);
}

// Ou version avec for...of
for (let potion of potions) {
  console.log(`Nous avons de la ${potion} !`);
}

// Ou version avec la méthode .forEach
potions.forEach((potion) => {
  console.log(`Nous avons de la ${potion} !`);
});
