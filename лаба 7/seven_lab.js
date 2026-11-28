'use strict';

const removeElement = (array, item) => {
  let index = array.indexOf(item);
  while (index !== -1) {
    array.splice(index, 1);
    index = array.indexOf(item);
  }
  return array;
};

const removeElements = (array, ...items) => {
  for (const item of items) removeElement(array, item);
  return array;
};

const unique = (array) => [...new Set(array)];

const difference = (array1, array2) =>
  array1.filter((x) => !array2.includes(x));

const numbers = [1, 2, 3, 4, 5, 6, 7];
removeElement(numbers, 5);
console.log(numbers);

const cities = ['Kiev', 'Beijing', 'Lima', 'Berlin'];
removeElement(cities, 'Lima');
removeElement(cities, 'Berlin');
console.log(cities); 

const numbers2 = [1, 2, 3, 4, 5, 6, 7];
removeElements(numbers2, 5, 1, 6);
console.log(numbers2); 

const cities2 = ['Kiev', 'Beijing', 'Lima', 'Berlin'];
removeElements(cities2, 'Lima', 'Berlin', 'Kiev');
console.log(cities2);

console.log(unique([2, 1, 1, 3, 2]));
console.log(unique(['top', 'bottom', 'top', 'left'])); 

console.log(difference([7, -2, 10, 5, 0], [0, 10]));
console.log(difference(['Beijing', 'Kiev'], ['Kiev', 'London', 'Baghdad']));

module.exports = { removeElement, removeElements, unique, difference };
