/*
Spread (dispensa "Array", chapter 5)
Merge ["React", "Vue"] and ["Node", "Express"] into one array.
Copy the first array, add "Angular" only to the copy,
and check that the original is unchanged.

Unisci ["React", "Vue"] e ["Node", "Express"] in un solo array.
Copia il primo array, aggiungi "Angular" solo alla copia,
e verifica che l'originale non sia cambiato.
*/
// https://boolean-aiwd-1.netlify.app/lezioni/js-array.html

const first = ["React", "Vue"];
const second = ["Node", "Express"];

const allTechnologies = [...first, ...second];
console.log(allTechnologies); // ["React", "Vue", "Node", "Express"]

const firstCopy = [...first];

firstCopy.push("Angular");

// check: the original is unchanged
console.log(first); // ["React", "Vue"]
console.log(firstCopy); // ["React", "Vue", "Angular"]
