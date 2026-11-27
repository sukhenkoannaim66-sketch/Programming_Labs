'use strict';

const iterate = (object, callback) => {
  Object.keys(object).forEach((key) => callback(key, object[key], object));
};

const store = (value) => () => value;

const contract = (fn, ...types) => {
  const resultType = types.pop();
  return (...args) => {
    types.forEach((type, i) => {
      if (args[i]?.constructor !== type) {
        throw new TypeError(`Аргумент №${i + 1} має бути ${type.name}`);
      }
    });
    const result = fn(...args);
    if (result?.constructor !== resultType) {
      throw new TypeError(`Результат має бути ${resultType.name}`);
    }
    return result;
  };
};

const obj = { a: 1, b: 2, c: 3 };
iterate(obj, (key, value) => {
  console.log({ key, value });
});

const read = store(5);
const value = read();
console.log(value); 

const add = (a, b) => a + b;
const addNumbers = contract(add, Number, Number, Number);
console.dir(addNumbers(2, 3)); 

const concat = (s1, s2) => s1 + s2;
const concatStrings = contract(concat, String, String, String);
console.dir(concatStrings('Hello ', 'world!')); 