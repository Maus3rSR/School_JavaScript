// Ajout d'une nouvelle potion

// Variable de l'exercice précédent (modifie selon tes valeurs)
const potions = ["Potion de soin", "Potion de mana", "Potion d'endurance"];

potions.push("Potion de force");
console.log("Liste après ajout :", potions);

potions.pop();
console.log("Liste après suppression :", potions);

/**
 * NB: Les méthodes push et pop vont modifier le tableau original (mutation)
 * A prendre en compte si l'on souhaite éviter les mutations indésirables
 */
