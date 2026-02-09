// Calcul du prix total d'une commande de potion 🪙

// Variables des exercices précédents (modifie selon tes valeurs)
let prix_potion_soin = 50;

const quantite_potion = parseInt(
  prompt("Combien de potions de soin veux-tu acheter ?"),
);
const prix_total = quantite_potion * prix_potion_soin;

console.log(
  `Prix de ${quantite_potion} potions de soins : ${prix_total} 🪙 mon cher Aventurier. 💸`,
);
