// Panier de la galerie : les deux variables commencent à zéro.
let total = 0;
let nombreOeuvres = 0;

function ajouterAuPanier(prix) {
    total += prix;
    nombreOeuvres++;
    afficherPanier();
}

function afficherPanier() {
    console.log("Nombre d'œuvres : " + nombreOeuvres);
    console.log("Total : " + total.toFixed(2) + " €");
    console.log("TVA (20 %) : " + calculerTVA(total).toFixed(2) + " €");
}

function retirerDuPanier(prix) {
    // Cette condition empêche le nombre d'œuvres de devenir négatif.
    if (nombreOeuvres > 0) {
        total -= prix;
        if (total < 0) {
            total = 0;
        }
        nombreOeuvres--;
    } else {
        console.log("Le panier est déjà vide.");
    }
    afficherPanier();
}

function viderPanier() {
    total = 0;
    nombreOeuvres = 0;
    alert("Panier vidé");
    afficherPanier();
}

// Une fonction classique s'écrit avec « function » et un nom.
// Une fonction fléchée s'écrit avec « => » et peut être plus courte.
// Découper le code en fonctions rend chaque tâche plus claire, réutilisable et facile à corriger.
const calculerTVA = (prix) => prix * 0.20;

const appliquerRemise = (montant) => {
    if (montant > 300) {
        alert("Remise de 10 % appliquée !");
        return montant * 0.90;
    }
    return montant;
};

function fraisLivraison(montant) {
    if (montant > 500) {
        return 0;
    }
    return 20;
}

function payer() {
    const tva = calculerTVA(total);
    const totalApresRemise = appliquerRemise(total);
    const remise = total - totalApresRemise;
    const livraison = fraisLivraison(total);
    const prixFinal = total + tva + livraison - remise;

    alert(
        "Prix final à payer : " + prixFinal.toFixed(2) +
        " € (TVA : " + tva.toFixed(2) +
        " €, livraison : " + livraison.toFixed(2) +
        " €, remise : " + remise.toFixed(2) + " €)"
    );
}
