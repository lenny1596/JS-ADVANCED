//* Callback Functions:
//? A callback function is a function that is passed as an argument to another function,
//? and is executed inside the outer function.
//? It is often used to handle asynchronous operations,
//? where the outer function waits for the callback function to complete before proceeding.

//! Syntax:
//? function outerFunction(callback) {
//?   // code to be executed
//?   callback(); // calling the callback function
//? }

//! Example:
function greet(wish) {
  return `${wish}, welcome to the course!`;
}

function sayHi() {
  return `Hi!`;
}

function sayHello() {
  return `Hello!`;
}

greet(sayHi); // "Hi, welcome to the course!"
greet(sayHello); // "Hello, welcome to the course!"

//? Here we are passing a function as an argument to another function.
