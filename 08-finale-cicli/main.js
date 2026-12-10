/*
Final exercise (dispensa "Cicli")
The computer picks a secret number: 7.
Ask the user to guess it with prompt.
Each time the user is wrong, print if the number is too high or too low.
Keep asking until the user guesses it.
When the user guesses it, print how many attempts it took.

Il computer sceglie un numero segreto: 7.
Chiedi all'utente di indovinarlo con prompt.
Ogni volta che sbaglia, stampa se il numero inserito è troppo alto o troppo basso.
Continua finché l'utente non indovina.
Quando indovina, stampa in quanti tentativi ci è riuscito.
*/
// https://boolean-aiwd-1.netlify.app/lezioni/js-cicli.html

const numeroSegreto = 7;
let userNumber;
let i = 0;

do {
  userNumber = Number(
    prompt(
      "Ehi genio della lampada, ti sgancio 100 euro sull'unghia se indovini il numero che ho in testa (da 0 a 10)!",
    ),
  );

  i++;

  if (userNumber === numeroSegreto - 1) {
    console.log(
      "Fuoco fuochino! Ci sei quasi, ma il numero segreto è più alto.",
    );
  } else if (userNumber === numeroSegreto + 1) {
    console.log(
      "Fuoco fuochino! Ci sei quasi, ma il numero segreto è più basso.",
    );
  } else if (userNumber < numeroSegreto) {
    console.log(
      "Troppo basso! Stai raschiando il fondo del barile, punta più in alto.",
    );
  } else if (userNumber > numeroSegreto) {
    console.log(
      "Esagerato! È più grande del numero che stavo pensando... ma sai contare fino a 10?",
    );
  } else {
    console.log("Wow, ce l'hai fatta! Non ci avrei scommesso un centesimo.");
  }
} while (userNumber !== numeroSegreto);

console.log(
  `I 100 euro sono tuoi, ma visto che hai usato ${i} tentativi per un numero da 0 a 10, il caffè lo offri tu!`,
);
