//* Built-in Higher Order Functions(HOFs):

//* map():
//? The map() function is used to create a new array by performing a specified operation on each element of an existing array.
//? The map() function returns a new array with undefined values if the callback function does not have a return statement.

//! syntax:
// array.map(function(currentElement, index, arr){ code to be executed on each element });
// array.map(function(currentElement, index, arr) => code to be executed on each element); // arrow function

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

// map() + filter()
const arr_map_filter = [1, 2, 3, 4, 5];
const result1 = arr_map_filter
  .map((item) => item * 2)
  .filter((item) => item > 4);
console.log(result1); // [8, 10]

//? properties of map():
// - map() is a pure function, meaning it doesn't modify the original array.
// - map() is a higher-order function, meaning it takes a function as an argument.
// - map() returns a new array containing the transformed elements.
// - map() can be chained with other HOFs.
// - makes code more readable and easier to understand.

//* forEach():
//? The forEach() function is used to iterate over an array and perform a specified operation on each element.

//! syntax:
// array.forEach(function(currentElement, index, arr) { code to be executed on each element });
// array.forEach(function(currentElement, index, arr) => code to be executed on each element); // arrow function

//! example:
const arr_foreach = [1, 2, 3, 4, 5];
arr_foreach.forEach((item) => console.log(item)); // 1,2,3,4,5

const arr_foreach2 = [1, 2, 3, 4, 5];
arr_foreach2.forEach((item, index) => console.log(item, index)); // 1,0, 2,1, 3,2, 4,3, 5,4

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
// array.reduce(function(accumulator, currentValue, currentIndex, array) => code to be executed on each element, initialValue); // arrow function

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

//* filter():
//? The filter() function is used to create a new array by filtering out elements from an existing array,
//?  based on a specified condition.

//! syntax:
// array.filter(function(currentElement, index, arr){ return true to keep element, false to discard element });
// array.filter(function(currentElement, index, arr) => return true to keep element, false to discard element); // arrow function

//! example:
// filter out numbers less than 3
const arr_filter = [1, 2, 3, 4, 5];
const result2 = arr_filter.filter((item) => item > 3);
console.log(result2); // [4, 5]

// filter out negative numbers
const arr_filter2 = [1, 2, -3, 4, -5, 6, -7];
const result3 = arr_filter2.filter((item) => item > 0);
console.log(result3); // [1, 2, 4, 6]

// filter out positive numbers
const arr_filter3 = [1, 2, -3, 4, -5, 6, -7];
const result4 = arr_filter3.filter((item) => item < 0);
console.log(result4); // [-3, -5, -7]

// filter out the falsy values
const arr_filter4 = [0, false, null, undefined, "", NaN, true, 1];
const result5 = arr_filter4.filter(Boolean);
console.log(result5); // [true, 1]

//? properties of filter():
// - filter() is a pure function, meaning it doesn't modify the original array.
// - filter() is a higher-order function, meaning it takes a callback function as its argument.
// - filter() returns an array of filtered elements.
// - filter() always returns an array, even if no elements match the condition (returns an empty array).
// - filter() can be chained with other hofs because it returns an array.

//* find():
//? The find() function is used to find the first element in an array that matches a specified condition.
//? It returns the first element that matches the condition, or undefined if no match is found.

//! syntax:
// array.find(function(currentElement, index, arr){ returns element if found, undefined if not found });
// array.find(function(currentElement, index, arr) => returns element if found, undefined if not found); // arrow function

//! example:
// find first even number:
const numbers_even = [1, 3, 4, 5, 6, 7];
const firstEven = numbers_even.find((num) => num % 2 === 0);
console.log(firstEven); // 4

// find object in array:
const users = [
  { id: 1, name: "Alice" },
  { id: 2, name: "Bob" },
  { id: 3, name: "Charlie" },
];

const user = users.find((u) => u.name === "Bob");
console.log(user); // { id: 2, name: 'Bob' }

// when not found (returns undefined):
const notFound = users.find((u) => u.name === "Bose");
console.log(notFound); // undefined

const names = ["Alice", "John", "Michael", "Emma", "Sophia", "James"];

function findNames(names, peopleName) {
  const found = names.find((name) => name === peopleName);

  // find() returns undefined if not found
  return found !== undefined ? found : "Name not found";
}

console.log(findNames(names, "John")); // Output: "John"
console.log(findNames(names, "Andrew")); // Output: "Name not found"

//? properties of find():
// - find() is a pure function, meaning it doesn't modify the original array.
// - find() is a higher-order function, meaning it takes a callback function as its argument.
// - find() returns the first element that matches the condition, or undefined if no match is found.
// - find() returns a single value and not an array, so you can only chain methods that work with a single value.
// - find() stops as soon as it finds the first element that matches the condition. Efficient for finding a single element.

//* findIndex():
//? The findIndex() function is used to find the index of the first element in an array that matches a specified condition.
//? It returns the index of the first element that matches the condition, or -1 if no match is found.

//! syntax:
// array.findIndex(function(currentElement, index, arr){ returns index if found, -1 if not found });
// array.findIndex(function(currentElement, index, arr) => returns index if found, -1 if not found); // arrow function

//! example:
// find index of first even number:
const numbers_even2 = [1, 3, 4, 5, 6, 7];
const firstEvenIndex = numbers_even2.findIndex((num) => num % 2 === 0);
console.log(firstEvenIndex); // 2

// find index of object in array:
const users2 = [
  { id: 1, name: "Alice" },
  { id: 2, name: "Bob" },
  { id: 3, name: "Charlie" },
];

const userIndex = users2.findIndex((u) => u.name === "Bob");
console.log(userIndex); // 1

// when not found (returns -1):
const notFoundIndex = users2.findIndex((u) => u.name === "Bose");
console.log(notFoundIndex); // -1

//? properties of findIndex():
// - findIndex() is a pure function, meaning it doesn't modify the original array.
// - findIndex() is a higher-order function, meaning it takes a callback function as its argument.
// - findIndex() returns the index of the first element that matches the condition, or -1 if no match is found.
// - findIndex() returns a single value and not an array, so you can only chain methods that work with a single value.
// - findIndex() stops as soon as it finds the first element that matches the condition. Efficient for finding a single element.
// - findIndex() returns the index position (0-based), not the element itself.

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
