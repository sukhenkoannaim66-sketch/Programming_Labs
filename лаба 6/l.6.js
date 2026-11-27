'use strict';

const pipe = (...fns) => {
  for (const fn of fns) {
    if (typeof fn !== 'function') throw new Error('Аргумент не є функцією');
  }
  return (x) => fns.reduce((acc, fn) => fn(acc), x);
};

const compose = (...fns) => {
  const handlers = [];
  const f = (x) => {
    try {
      return fns.reduceRight((acc, fn) => fn(acc), x);
    } catch (error) {
      handlers.forEach((handler) => handler(error));
      return undefined;
    }
  };
  f.on = (event, handler) => {
    handlers.push(handler);
  };
  return f;
};

const inc = (x) => ++x;
const twice = (x) => x * 2;
const cube = (x) => x ** 3;

console.log(pipe(inc, twice, cube)(5)); 
console.log(pipe(inc, inc)(7)); 
try {
  pipe(inc, 7, cube);
} catch (e) {
  console.log('Помилка:', e.message);
}

console.log(compose(inc, twice)(5));
const fail = () => {
  throw new Error('щось пішло не так');
};
const f = compose(inc, fail, twice);
f.on('error', (e) => console.log('Підписник:', e.message));
console.log(f(5)); 