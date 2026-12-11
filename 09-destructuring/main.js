/*
Destructuring (dispensa "Array", chapter 4)
You have the array ['Mario Rossi', 42, 'Roma', 'sviluppatore', 'italiano'].
Extract name, age and city with destructuring, skip the fourth item
and collect the rest in a separate array.
Print each variable in the console.

Hai l'array ['Mario Rossi', 42, 'Roma', 'sviluppatore', 'italiano'].
Estrai nome, età e città con il destructuring, salta la quarta voce
e raccogli il resto in un array separato.
Stampa ogni variabile in console.
*/
// https://boolean-aiwd-1.netlify.app/lezioni/js-array.html

const array = ["Mario Rossi", 42, "Roma", "sviluppatore", "italiano"];

const [nome, eta, citta, , ...other] = array;

console.log(
  `Sono ${nome}, ho ${eta} anni, vengo da ${citta}, faccio lo ${array[3]} e sono ${other}.`,
);
