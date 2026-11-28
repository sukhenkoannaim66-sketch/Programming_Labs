'use strict';

const removeElements = (array, ...items) => {
  const toRemove = new Set(items);
  return array.filter((x) => !toRemove.has(x));
};

const removeElement = (array, item) => removeElements(array, item);

const unique = (array) => {
  const seen = new Set();
  return array.filter((x) => {
    if (seen.has(x)) return false;
    seen.add(x);
    return true;
  });
};

const difference = (array1, array2) => {
  const exclude = new Set(array2);
  return array1.filter((x) => !exclude.has(x));
};

const numbers = [1, 2, 3, 4, 5, 6, 7];
console.log(removeElement(numbers, 5));

const cities = ['Kiev', 'Beijing', 'Lima', 'Seul'];
console.log(removeElement(removeElement(cities, 'Lima'), 'Berlin'));

console.log(removeElements(numbers, 5, 1, 6));
console.log(removeElements(cities, 'Lima', 'Berlin', 'Kiev'));

console.log(unique([2, 1, 1, 3, 2]));
console.log(unique(['top', 'bottom', 'top', 'left']));

console.log(difference([7, -2, 10, 5, 0], [0, 10]));
console.log(difference(['Beijing', 'Kiev'], ['Kiev', 'London', 'Baghdad']));
