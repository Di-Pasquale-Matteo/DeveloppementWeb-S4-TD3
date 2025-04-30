class Jeu {
    constructor(probaMine) {
        this.tresor = new Tresor(Math.floor(Math.random()*20));
        this.tresor.afficher();
        this.personnage = new Personnage(Math.floor(Math.random()*20));
        this.personnage.afficher();
        this.minesPos = new Array(20);
        for (let i = 0; i < 20; i++) {
            this.minesPos[i] = new Array(20);
            for (let j = 0; j < 20; j++) {
                if ((i === 0 && (j>=this.tresor.colonne-1 && j<=this.tresor.colonne+1))
                || (i === 1 && j === this.tresor.colonne)
                || (i === 19 && (j>=this.personnage.colonne-1 && j<=this.personnage.colonne+1))
                || (i === 18 && j === this.personnage.colonne)) {
                    this.minesPos[i][j] = false;
                }
                else {
                    this.minesPos[i][j] = Math.random() <= probaMine;
                }
            }
        }
    }

    /**
     * Affiche toutes les mines
     */
    afficherMines() {
        for (let i = 0; i < 20; i++) {
            for (let j = 0; j < 20; j++) {
                if (this.minesPos[i][j]) {
                    let mine = new Mine(i,j);
                    mine.afficher();
                }
            }
        }
    }

    /**
     * Cache toutes les mines
     */
    cacherMines() {
        document.getElementById("champ").innerHTML = "";
        this.personnage.afficher();
        this.tresor.afficher();
    }

    /**
     * Renvoie le nombre de mines voisines de la position courante du joueur
     * @returns {number} nombre de mines adjacentes à la position du joueur
     */
    nbMinesVoisines() {
        let nbMines = 0;
        if (this.personnage.ligne !== 19 && this.minesPos[this.personnage.ligne + 1][this.personnage.colonne]) nbMines++;
        if (this.personnage.ligne !== 0 && this.minesPos[this.personnage.ligne - 1][this.personnage.colonne]) nbMines++;
        if (this.personnage.colonne !== 19 && this.minesPos[this.personnage.ligne][this.personnage.colonne + 1]) nbMines++;
        if (this.personnage.colonne !== 0 && this.minesPos[this.personnage.ligne][this.personnage.colonne - 1]) nbMines++;
        return nbMines;
    }

    /**
     * Indique si le joueur a gagné la partie
     * @returns {boolean} true si le joueur a gagné (position sur le trésor)
     */
    estGagne() {
        return (this.personnage.ligne === this.tresor.ligne && this.personnage.colonne === this.tresor.colonne);
    }

    /**
     * Indique si le joueur a perdu la partie
     * @returns {boolean} true si le joueur est positionné sur une mine ou son score est <= 0
     */
    estPerdu() {
        return this.personnage.score <= 0 || this.minesPos[this.personnage.ligne][this.personnage.colonne];
    }
}
