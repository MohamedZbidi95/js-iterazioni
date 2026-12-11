/*
Final exercise (dispensa "Array")
Create an array of 5 programming languages.
- show it with console.table() and print its length;
- with a loop, print only the names longer than 4 characters;
- add a sixth language;
- remove the first one;
- check if "Python" is in the array;
- join the elements with " - ";
- with destructuring, extract the first two items and collect the rest;
- clone the array with spread, and add a language only to the copy.

Crea un array di 5 linguaggi di programmazione.
- mostralo con console.table() e stampa la sua lunghezza;
- con un ciclo, stampa solo i nomi più lunghi di 4 caratteri;
- aggiungi un sesto linguaggio;
- rimuovi il primo;
- controlla se "Python" è presente;
- unisci gli elementi con " - ";
- con il destructuring, estrai i primi due elementi e raccogli il resto;
- clona l'array con lo spread, e aggiungi un linguaggio solo alla copia.
*/

// https://boolean-aiwd-1.netlify.app/lezioni/js-array.html

const languages = ["Python", "Java", "C", "PHP", "JavaScript"];

// 1. show the array as a table and print its length
console.table(languages);
console.log(languages.length);

// 2. loop: print only the names longer than 4 characters
for (let i = 0; i < languages.length; i++) {
  if (languages[i].length > 4) console.log(languages[i]);
}

// 3. push: add a sixth language at the end
languages.push("TypeScript");

// 4. shift: remove the first language ("Python")
languages.shift();

// 5. includes: check if "Python" is in the array → false
console.log(languages.includes("Python"));

// 6. join: one string, separated by " - "
const languagesString = languages.join(" - ");
console.log(languagesString);

// 7. destructuring: first two items + the rest
const [firstLanguage, secondLanguage, ...otherLanguages] = languages;
console.log(firstLanguage);
console.log(secondLanguage);
console.log(otherLanguages);

// 8. spread: clone the array and add a language only to the copy
const languagesCopy = [...languages];
languagesCopy.push("Rust");
console.log(languagesCopy);
console.log(languages); // the original is unchanged
