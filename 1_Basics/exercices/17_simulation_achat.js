// Mini-simulation d'achat

// Inventaire de la boutique
const inventaire = [
  { nom: "Potion de soin", prix: 40, stock: 5 },
  { nom: "Potion de mana", prix: 20, stock: 3 },
  { nom: "Potion d'endurance", prix: 30, stock: 2 },
];

// Bourse de l'aventurier
let bourse_aventurier = 100;

console.log("=== Bienvenue dans la boutique du sorcier Archibald ! ===");
console.log(`Tu as ${bourse_aventurier} 🪙 dans ta bourse.\n`);

console.log("Inventaire disponible :");
for (let i = 0; i < inventaire.length; i++) {
  console.log(
    `${i + 1}. ${inventaire[i].nom} - Prix: ${inventaire[i].prix} 🪙 - Stock: ${inventaire[i].stock}`,
  );
}

const choix_potion = parseInt(
  prompt("Quelle potion veux-tu acheter ? (numéro)"),
);
const quantite = parseInt(prompt("Combien en veux-tu ?"));

if (choix_potion < 1 || choix_potion > inventaire.length) {
  console.log("Cette potion n'existe pas dans mon inventaire ! 😕");
} else {
  const potion_choisie = inventaire[choix_potion - 1];
  const prix_total = potion_choisie.prix * quantite;

  if (quantite > potion_choisie.stock) {
    console.log(
      `Désolé Aventurier, je n'ai que ${potion_choisie.stock} ${potion_choisie.nom} en stock ! 😕`,
    );
  } else if (prix_total > bourse_aventurier) {
    console.log(
      `Désolé Aventurier, tu n'as pas assez d'argent ! Il te faut ${prix_total} 🪙 mais tu n'as que ${bourse_aventurier} 🪙. 💸`,
    );
  } else {
    potion_choisie.stock -= quantite;
    bourse_aventurier -= prix_total;
    console.log(
      `\n🎉 Achat réussi ! Tu as acheté ${quantite} ${potion_choisie.nom} pour ${prix_total} 🪙.`,
    );
    console.log(`Il te reste ${bourse_aventurier} 🪙 dans ta bourse. 💰`);
    console.log(
      `Stock restant de ${potion_choisie.nom} : ${potion_choisie.stock}`,
    );
  }
}
