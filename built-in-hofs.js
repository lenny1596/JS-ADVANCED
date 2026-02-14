//* Built-in Higher Order Functions(HOFs):

//* map():
//? The map() function is used to create a new array by performing a specified operation on each element of an existing array.
//? The map() function returns a new array with undefined values if the callback function does not have a return statement.

//! syntax:
// array.map(function(currentElement, index, arr){ code to be executed on each element });

// - currentElement(required): The current element being processed
// - index(optional): The index of the current element
// - arr(optional): The array that `map()` was called upon

//! example:
const arr_map = [1, 2, 3, 4, 5];
const result = arr_map.map((item) => item * 2);
console.log(result); // [2, 4, 6, 8, 10]

let fruits = ["banana", "apple", "orange", "mango"];

let maparray = fruits.map((item, index) => {
  return {
    [index]: item.length,
  };
});

console.log(maparray); // [{0: 6}, {1: 5}, {2: 6}, {3: 5}]

//? properties of map():
// - map() is a pure function, meaning it doesn't modify the original array.
// - map() is a higher-order function, meaning it takes a function as an argument.
// - map() returns a new array containing the transformed elements.
// - map() can be chained with other HOFs.
// - makes code more readable and easier to understand.

// map() + filter()
const arr_map_filter = [1, 2, 3, 4, 5];
const result1 = arr_map_filter
  .map((item) => item * 2)
  .filter((item) => item > 4);
console.log(result1); // [8, 10]

//* forEach():
//? The forEach() function is used to iterate over an array and perform a specified operation on each element.

//! syntax:
// array.forEach(function(currentElement, index, arr) { code to be executed on each element });
//! example:
const arr_foreach = [1, 2, 3, 4, 5];
arr_foreach.forEach((item) => console.log(item)); // 1,2,3,4,5

//? properties of forEach():
// - forEach() is a pure function, meaning it doesn't modify the original array.
// - forEach() is a higher-order function, meaning it takes a function as an argument.
// - forEach() returns undefined and not an array, so it cannot be chained with other array methods.

//* reduce():
//? The reduce() function is used to reduce an array to a single value by performing a specified operation on each element.
//? reduce() hof is often used to calculate a single value from an array.
//? It could be a total sum, a maximum value, a minimum value, etc.

//! syntax:
// array.reduce(function(accumulator, currentValue, currentIndex, array) { code to be executed on each element }, initialValue);

//! example:
// add all numbers
const arr_reduce = [1, 2, 3, 4, 5];
const sum = arr_reduce.reduce((acc, item) => {
  return acc + item;
}, 0);
console.log(sum); // 15

// find max number
const maxarr = [3, 7, 2, 9, 5];
const max = maxarr.reduce((acc, curr) => (curr > acc ? curr : acc), maxarr[0]);
console.log(max); // 9

// flatten array of arrays
const nested = [
  [1, 2],
  [3, 4],
  [5, 6],
];
const flat = nested.reduce((acc, curr) => [...acc, ...curr], []);
console.log(flat); // [1, 2, 3, 4, 5, 6]

// count occurrences
const fruitsarr = ["apple", "banana", "apple", "orange", "banana", "apple"];
const count = fruitsarr.reduce((acc, curr) => {
  acc[curr] = (acc[curr] || 0) + 1;
  return acc;
}, {});
console.log(count); // { apple: 3, banana: 2, orange: 1 }

//? properties of reduce():
// - reduce() is a pure function, meaning it doesn't modify the original array.
// - reduce() is a higher-order function, meaning it takes a callback function as its first argument.
// - reduce() returns a single value and not an array, so you can only chain methods that work with a single value.

//Todo: Problems on Built-in Higher Order Functions(HOFs):
//todo: 1. map():

// Complete the transformNumbers function
const numbers = [2, 4, 6, 8, 7];

function transformNumbers(numbers) {
  // Implement your function here
  // Use the map function to apply the transformations to each element
  // Square the number, and if it's even, double its value after squaring it
  return numbers.map((num) => {
    let squared = num * num;
    if (squared % 2 === 0) {
      squared *= 2;
    }

    return squared;
  });
}

const transformedNumbers = transformNumbers(numbers);
console.log(transformedNumbers); // [8, 64, 216, 512, 49]
