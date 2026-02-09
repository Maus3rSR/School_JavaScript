// Filtrage et sélection

// Inventaire de la boutique
const inventaire = [
  { nom: "Potion de soin", prix: 50, stock: 10 },
  { nom: "Potion de mana", prix: 30, stock: 5 },
  { nom: "Potion d'endurance", prix: 40, stock: 0 },
  { nom: "Potion de force", prix: 60, stock: 3 },
  { nom: "Potion de vitesse", prix: 35, stock: 8 },
];

const potions_en_stock = [];
for (let i = 0; i < inventaire.length; i++) {
  if (inventaire[i].stock > 0) {
    potions_en_stock.push(inventaire[i]);
  }
}

// Ou avec la méthode .filter
const potions_en_stock_filter = inventaire.filter((potion) => potion.stock > 0);
console.log("Potions en stock (avec filter) :", potions_en_stock_filter);

const potions_abordables = [];
for (let i = 0; i < inventaire.length; i++) {
  if (inventaire[i].prix < 40) {
    potions_abordables.push(inventaire[i]);
  }
}

console.log(`Nombre de potions en stock : ${potions_en_stock.length}`);
console.log("Potions en stock :", potions_en_stock);

console.log(
  `\nNombre de potions abordables (< 40 🪙) : ${potions_abordables.length}`,
);
console.log("Potions abordables :", potions_abordables);
