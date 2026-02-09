// Calculs et statistiques

// Inventaire de la boutique
const inventaire = [
  { nom: "Potion de soin", prix: 50, stock: 10 },
  { nom: "Potion de mana", prix: 30, stock: 5 },
  { nom: "Potion d'endurance", prix: 40, stock: 7 },
  { nom: "Potion de force", prix: 60, stock: 3 },
];

let valeur_totale_inventaire = 0;
for (let i = 0; i < inventaire.length; i++) {
  valeur_totale_inventaire += inventaire[i].prix * inventaire[i].stock;
}

let somme_prix = 0;
for (let i = 0; i < inventaire.length; i++) {
  somme_prix += inventaire[i].prix;
}
const prix_moyen = somme_prix / inventaire.length;

let stock_total = 0;
for (let i = 0; i < inventaire.length; i++) {
  stock_total += inventaire[i].stock;
}

console.log(`Valeur totale de l'inventaire : ${valeur_totale_inventaire} 🪙`);
console.log(`Prix moyen des potions : ${prix_moyen} 🪙`);
console.log(`Stock total : ${stock_total} potions`);
