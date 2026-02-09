// Recherche dans l'inventaire

// Inventaire de la boutique
const inventaire = [
  { nom: "Potion de soin", prix: 50, stock: 10 },
  { nom: "Potion de mana", prix: 30, stock: 5 },
  { nom: "Potion d'endurance", prix: 40, stock: 0 },
  { nom: "Potion de force", prix: 60, stock: 3 },
];

let potion_plus_chere = inventaire[0];
for (let i = 1; i < inventaire.length; i++) {
  if (inventaire[i].prix > potion_plus_chere.prix) {
    potion_plus_chere = inventaire[i];
  }
}
console.log("Potion la plus chère :", potion_plus_chere);

// Ou avec la méthode reduce
const potion_plus_chere_reduce = inventaire.reduce((acc, potion) => {
  return potion.prix > acc.prix ? potion : acc;
}, inventaire[0]);
console.log("Potion la plus chère (avec reduce) :", potion_plus_chere_reduce);

// Potion avec le plus de stock
let potion_plus_stock = inventaire[0];
for (let i = 1; i < inventaire.length; i++) {
  if (inventaire[i].stock > potion_plus_stock.stock) {
    potion_plus_stock = inventaire[i];
  }
}
console.log("Potion avec le plus de stock :", potion_plus_stock);

// Nombre de potions en stock
let nombre_potions_en_stock = 0;
for (let i = 0; i < inventaire.length; i++) {
  if (inventaire[i].stock > 0) {
    nombre_potions_en_stock++;
  }
}
console.log(`Nombre de potions avec stock > 0 : ${nombre_potions_en_stock}`);
