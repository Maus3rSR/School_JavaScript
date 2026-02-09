// Bourse de l'Aventurier 💰

// Variables des exercices précédents (modifie selon tes valeurs)
let stock_potion_soin = 10;
let prix_potion_soin = 50;

let bourse_aventurier = 200;

const quantite_demandee = parseInt(
  prompt("Combien de potions de soin veux-tu acheter ?"),
);
const prix_total = quantite_demandee * prix_potion_soin;

if (quantite_demandee > stock_potion_soin) {
  console.log(
    `Désolé Aventurier, je n'ai que ${stock_potion_soin} potions en stock ! 😕`,
  );
} else if (prix_total > bourse_aventurier) {
  console.log(
    `Désolé Aventurier, tu n'as pas assez d'argent ! Il te faut ${prix_total} 🪙 mais tu n'as que ${bourse_aventurier} 🪙. 💸`,
  );
} else {
  stock_potion_soin -= quantite_demandee;
  bourse_aventurier -= prix_total;
  console.log(
    `Merci pour ton achat Aventurier ! Tu as acheté ${quantite_demandee} potions pour ${prix_total} 🪙. 🎉`,
  );
  console.log(`Il te reste ${bourse_aventurier} 🪙 dans ta bourse. 💰`);
  console.log(`Il me reste ${stock_potion_soin} potions en stock. 📦`);
}
