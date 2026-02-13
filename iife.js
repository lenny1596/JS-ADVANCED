//* Immediately Invoked Function Expression (IIFE):

//? syntax:
(function (para1, para2) {
  // code to be executed
  return expression;
})(arg1, arg2);

//! example:
(function (num1, num2) {
  return num1 + num2;
})(10, 20);

//? IIFE's advantages:
//? 1. It prevents global variables from polluting the global namespace.
//? 2. It makes the code more readable and easier to understand.
//? 3. It can be used to create private variables within a module.

//? IIFE's disadvantages:
//? 1. It can make the code harder to debug and maintain.
//? 2. It can be less performant compared to regular functions.

//! Summary:
//? NOTE: IIFE's are often used to create private variables within a module.

//! demo:
// module
function main() {
  const counter = (function () {
    // private variable
    let count = 0;

    // private functions
    function increment() {
      count++;
      console.log(count);
    }

    function decrement() {
      count--;
      console.log(count);
    }

    // public interface
    return {
      increment: increment,
      decrement: decrement,
      // or could be written as: increment, decrement
    };
  })();
}

const myCounter = main();
console.log(myCounter.increment()); // Output: 1
console.log(myCounter.decrement()); // Output: 0
