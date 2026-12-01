/*
Index (dispensa "Array", chapter 2)
Create an array of 5 integers.
Use a for loop to print only the numbers greater than 5.
Print the length of the array.

Crea un array di 5 numeri interi.
Usa un ciclo for per stampare solo i numeri maggiori di 5.
Stampa la lunghezza dell'array.
*/
// https://boolean-aiwd-1.netlify.app/lezioni/js-array.html

const numbers = [10, 6, 4, 8, 20];

for (let i = 0; i < numbers.length; i++) {
  if (numbers[i] > 5) console.log(numbers[i]);
}

console.log(numbers.length);
