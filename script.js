	let Maliste = JSON.parse(localStorage.getItem("listetache")) || [];
function ajouterMaTache(){
	let valeurTache = document.getElementById("tache").value;
	let valeurDate = document.getElementById("reservation-date").value;
	let total = { date: valeurDate, tache: valeurTache };
	Maliste.push(total);
	localStorage.setItem("listetache", JSON.stringify(Maliste));
	document.getElementById("tache").value = "";
	console.log("Liste mise à jour :", Maliste);
}
document.getElementById("btn-ajouter").addEventListener("click", ajouterMaTache);


function afficherListe() {
    let zoneListe = document.getElementById("liste-affichage");
    
    // On vide la liste actuelle pour ne pas doubler les éléments
    zoneListe.innerHTML = "";

    // On boucle sur chaque tâche du tableau
    Maliste.forEach((item,index) => {
        // 1. Créer la balise <li>
        let li = document.createElement("li");
        
        // 2. Remplir la balise avec le texte et la date
        li.innerText = `${index + 1}. ${item.tache} - (prévue le : ${item.date})`;

        let btnSuppr = document.createElement("button");
        btnSuppr.innerText = "❌";
        btnSuppr.onclick = () => supprimerTache(index);

        li.appendChild(btnSuppr);
        zoneListe.appendChild(li);
        
  
        
    });
}
afficherListe();
// On dit au bouton "Afficher" d'exécuter la fonction quand on clique
document.getElementById("btn-afficher").addEventListener("click", afficherListe);

function supprimerTache(index) {
    // 1. On retire l'élément du tableau JavaScript
    Maliste.splice(index, 1);

    // 2. On met à jour le LocalStorage avec le nouveau tableau
    localStorage.setItem("listetache", JSON.stringify(Maliste));

    // 3. On rafraîchit l'affichage pour que la ligne disparaisse
    afficherListe();
}