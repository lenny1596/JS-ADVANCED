//* Higher Order Functions:
//? A higher-order function is a function that accepts a function as an argument or returns a function as its value.

//! Syntax:
//* function outerFunction() {
//*   return function innerFunction() {
//*     // code to be executed
//*   };
//* }

//* const innerFunction = outerFunction();
//* innerFunction(); // calling the inner function

//! Example:
function outerFunction(message) {
  return function (wish) {
    console.log(`${wish} ${message}`);
  };
}

const innerFunction = outerFunction("I hope you are having a nice day"); // function (wish) {...}
innerFunction("Hello,"); // Hello, I hope you are having a nice day

//todo: Higher order functions are often used where there are almost similar functions that perform different tasks.

//! demo no. 1:
const arr = [1, 3, 4, 56, 46, 23, 53, 66, 67, 86, 24, 43];
function squared(arr) {
  const squaredArr = [];
  for (let num of arr) {
    squaredArr.push(num ** 2);
  }
  return squaredArr;
}

function cubed(arr) {
  const cubedArr = [];
  for (let num of arr) {
    cubedArr.push(num ** 3);
  }
  return cubedArr;
}

console.log(squared(arr)); // [1, 9, 16, 3136, 46656, 1156, 1764, 4096, 46656, 7776, 576, 1296]
console.log(cubed(arr)); // [1, 27, 64, 7776, 46656, 1296, 1764, 4096, 46656, 7776, 576, 1296]

//* As you can see, in demo no. 1 both functions (squared and cubed) are almost similar in code with the only difference being the operation they perform.
//* This is where higher order functions come in handy.
//* By using higher order functions, you can create functions that perform similar tasks but with different operations.

//! demo no. 2:
function higherOrderFunction(arr, func) {
  const newArr = [];
  for (let num of arr) {
    newArr.push(func(num));
  }
  return newArr;
}

console.log(higherOrderFunction(arr, squaredNum));
console.log(higherOrderFunction(arr, cubedNum));

function squaredNum(num) {
  return num ** 2;
}

function cubedNum(num) {
  return num ** 3;
}

//* In demo no. 2, we have a higher order function called "higherOrderFunction" that takes an "array" and a function as arguments.
//* It then loops through the array and applies the function to each element to create a new array of transformed values.
//* All the similarity between the functions "squared" and "cubed" function are abstracted away by the higher order function "higherOrderFunction".

//? In javascript, functions are first-class citizens, meaning they can be treated like any other value.
//? This includes passing them as arguments to other functions and returning them as values from other functions or saving them in variables.
