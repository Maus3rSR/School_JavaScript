// ============================================
// EXERCICE 1 : Quel est le titre de la boutique ?
// ============================================
// 🎯 Objectif : Apprendre à sélectionner un élément HTML et récupérer son contenu
// 📖 Consignes : Consulte le README pour les détails

// ✍️ TON CODE ICI
// Sélectionne le <h1> et affiche son texte dans la console

const titleElement = document.querySelector("h1");
console.log(titleElement.textContent);

// ============================================
// EXERCICE 2 : Des informations manquent !
// ============================================
// 🎯 Objectif : Créer et ajouter un nouvel élément HTML dans le DOM
// 📖 Consignes : Consulte le README pour les détails

// ✍️ TON CODE ICI
// Crée un nouveau paragraphe et ajoute-le dans #description_boutique

const descriptionContainer = document.querySelector("#description_boutique");
const paragraph = document.createElement("p");
paragraph.textContent =
  "Pour cela, il vous suffit de cliquer sur une des potions de la liste ci-dessous pour l'acheter.";
descriptionContainer.appendChild(paragraph);

// ============================================
// EXERCICE 3 : Roger, enfoiré !
// ============================================
// 🎯 Objectif : Supprimer un élément HTML du DOM
// 📖 Consignes : Consulte le README pour les détails

// ✍️ TON CODE ICI
// Supprime le <span id="blague_de_roger_le_sorcier">

const blagueSpan = document.querySelector("#blague_de_roger_le_sorcier");
blagueSpan.remove();

// ============================================
// EXERCICE 4 : Archibald n'est pas là, appelons-le !
// ============================================
// 🎯 Objectif : Gérer les événements de clic
// 📖 Consignes : Consulte le README pour les détails

// ✍️ TON CODE ICI
// Ajoute un événement 'click' sur le bouton #call_archibald

const callArchibaldButton = document.querySelector("#call_archibald");
callArchibaldButton.addEventListener("click", function () {
  alert("Archibald est appelé !");
});

// ============================================
// EXERCICE 5 : Faisons un peu de magie 🪄
// ============================================
// 🎯 Objectif : Sélectionner plusieurs éléments et modifier leurs styles
// 📖 Consignes : Consulte le README pour les détails

// ✍️ TON CODE ICI
// Récupère toutes les boîtes et les boutons de couleur
// Ajoute des événements pour changer les couleurs

const boxes = document.querySelectorAll(".boite");
const btnChangeRed = document.querySelector("#btn_change_red");
const btnChangeBlue = document.querySelector("#btn_change_blue");
const btnChangeGreen = document.querySelector("#btn_change_green");

function changeBoxColor(color) {
  boxes.forEach((box, index) => {
    if (color === "red" && index > 0) {
      return;
    } else if (color === "blue" && index > 1) {
      return;
    }

    box.style.backgroundColor = color;
  });
}

btnChangeRed.addEventListener("click", function () {
  changeBoxColor("red");
});

btnChangeBlue.addEventListener("click", function () {
  changeBoxColor("blue");
});

btnChangeGreen.addEventListener("click", function () {
  changeBoxColor("green");
});

// ============================================
// EXERCICE 6 : Aventurier, voici ma boutique !
// ============================================
// 🎯 Objectif : Utiliser les templates HTML pour créer des éléments complexes
// 📖 Consignes : Consulte le README pour les détails

// 📦 Données des potions
const potions = [
  {
    nom: "Potion de soin",
    description:
      "Cette potion rouge vif a une odeur de fraise des bois. Un seul gorgée et vos blessures se referment comme par magie ! Effets secondaires possibles: cheveux roses pendant 24h.",
    prix: 10,
  },
  {
    nom: "Potion de sommeil",
    description:
      "Un liquide bleu nuit qui sent la lavande et les rêves. Une goutte et vous dormirez comme un bébé dragon ! Attention: ne pas utiliser si vous devez combattre un troll dans les prochaines 8 heures.",
    prix: 50,
  },
];

// ✍️ TON CODE ICI
// Crée une fonction pour afficher une potion à partir du template
// Parcours le tableau potions et affiche chaque potion

const listePotionsContainer = document.querySelector("#liste_potions");
const templatePotion = document.querySelector("#template_potion");

function createCardPotion(potion) {
  const card = templatePotion.content.cloneNode(true);
  card.querySelector(".nom_potion").textContent = potion.nom;

  const trim = potion.description.substring(0, 100);
  // NB: Cela aurait pu être fait via CSS, plus pratique.
  card.querySelector(".description_potion").textContent =
    trim + (trim.length < potion.description.length ? "..." : "");

  card
    .querySelector(".description_potion")
    .setAttribute("title", potion.description);

  card.querySelector(".prix_potion").textContent = potion.prix;
  return card;
}

function addPotionToUI(potion) {
  listePotionsContainer.appendChild(createCardPotion(potion));
}

potions.forEach(addPotionToUI);

// ============================================
// EXERCICE 7 : Plus de potions, nous avons besoin de plus de potions !
// ============================================
// 🎯 Objectif : Gérer les formulaires et réutiliser du code
// 📖 Consignes : Consulte le README pour les détails

// ✍️ TON CODE ICI
// Récupère le formulaire et gère l'événement 'submit'
// Utilise FormData pour extraire les valeurs
// Réutilise la fonction de l'exercice 6 pour ajouter la nouvelle potion

const form = document.querySelector(".form");

form.addEventListener("submit", function (event) {
  event.preventDefault();

  const formData = new FormData(form);
  const nom = formData.get("nom");
  const description = formData.get("description");
  const prix = formData.get("prix");

  if (
    !nom ||
    !description ||
    !prix ||
    isNaN(parseInt(prix)) ||
    parseInt(prix) <= 0
  ) {
    form.querySelector(".invalid-feedback").style.display = "block";
    return;
  }

  const nouvellePotion = { nom, description, prix };
  addPotionToUI(nouvellePotion);

  form.reset();
});

// ============================================
// EXERCICE 8 : Le Miroir Magique 🪞
// ============================================
// 🎯 Objectif : Utiliser classList pour ajouter/retirer des classes CSS
// 📖 Consignes : Consulte le README pour les détails

// ✍️ TON CODE ICI
// Sélectionne le miroir et les éléments à afficher/cacher
// Utilise mouseenter et mouseleave pour détecter le survol
// Utilise classList.remove() et classList.add() pour afficher le reflet

const magicMirror = document.querySelector("#magic-mirror");
const mirrorReflection = document.querySelector(".mirror-reflection");

magicMirror.addEventListener("mouseenter", function () {
  mirrorReflection.classList.remove("hidden");
});

magicMirror.addEventListener("mouseleave", function () {
  mirrorReflection.classList.add("hidden");
});

// ============================================
// EXERCICE 9 : L'Arbre Généalogique des Potions 🌳
// ============================================
// 🎯 Objectif : Naviguer dans le DOM avec parentElement, children, etc.
// 📖 Consignes : Consulte le README pour les détails

// ✍️ TON CODE ICI
// Sélectionne toutes les catégories de potions
// Pour chaque catégorie, trouve la liste (children)
// Ajoute la classe 'first' au premier item et 'last' au dernier item

const potionCategories = document.querySelectorAll(".potion-category");

potionCategories.forEach((category) => {
  const potionItems = category.querySelector(".potion-list");
  // Le "?" permet d'appliquer l'expression javascript à sa droite
  // seulement si la valeur à sa gauche n'est pas null ou undefined
  // Cela peut éviter des if et soulager la lecture
  potionItems.firstElementChild?.classList.add("first");
  potionItems.lastElementChild?.classList.add("last");
});

// ============================================
// EXERCICE 10 : Les Étiquettes Magiques 🏷️
// ============================================
// 🎯 Objectif : Utiliser les attributs data-* et dataset
// 📖 Consignes : Consulte le README pour les détails

// ✍️ TON CODE ICI
// Sélectionne tous les boutons "Plus d'infos"
// Pour chaque bouton, ajoute un événement click
// Récupère les data attributes de la potion parente
// Affiche les infos dans la div .potion-info

const showInfoButtons = document.querySelectorAll(".show-info");

showInfoButtons.forEach((button) => {
  button.addEventListener("click", function () {
    const potionCard = button.closest(".labeled-potion");
    const potionInfo = potionCard.querySelector(".potion-info");

    const rarete = potionCard.dataset.rarete;
    const effetSecondaire = potionCard.dataset.effetSecondaire;
    const duree = potionCard.dataset.duree;

    // Alternative aux templates HTML avec les backticks.
    // Historiquement ce n'était pas une bonne pratique d'avoir des templates HTML dans du JavaScript
    // car cela rendait le code moins maintenable et plus difficile à lire, et l'utilisation de innerHTML
    // peut créer des effets de bords.
    //
    // Cependant Vue, React, Angular ont changé la manière dont on écrit du HTML avec JavaScript
    // Et on retrouve un style de code qui se rapproche de cet exemple.
    potionInfo.innerHTML = `
      <p><strong>Rareté:</strong> ${rarete}</p>
      <p><strong>Effet secondaire:</strong> ${effetSecondaire}</p>
      <p><strong>Durée:</strong> ${duree}</p>
    `;

    potionInfo.classList.toggle("hidden");
  });
});

// ============================================
// EXERCICE 11 : Validation Magique en Temps Réel ✨
// ============================================
// 🎯 Objectif : Valider un formulaire en temps réel avec les événements input
// 📖 Consignes : Consulte le README pour les détails

// ✍️ TON CODE ICI
// Sélectionne tous les champs du formulaire
// Ajoute un événement 'input' sur chaque champ
// Valide le champ (min 3 caractères pour texte, > 0 pour prix)
// Ajoute les classes 'valid' ou 'invalid' et affiche un message
// Active/désactive le bouton submit selon la validité globale

const customPotionForm = document.querySelector("#custom-potion-form");
const potionNameInput = document.querySelector("#potion-name");
const potionIngredientInput = document.querySelector("#potion-ingredient");
const potionPriceInput = document.querySelector("#potion-price");
const submitButton = customPotionForm.querySelector('button[type="submit"]');

function validateField(input) {
  // Enlève les espaces en début et fin de chaîne.
  const value = input.value.trim();
  const feedbackDiv = input.nextElementSibling;
  let isValid = false;
  let message = "";

  /**
   * La validation d'éléments de formulaire est très courant
   * Et il existe beaucoup de règles de validation.
   * On image bien ici que le code peut vite brouillon avec pleins de if.
   *
   * On pourrait être tenté de créer une librairie de validation
   * purement métier pour valider des valeurs de toute formes et découpler
   * la validation du code logique de la gestion du formulaire ... :)
   *
   * Mais pour l'instant, on va se contenter de valider les champs du formulaire de cette manière.
   */

  if (input.type === "text") {
    isValid = value.length >= 3;
    message = isValid ? "✅ Valide" : "❌ Minimum 3 caractères requis";
  } else if (input.type === "number") {
    const numValue = parseInt(value);
    isValid = !isNaN(numValue) && numValue > 0;
    message = isValid ? "✅ Valide" : "❌ Le prix doit être supérieur à 0";
  }

  if (isValid) {
    input.classList.remove("invalid");
    input.classList.add("valid");
  } else {
    input.classList.remove("valid");
    input.classList.add("invalid");
  }

  feedbackDiv.textContent = message;
  feedbackDiv.className = isValid
    ? "validation-feedback valid"
    : "validation-feedback invalid";

  return isValid;
}

function checkFormValidity() {
  const nameValid = validateField(potionNameInput);
  const ingredientValid = validateField(potionIngredientInput);
  const priceValid = validateField(potionPriceInput);

  submitButton.disabled = !(nameValid && ingredientValid && priceValid);
}

potionNameInput.addEventListener("input", checkFormValidity);
potionIngredientInput.addEventListener("input", checkFormValidity);
potionPriceInput.addEventListener("input", checkFormValidity);

customPotionForm.addEventListener("submit", function (event) {
  event.preventDefault(); // Désactive le comportement par défaut d'un formulaire
  alert("Commande validée ! 🎉");
  customPotionForm.reset();
  submitButton.disabled = true;
});

// ============================================
// EXERCICE 12 : Calculateur de Commande 🧮
// ============================================
// 🎯 Objectif : Calculer automatiquement le total d'une commande
// 📖 Consignes : Consulte le README pour les détails

// ✍️ TON CODE ICI
// Sélectionne tous les inputs de quantité
// Pour chaque input, ajoute un événement 'input' ou 'change'
// Calcule le total de la ligne (quantité × prix)
// Affiche le total de la ligne
// Calcule et affiche le total général

const quantityInputs = document.querySelectorAll(".quantity-input");
const grandTotalElement = document.querySelector("#grand-total");

function createPanier() {
  const items = {};

  return {
    updateItem(itemId, quantity, price) {
      if (quantity > 0) {
        items[itemId] = { quantity, price };
      } else {
        delete items[itemId];
      }
    },

    getLineTotal(itemId) {
      const item = items[itemId];
      return item ? item.quantity * item.price : 0;
    },

    getGrandTotal() {
      return Object.values(items).reduce((total, item) => {
        return total + item.quantity * item.price;
      }, 0);
    },
  };
}

const panier = createPanier();

function updateCartUI() {
  quantityInputs.forEach((input, index) => {
    const cartItem = input.closest(".cart-item");
    const totalPriceSpan = cartItem.querySelector(".total-price");
    totalPriceSpan.textContent = panier.getLineTotal(index);
  });

  grandTotalElement.textContent = panier.getGrandTotal();
}

quantityInputs.forEach((input, index) => {
  input.addEventListener("input", function () {
    const quantity = parseInt(input.value) || 0;
    const price = parseInt(input.dataset.price);
    panier.updateItem(index, quantity, price);
    updateCartUI();
  });
});

// ============================================
// EXERCICE 13 : Recherche de Potions 🔍
// ============================================
// 🎯 Objectif : Filtrer des éléments en temps réel avec une barre de recherche
// 📖 Consignes : Consulte le README pour les détails

// ✍️ TON CODE ICI
// Sélectionne le champ de recherche et toutes les cartes de potions
// Ajoute un événement 'input' sur le champ de recherche
// Pour chaque potion, vérifie si le nom ou la description contient le texte recherché
// Affiche/cache les potions avec classList.add/remove('hidden')
// Affiche le nombre de résultats et le message "Aucune potion trouvée" si besoin

const searchInput = document.querySelector("#search-input");
const searchablePotions = document.querySelectorAll(".searchable-potion");
const searchResultsCount = document.querySelector("#search-results-count");
const noResults = document.querySelector("#no-results");
function filterPotions(potions, searchTerm) {
  return potions.map((potion) => {
    const isVisible =
      potion.title.includes(searchTerm) ||
      potion.description.includes(searchTerm);
    return { ...potion, isVisible };
  });
}

function extractPotionData(potionElements) {
  return Array.from(potionElements).map((element) => ({
    element,
    title: element.querySelector(".card-title").textContent.toLowerCase(),
    description: element.querySelector(".card-text").textContent.toLowerCase(),
  }));
}

function updateSearchUI(results, searchTerm) {
  let visibleCount = 0;

  results.forEach(({ element, isVisible }) => {
    if (isVisible) {
      element.classList.remove("hidden");
      visibleCount++;
    } else {
      element.classList.add("hidden");
    }
  });

  if (searchTerm === "") {
    searchResultsCount.textContent = "";
    noResults.classList.add("hidden");
  } else {
    searchResultsCount.textContent = `${visibleCount} potion(s) trouvée(s)`;
    noResults.classList.toggle("hidden", visibleCount > 0);
  }
}

// Normalement on aurait déjà des données, mais pour cet exercice
// On va créer les données depuis l'UI (pas recommandé)
const potionData = extractPotionData(searchablePotions);

searchInput.addEventListener("input", function () {
  const searchTerm = searchInput.value.toLowerCase().trim();
  const results = filterPotions(potionData, searchTerm);
  updateSearchUI(results, searchTerm);
});
