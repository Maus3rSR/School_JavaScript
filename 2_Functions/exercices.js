// ============================================
// 📦 CONSTANTES DE DÉPART
// ============================================
// Copie ces constantes au début de ton fichier
// Tu les utiliseras dans tous les exercices

const nom_sorcier = "Archibald 🧙‍♂️";

const manuel_de_fabrication = {
  potion_soin: {
    ingredients: ["eau_de_source", "ecaille_de_dragon", "poudre_de_diamant"],
    temps_de_fabrication: 3, // exprimé en secondes
  },
};

const inventaire = [
  {
    id: "potion_soin", // identifiant unique de la potion
    prix: 10,
    stock: 0,
  },
];

// ============================================
// EXERCICE 1 : Salutation Aventurier
// ============================================
// 🎯 Objectif : Créer ta première fonction qui affiche un message personnalisé
// 📖 Consignes : Consulte le README pour les détails

// ✍️ TON CODE ICI
// Crée ta fonction salutations() ci-dessous

function salutations(nom_sorcier) {
  console.log(
    `Salutations Aventurier ! Je me nomme ${nom_sorcier} pour vous servir.`,
  );
}

// 🧪 TESTS - Décommente pour tester
// console.log("=== EXERCICE 1 ===");
// salutations(nom_sorcier);

// ============================================
// EXERCICE 2 : Quel est le tarif d'une potion ?
// ============================================
// 🎯 Objectif : Créer une fonction qui calcule le prix total d'une commande
// 📖 Consignes : Consulte le README pour les détails

// ✍️ TON CODE ICI
// Crée ta fonction calculerPrixTotal() ci-dessous

function calculerPrixTotal(id_potion, inventaire, quantite = 1) {
  return inventaire.reduce((total, potion) => {
    if (potion.id !== id_potion) return total;
    return total + potion.prix * quantite;
  }, 0);
}

// 🧪 TESTS - Décommente pour tester
// console.log("=== EXERCICE 2 ===");
// const prix = calculerPrixTotal("potion_soin", inventaire, 3);
// console.log("Prix pour 3 potions:", prix, "🪙");

// ============================================
// EXERCICE 3 : Fabrication de potion
// ============================================
// 🎯 Objectif : Créer une fonction qui fabrique un nouvel objet potion
// 📖 Consignes : Consulte le README pour les détails

// ✍️ TON CODE ICI
// Crée ta fonction fabriquerPotion() ci-dessous

function fabriquerPotion(id, prix = 10, stock = 1) {
  return {
    id: id,
    prix: prix,
    stock: stock,
  };
}

// 🧪 TESTS - Décommente pour tester
// console.log("=== EXERCICE 3 ===");
// const potion1 = fabriquerPotion("potion_mana", 15, 5);
// console.log(potion1);
// const potion2 = fabriquerPotion("potion_force");
// console.log(potion2);

// ============================================
// EXERCICE 4 : Ajout de nouvelles potions dans l'inventaire
// ============================================
// 🎯 Objectif : Créer une fonction qui ajoute ou met à jour une potion
// 📖 Consignes : Consulte le README pour les détails

// ✍️ TON CODE ICI
// Crée ta fonction ajouterPotion() ci-dessous

function ajouterPotion(inventaire, potion) {
  const index = inventaire.findIndex((item) => item.id === potion.id);

  if (index === -1) {
    inventaire.push(potion);
    return;
  }

  inventaire[index].prix = potion.prix;
  inventaire[index].stock += potion.stock;
}

// 🧪 TESTS - Décommente pour tester
// console.log("=== EXERCICE 4 ===");
// const nouvellePotion = fabriquerPotion("potion_mana", 20, 3);
// ajouterPotion(inventaire, nouvellePotion);
// console.log("Inventaire après ajout:", inventaire);

// ============================================
// EXERCICE 5 : Cherche moi les potions qui...
// ============================================
// 🎯 Objectif : Créer des fonctions pour filtrer l'inventaire
// 📖 Consignes : Consulte le README pour les détails

// ✍️ TON CODE ICI
// Crée tes fonctions getPotionsEnStock() et getPotionsEnRupture() ci-dessous

function getPotionsEnStock(inventaire) {
  return inventaire.filter((potion) => potion.stock > 0);
}

function getPotionsEnRupture(inventaire) {
  return inventaire.filter((potion) => potion.stock === 0);
}

// 🧪 TESTS - Décommente pour tester
// console.log("=== EXERCICE 5 ===");
// console.log("Inventaire complet:", inventaire);
// console.log("Potions en stock:", getPotionsEnStock(inventaire));
// console.log("Potions en rupture:", getPotionsEnRupture(inventaire));

// ============================================
// EXERCICE 6 : Allons faire de la cueillette !
// ============================================
// 🎯 Objectif : Améliorer la fonction de fabrication pour vérifier les ingrédients
// 📖 Consignes : Consulte le README pour les détails
// ⚠️ Note : Crée une NOUVELLE fonction avec un nom différent (ex: fabriquerPotionAvecIngredients)

// ✍️ TON CODE ICI
// Crée ta fonction fabriquerPotionAvecIngredients() ci-dessous

function fabriquerPotionAvecIngredients(id, ingredients, prix = 10, stock = 1) {
  if (!manuel_de_fabrication[id]) {
    return new Error("Cette potion n'existe pas dans le manuel de fabrication");
  }

  const ingredientsRequis = manuel_de_fabrication[id].ingredients;
  const manqueDesIngredients = ingredientsRequis.some(
    (ingredient) => !ingredients.includes(ingredient),
  );

  if (manqueDesIngredients) {
    return new Error("Il manque des ingrédients à cette potion");
  }

  return {
    id: id,
    prix: prix,
    stock: stock,
  };
}

// 🧪 TESTS - Décommente pour tester
// console.log("=== EXERCICE 6 ===");
// // Test avec tous les ingrédients
// const resultat1 = fabriquerPotionAvecIngredients(
//   "potion_soin",
//   ["eau_de_source", "ecaille_de_dragon", "poudre_de_diamant"],
//   10,
//   1
// );
// if (resultat1 instanceof Error) {
//   console.error(resultat1.message);
// } else {
//   console.log("✅ Potion créée:", resultat1);
//   ajouterPotion(inventaire, resultat1);
// }
//
// // Test avec ingrédients manquants
// const resultat2 = fabriquerPotionAvecIngredients(
//   "potion_soin",
//   ["eau_de_source"],
//   10,
//   1
// );
// if (resultat2 instanceof Error) {
//   console.error("❌", resultat2.message);
// } else {
//   console.log("✅ Potion créée:", resultat2);
// }

// ============================================
// EXERCICE 7 : Une potion n'est jamais fabriquée en retard !
// ============================================
// 🎯 Objectif : Découvrir les callbacks et l'asynchrone avec setTimeout
// 📖 Consignes : Consulte le README pour les détails
// ⚠️ Note : Crée une NOUVELLE fonction (ex: fabriquerPotionAvecDelai)

// ✍️ TON CODE ICI
// Crée ta fonction fabriquerPotionAvecDelai() ci-dessous

function fabriquerPotionAvecDelai(
  id,
  ingredients,
  callback,
  prix = 10,
  stock = 1,
) {
  if (!manuel_de_fabrication[id]) {
    return new Error("Cette potion n'existe pas dans le manuel de fabrication");
  }

  const ingredientsRequis = manuel_de_fabrication[id].ingredients;

  const manqueDesIngredients = ingredientsRequis.some(
    (ingredient) => !ingredients.includes(ingredient),
  );

  if (manqueDesIngredients) {
    return new Error("Il manque des ingrédients à cette potion");
  }

  const tempsFabrication = manuel_de_fabrication[id].temps_de_fabrication;

  setTimeout(() => {
    const potion = {
      id: id,
      prix: prix,
      stock: stock,
    };
    callback(potion);
  }, tempsFabrication * 1000);
}

// Note, quand la liste des paramètres commencent à devenir long,
// il est souvent plus lisible de les passer dans un objet littéral
// Exemple:
function fabriquerPotionAvecDelai2({
  id,
  ingredients,
  callback,
  prix = 10,
  stock = 1,
}) {}

fabriquerPotionAvecDelai2({
  id: "potion_soin",
  ingredients: ["eau_de_source", "ecaille_de_dragon", "poudre_de_diamant"],
  callback: (potion) => {
    console.log("✅ Potion créée:", potion);
  },
  prix: 15,
  stock: 2,
});

// 🧪 TESTS - Décommente pour tester
// console.log("=== EXERCICE 7 ===");
// function quandPotionPrete(potion) {
//   console.log("✅ Fabrication terminée:", potion);
//   ajouterPotion(inventaire, potion);
// }
//
// const erreur = fabriquerPotionAvecDelai(
//   "potion_soin",
//   ["eau_de_source", "ecaille_de_dragon", "poudre_de_diamant"],
//   quandPotionPrete,
//   15,
//   2
// );
//
// if (erreur instanceof Error) {
//   console.error(erreur.message);
// } else {
//   console.log("⏳ Fabrication en cours...");
// }

// ============================================
// EXERCICE 8 : Inventaires indépendants avec les Closures
// ============================================
// 🎯 Objectif : Découvrir les closures pour créer plusieurs inventaires indépendants
// 📖 Consignes : Consulte le README pour les détails

// ✍️ TON CODE ICI
// Crée ta fonction creerInventaire() ci-dessous

function creerInventaire() {
  const inventaire = [];

  /**
   * Une closure permet de créer des fonctions
   * qui ont accès à des variables locales.
   * Les variables locales sont conservées dans la mémoire
   * même après la fin de l'exécution de la fonction parente.
   *
   * Cela permet de simuler une variable privée comme ici pour l'inventaire.
   * Ce tableau n'est pas exposé à l'extérieur de la fonction et
   * les manipulations passent par une sorte d'API interne.
   *
   * @see https://developer.mozilla.org/fr/docs/Web/JavaScript/Guide/Closures
   */
  return {
    ajouterPotion(potion) {
      let potionExiste = false;

      for (let i = 0; i < inventaire.length; i++) {
        if (inventaire[i].id === potion.id) {
          inventaire[i].prix = potion.prix;
          inventaire[i].stock += potion.stock;
          potionExiste = true;
          break;
        }
      }

      if (!potionExiste) {
        inventaire.push(potion);
      }

      inventaire.sort((a, b) => b.prix - a.prix);
    },

    getPotionsEnStock() {
      return inventaire.filter((potion) => potion.stock > 0);
    },

    getPotionsEnRupture() {
      return inventaire.filter((potion) => potion.stock === 0);
    },
  };
}

// 🧪 TESTS - Décommente pour tester
// console.log("=== EXERCICE 8 ===");
// const boutiqueA = creerInventaire();
// const boutiqueB = creerInventaire();
//
// boutiqueA.ajouterPotion(fabriquerPotion("potion_soin", 10, 5));
// boutiqueB.ajouterPotion(fabriquerPotion("potion_mana", 15, 0));
//
// console.log("Boutique A - Potions en stock:", boutiqueA.getPotionsEnStock());
// console.log("Boutique B - Potions en rupture:", boutiqueB.getPotionsEnRupture());

// ============================================
// EXERCICE 9 : Bonus - Un sorcier a toujours la classe !
// ============================================
// 🎯 Objectif : Découvrir la syntaxe des classes en JavaScript
// 📖 Consignes : Consulte le README pour les détails

// ✍️ TON CODE ICI
// Crée ta classe Inventaire ci-dessous

// On remarquera que la syntaxe est différente de celle des closures
// Mais que nous obtenons le même comportement :)
class Inventaire {
  /**
   * Le # devant le nom de la variable indique que c'est une variable privée.
   * Elle n'est pas accessible depuis l'extérieur de la classe.
   *
   * C'est une fonctionnalité ES2026 (ou ES version 17) dont très récente.
   */
  #inventaire;

  constructor() {
    this.#inventaire = [];
  }

  ajouterPotion(potion) {
    let potionExiste = false;

    for (let i = 0; i < this.#inventaire.length; i++) {
      if (this.#inventaire[i].id === potion.id) {
        this.#inventaire[i].prix = potion.prix;
        this.#inventaire[i].stock += potion.stock;
        potionExiste = true;
        break;
      }
    }

    if (!potionExiste) {
      this.#inventaire.push(potion);
    }

    this.#inventaire.sort((a, b) => b.prix - a.prix);
  }

  getPotionsEnStock() {
    return this.#inventaire.filter((potion) => potion.stock > 0);
  }

  getPotionsEnRupture() {
    return this.#inventaire.filter((potion) => potion.stock === 0);
  }
}

// 🧪 TESTS - Décommente pour tester
// console.log("=== EXERCICE 9 ===");
// const boutiqueC = new Inventaire();
// const boutiqueD = new Inventaire();
//
// boutiqueC.ajouterPotion(fabriquerPotion("potion_soin", 10, 5));
// boutiqueD.ajouterPotion(fabriquerPotion("potion_mana", 15, 0));
//
// console.log("Boutique C - Potions en stock:", boutiqueC.getPotionsEnStock());
// console.log("Boutique D - Potions en rupture:", boutiqueD.getPotionsEnRupture());
