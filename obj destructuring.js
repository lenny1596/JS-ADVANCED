//* Object Destructuring:
//? Object destructuring is a feature in JavaScript that allows you to extract
//? properties from an object and assign them to variables.

//? binding pattern:
const person1 = { uname: "John", uage: 30, ucity: "New York" };
const { uname, uage } = person1;
console.log(uname); // "John"
console.log(uage); // 30

//? assignment pattern:
const obj1 = { a: 1, b: 2, c: ["A", "B", "C"] };
let b;
({ b: b } = obj1);
console.log(b); // 2

//* Aliasing with destructuring:
const person3 = { name: "John", age: 30, city: "New York" };
const { name: personName1, age: personAge1 } = person3;
console.log(personName1); // "John"
console.log(personAge1); // 30
console.log(name); // undefined
console.log(age); // undefined

//* Nested Object Destructuring:
const person2 = {
  name: "John",
  age: 30,
  address: { city: "New York", state: "NY" },
};

const {
  address: { city: city1, state: state1 },
} = person2;
console.log(city1); // "New York"
console.log(state1); // "NY"

//* Default values with destructuring:
const person4 = { name: "John", age: 30 };
const { name = "Unknown", age = 0, city = "Unknown" } = person4;
console.log(name); // "John"
console.log(age); // 30
console.log(city); // "Unknown"

//! When "Destructuring", the values are assigned to variables, not referenced.
//! So if the original object is modified later, the destructured variables will not be affected.

//* Array Destructuring:

//? binding pattern:
const fruits = ["Apple", "Banana", "Orange", "Kiwi", "Mango", "Watermelon"];

const [ap, ba] = fruits;
console.log(ap); // "Apple"
console.log(ba); // "Banana"

// skiping elements:
const [, , or, ki, , wa] = fruits;
console.log(or); // "Orange"
console.log(ki); // "Kiwi"
console.log(wa); // "Watermelon"

// rest operator:
const [ap1, ba1, ...fr] = fruits;
console.log(ap1); // "Apple"
console.log(ba1); // "Banana"
console.log(fr); // ["Orange", "Kiwi", "Mango", "Watermelon"]

// nested rest operator:
const [ap2, ba2, ...[, , ...fr2]] = fruits;
console.log(ap2); // "Apple"
console.log(ba2); // "Banana"
console.log(fr2); // ["Mango", "Watermelon"]

//? assignment pattern:
let aa = 10;
let bb = 20;
[aa, bb] = [bb, aa];
console.log(aa); // 20
console.log(bb); // 10
