// Données des produits
const produits = [
  {
    nom: 'Smartphone X',
    categorie: 'Électronique',
    prix: 699,
    image: 'https://via.placeholder.co/200x150?text=Smartphone',
  },
  {
    nom: 'Roman Policier',
    categorie: 'Livres',
    prix: 14,
    image: 'https://via.placeholder.co/200x150?text=Livre',
  },
  {
    nom: 'T-shirt Coton',
    categorie: 'Vêtements',
    prix: 25,
    image: 'https://via.placeholder.co/200x150?text=T-shirt',
  },
  {
    nom: 'Casque Bluetooth',
    categorie: 'Électronique',
    prix: 89,
    image: 'https://via.placeholder.co/200x150?text=Casque',
  },
  {
    nom: 'Sweat à capuche',
    categorie: 'Vêtements',
    prix: 40,
    image: 'https://via.placeholder.co/200x150?text=Sweat',
  },
  {
    nom: 'Essai Historique',
    categorie: 'Livres',
    prix: 19,
    image: 'https://via.placeholder.co/200x150?text=Essai',
  },
];
// Récupérer les éléments HTML du DOM
const containerProduits = document.getElementById('conteneur-produits');
const inputRecherche = document.getElementById('recherche');
const boutonsFiltre = document.querySelectorAll('.btn-filtre');
const noResultsMessage = document.getElementById('aucun-resultat'); // bien nommée

// Variables d'état
let categorieActive = 'Tous';
let rechercheActive = '';

// Fonction pour afficher les produits
function afficherProduits(liste) {
  // Vider le conteneur
  containerProduits.innerHTML = '';

  // Afficher/masquer le message "Aucun résultat"
  if (liste.length === 0) {
    noResultsMessage.style.display = 'block'; //  utilise aucun-resultat
  } else {
    noResultsMessage.style.display = 'none';
  }

  // Créer et ajouter chaque carte produit
  liste.forEach((produit) => { //  "liste", pas "list"
    const carte = document.createElement('div');
    carte.className = 'carte-produit';

    const image = document.createElement('img');
    image.src = produit.image;
    image.alt = produit.nom;
    image.className = 'produit-image'; // (optionnel, pour styliser)
    image.alt = produit.nom;
    const texte = document.createElement('div');
    texte.className = 'produit-texte';

    const nom = document.createElement('h3');
    nom.textContent = produit.nom;

    const categorie = document.createElement('span');
    categorie.className = 'categorie';
    categorie.textContent = produit.categorie;

    const prix = document.createElement('p');
    prix.className = 'prix';
    prix.textContent = `${produit.prix} €`;

    // Assembler le texte
    texte.appendChild(nom);
    texte.appendChild(categorie);
    texte.appendChild(prix);

    // Assembler la carte
    carte.appendChild(image);
    carte.appendChild(texte); //  important : ajouter texte à la carte

    containerProduits.appendChild(carte);
  });
}

// Fonction pour filtrage combiné
function filtrerProduits() {
  const produitsFiltres = produits.filter((produit) => {
    // Filtre par catégorie
    const correspondCategorie =
      categorieActive === 'Tous' || produit.categorie === categorieActive;

    // Filtre par recherche (insensible à la casse)
    const correspondRecherche = produit.nom
      .toLowerCase()
      .includes(rechercheActive.toLowerCase());

    return correspondCategorie && correspondRecherche;
  });

  afficherProduits(produitsFiltres);
}

// Gestion des événements
inputRecherche.addEventListener('input', () => {
  rechercheActive = inputRecherche.value.trim();
  filtrerProduits();
});

boutonsFiltre.forEach((bouton) => {
  bouton.addEventListener('click', () => {
    boutonsFiltre.forEach((b) => b.classList.remove('active'));
    bouton.classList.add('active');
    categorieActive = bouton.getAttribute('data-categorie');
    filtrerProduits();
  });
});

// Initialisation —  S'ASSURER QUE `produits` EST BIEN DÉFINI AVANT CETTE LIGNE
// Exemple (à adapter avec des données réelles) :
/*
const produits = [
  { nom: "Pomme", categorie: "Fruits", prix: 1.2, image: "pomme.jpg" },
  { nom: "Carotte", categorie: "Légumes", prix: 0.8, image: "carotte.jpg" },
  // ...
];
*/

// Lancer une première fois
if (typeof produits !== 'undefined') {
  filtrerProduits();
} else {
  console.error(" La variable `produits` n'est pas définie !");
}
