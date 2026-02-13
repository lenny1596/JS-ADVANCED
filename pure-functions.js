//* Pure Functions:
//? A pure function is a function that always returns the same output for the same input values.

//! example: pure function
function addTwoNumbers(num1, num2) {
  return num1 + num2;
}

console.log(addTwoNumbers(10, 20)); // Output: 30

//? NOTE: a function is considered pure when it only uses the input parameters and returns the same output,
//? without modifying or accessing outside state.

//* Impure Functions:
//? An impure function is a function that has side effects,
//? such as modifying global variables or accessing or modifying external resources.

//! example: impure function
const discount = 20;

function applyDiscount(price) {
  discount = discount + 10;
  return price - discount;
  console.log(discount); //! since console.log is a web api, using it inside a function, makes it impure
}

console.log(applyDiscount(100)); // Output: 70
console.log(discount); // Output: 30

//? NOTE: here you can see how the applyDiscount function is manipulating the outer discount variable,
//? so the return value is dependent on the external resource, if the discount is changed it will affect the return value.
//? this is why, this function is considered impure function.
//? a function is impure when it manipulates or accesses outside state.

//? NOTE: values that do not belong to a function, should not be modified inside a function.
//? NOTE: values that do not belong to a function, should not be accessed to modify the return value of a function.

//! Best Practices:
//? Always use pure functions whenever possible.
//? Use impure functions only when necessary.
