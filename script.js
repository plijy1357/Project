//lancé quand on valide le quiz
document.getElementById("quiz-form").addEventListener("submit", function (e) {
  e.preventDefault(); //évite de relancer la page sinon on perd les résultats NE PAS TOUVHER
document.querySelector("button").textContent = "Check";
 //écrit "check" dans le bouton après "try again" NE PAS TOUCHER sinon ça marche pas

const alerte = document.getElementById("alert");

  // on réinitialsie le quiz si alerte déjà montré
  if (alerte.style.display === "block") {
  
    document.querySelectorAll("input[type=radio]").forEach(input => {  //selectionne les inputs
      input.checked = false; //nettoie les reponses
    });
 
 //on efface les couleurs
    document.querySelectorAll(".question-item").forEach(q => {
      q.classList.remove("faux", "vrai");
    });


    alerte.style.display = "none"; //on cache l'alerte
    return;
  }
  // pour activer la banniere
  let gagne = true;

  // retire les styles au début de la game
  document.querySelectorAll(".question-item").forEach(q => {
    q.classList.remove("faux", "vrai");
  });


  //on regarde si parmi les questions il y a des questions dont les réponses sont selectionnéesw
  document.querySelectorAll(".question-item").forEach(question => {
    const selected = question.querySelector("input[type=radio]:checked");


    if (selected) {       //si oui, on verifie la valeur, donc on affecte la couleur
      if (selected.value === "true") {
        question.classList.add("vrai");
      } else {
        question.classList.add("faux");
        gagne = false;
      }
    } else {
      question.classList.add("faux");
      gagne = false;
    }
  });

  // si tout vrai, active alerte et tu as gagné
  if (gagne) {
    alerte.style.display = "block";
    document.querySelector("#quiz-form button").textContent = "Try Again!"; //un peu plus propre

  } else {
    alerte.style.display = "none"; //pas gagné donc pas alerte :(
  } 

});
