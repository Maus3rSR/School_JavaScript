// Affichage conditionnel avec switch

// Variables des exercices précédents (modifie selon tes valeurs)
const nom_boutique = "La Potion Enchantée";
const nom_sorcier = "Archibald";
let stock_potion_soin = 10;
let prix_potion_soin = 50;

console.log(
  "Bienvenue dans mon humble boutique Aventurier. Que veux-tu savoir ? 🤔",
);
console.log("1. Le nom de la boutique");
console.log("2. Le nom du Sorcier");
console.log("3. Le prix d'un potion de soin");
console.log("4. La quantité d'une potion de soin");

const choix = parseInt(prompt("Fais ton choix (1-4) :"));

switch (choix) {
  case 1:
    console.log(`Le nom de la boutique est : ${nom_boutique}`);
    break;
  case 2:
    console.log(`Le nom du sorcier est : ${nom_sorcier}`);
    break;
  case 3:
    console.log(`Le prix d'une potion de soin est : ${prix_potion_soin} 🪙`);
    break;
  case 4:
    console.log(
      `La quantité de potions de soin en stock est : ${stock_potion_soin}`,
    );
    break;
  default:
    console.log(
      "Mh... Désolé aventurier, je ne comprends pas ce que tu souhaites. Refais ton choix ! 😕",
    );
}
