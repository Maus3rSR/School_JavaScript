// Affichage conditionnel

// Variables de l'exercice précédent (modifie selon tes valeurs)
const nom_boutique = "La Potion Enchantée";
const boutique_ouverte = true;

if (boutique_ouverte) {
  console.log(`Bienvenue à ${nom_boutique}`);
} else {
  console.log(`Désolé, ${nom_boutique} est fermée`);
}

// Ou avec une forme ternaire
console.log(
  boutique_ouverte
    ? `Bienvenue à ${nom_boutique}`
    : `Désolé, ${nom_boutique} est fermée`,
);
