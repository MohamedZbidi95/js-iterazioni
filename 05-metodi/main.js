/*
Methods (dispensa "Array", chapter 3)
Start from the array ["rosso", "verde", "blu", "giallo"].
- add "viola" at the end;
- remove the first element;
- check if "blu" is in the array;
- copy the first two elements into a new array;
- join all the elements into one string, separated by " | ".

Parti dall'array ["rosso", "verde", "blu", "giallo"].
- aggiungi "viola" alla fine;
- rimuovi il primo elemento;
- controlla se "blu" è presente;
- copia i primi due elementi in un nuovo array;
- unisci tutti gli elementi in una stringa, separati da " | ".
*/
// https://boolean-aiwd-1.netlify.app/lezioni/js-array.html

const colors = ["rosso", "verde", "blu", "giallo"];

// push: add "viola" at the end
colors.push("viola");

// shift: remove the first element ("rosso")
colors.shift();
console.log(colors);

// includes: check if "blu" is in the array → true / false
console.log(colors.includes("blu"));

// slice: copy the first two elements into a new array (end index excluded)
const firstTwoColors = colors.slice(0, 2);
console.log(firstTwoColors);

// join: join all the elements into one string, separated by " | "
const colorsString = colors.join(" | ");
console.log(colorsString);
