/*
Do While (dispensa "Cicli", chapter 2)
Ask the user to enter the PIN.
If the value is different from 1234, print an error message and ask again.
When the value is correct, print a welcome message.

Chiedi all'utente di inserire il PIN.
Se inserisce un valore diverso da 1234, stampa un messaggio di errore e ripeti la richiesta.
Quando il valore è corretto, stampa un messaggio di benvenuto.
*/
// https://boolean-aiwd-1.netlify.app/lezioni/js-cicli.html

let pin;

do {
  pin = Number(prompt("Enter PIN:")); // chiede all'utente di inserire PIN

  if (pin !== 1234) {
    // controllo
    console.log("Incorrect PIN!");
  }
} while (pin !== 1234); // se la risposta NON è 1234, ripete

console.log("Correct PIN!");
