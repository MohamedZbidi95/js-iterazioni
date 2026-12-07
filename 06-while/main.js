/*
While (dispensa "Cicli", chapter 1)
Ask the user to enter their grades, one at a time.
Keep asking until the user enters 0.
When the user enters 0, print the average of all the grades entered.

Chiedi all'utente di inserire i suoi voti, uno alla volta.
Continua a chiedere finché non inserisce 0.
Quando inserisce 0, stampa la media di tutti i voti inseriti.
*/
// https://boolean-aiwd-1.netlify.app/lezioni/js-cicli.html

let i = 0;
let grade;
let sum = 0;

while (grade !== 0) {
  grade = Number(
    prompt("Enter a grade (To calculate the average, enter 0 to finish):"),
  );
  if (grade !== 0) {
    sum += grade;
    i++;
  }
}

if (i > 0) {
  let average = sum / i;
  console.log("Sum of grades:", sum);
  console.log("Number of grades entered:", i);
  console.log("Term average:", average.toFixed(2));
} else {
  console.log("No grades entered.");
}

// toFixed(2):Taglia e arrotonda un numero a 2 cifre dopo la virgola. ES: 7.333333 diventa "7.33".

/* VERSIONE COMPLETA CON TUTTI I VARI CASI 

let i = 0;
let somma = 0;
let annullato = false;

while (true) {
  let input = prompt("Inserisci un voto (0 per terminare):");

  // 1. Se premi Annulla, input è null: interrompi tutto
  if (input === null) {
    annullato = true;
    break;
  }

  let voto = Number(input);

  // 2. Se inserisci 0, esci dal ciclo senza contarlo
  if (voto === 0) {
    break;
  }

  somma += voto;
  i++;
}

if (annullato) {
  console.log("Operazione annullata dall'utente.");
} else if (i > 0) {
  let media = somma / i;
  console.log("Somma dei voti:", somma);
  console.log("Numero di voti inseriti:", i);
  console.log("Media del trimestre:", media.toFixed(2));
} else {
  console.log("Nessun voto inserito.");
}
*/
