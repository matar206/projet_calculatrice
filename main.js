
let ecran = document.getElementById("ecran");
function ajouter(valeur) {
ecran.value += valeur;
}
function effacer() {
    ecran.value = "";
}
function calculer() {
    try {
        ecran.value = eval(ecran.value.replace('x', '*'));
    } catch {
        ecran.value = "Erreur";
    }
}