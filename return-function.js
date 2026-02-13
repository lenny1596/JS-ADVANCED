//* Return Functions:
//? A return function is a function that returns another function as its value.

//! Syntax:
//? function outerFunction() {
//?   return function innerFunction() {
//?     // code to be executed
//?   };
//? }

//*! Example:
function outerFunction(message) {
  return function (wish) {
    console.log(`${wish} ${message}`);
  };
}

const innerFunction = outerFunction("I hope you are having a nice day"); // function (wish) {...}
innerFunction("Hello,"); // Hello, I hope you are having a nice day

//? another way to call the function:
outerFunction("I hope you are having a nice day")("Hello,"); // Hello, I hope you are having a nice day

//? It is often used to create higher-order functions,
//? which are functions that take other functions as arguments or return functions as their values.
