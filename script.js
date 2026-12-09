const titre = document.getElementById("titre-anime");
const texte = titre.textContent;
titre.textContent = "";

let i = 0;
function ecrire() {
    if (i < texte.length) {
        titre.textContent += texte.charAt(i);
        i++;
        setTimeout(ecrire, 200);
    }
}

ecrire();