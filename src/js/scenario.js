/** @type {Jeu} jeu */
let jeu;  // variable globale représentant le jeu actuel
/** @type {boolean} gameover */
let gameover;

document.addEventListener("keydown", function (event) {
    if (!gameover) {
        switch (event.key.toLowerCase()) {
            case 'q':
            case 'arrowleft':
                jeu.personnage.deplacer(0, -1);
                break;
            case 'z':
            case 'arrowup':
                jeu.personnage.deplacer(-1, 0);
                break;
            case 'd':
            case 'arrowright':
                jeu.personnage.deplacer(0, 1);
                break;
            case 's':
            case 'arrowdown':
                jeu.personnage.deplacer(1, 0);
                break;
            case 'a':
                jeu.afficherMines();
                setTimeout(() => {jeu.cacherMines()}, 1000);
                jeu.personnage.score-=50;
                break;
            default:
        }
        miseAJour();
    }
});


/**
 * Met à jour la partie et l'affichage pour le joueur en fonction de la position du joueur
 * - indique si la partie est gagnée ou perdue
 * - indique le nombre de mines à proximité du joueur
 * - affiche le score du joueur
 * - met à jour l'image représentant le joueur
 */
function miseAJour() {
    document.getElementById("score").textContent = "Score : " + jeu.personnage.score
    let nbMinesProxi = jeu.nbMinesVoisines();
    jeu.personnage.majSprite(nbMinesProxi);
    let message = document.getElementById("message");
    if (jeu.estGagne()) {
        message.textContent = "Vous avez gagné ! Score : " + jeu.personnage.score;
        jeu.afficherMines();
        gameover = true;
    } else if (jeu.estPerdu()) {
        message.textContent = "Vous avez perdu."
        jeu.afficherMines();
        gameover = true;
    } else message.textContent = nbMinesProxi + " mine(s) à proximité";
}


/**
 * Démarre une nouvelle partie
 */
function nouvellePartie() {
    document.getElementById("champ").innerHTML = "";
    jeu = new Jeu(.1);
    gameover = false;
    miseAJour();
}


window.addEventListener("load", function () {
    nouvellePartie();
    const lien = document.getElementById("nouvelle-partie");
    lien.addEventListener("click", function (event) {
        event.preventDefault();
        nouvellePartie();
    });
});