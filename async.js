//* ====== ASYNC JS ====== *//

//* setTimeout():
//? The setTimeout() method sets a timer which executes a specified function once the timer expires.
//? The method takes two arguments: the function to execute, and the number of milliseconds to wait before executing the function.

//! syntax:
//* setTimeout(function, milliseconds);

//! example:
// const headingEl = document.createElement("h1");
// document.body.appendChild(headingEl);
// headingEl.textContent = "setTimeout";

// const button = document.createElement("button");
// button.textContent = "click me";
// document.body.appendChild(button);

// const subHeading = document.createElement("h3");
// document.body.appendChild(subHeading);

// button.addEventListener("click", () => {
//   subHeading.textContent = "button is pressed";
//   setTimeout(() => {
//     subHeading.textContent = "";
//   }, 2000);
// });

//* clearTimeout(setTimeout)):
//? The clearTimeout() method clears a timer set with setTimeout().

//! syntax:
//* clearTimeout(timer);

//* setInterval():
//? The setInterval() method sets an interval which executes a specified function at specified intervals.
//? The method takes two arguments: the function to execute, and the number of milliseconds to wait before executing the function.

//! syntax:
//* setInterval(function, milliseconds);

//! example:
// const headingEl_1 = document.createElement("h2");
// let seconds = 10;
// headingEl_1.textContent = `${seconds} seconds left.`;
// document.body.appendChild(headingEl_1);

// const timer = setInterval(() => {
//   seconds--;
//   headingEl_1.textContent = `${seconds} seconds left.`;
//   if (seconds === 0) {
//     clearInterval(timer); //? clears the interval
//     headingEl_1.textContent = `Time Expired!`;
//   }
// }, 1000);

//* clearInterval(setInterval)):
//? The clearInterval() method clears an interval set with setInterval().

//! syntax:
//* clearInterval(timer);

//* Promise():
//? The Promise object represents the eventual completion (or failure) of an asynchronous operation and its resulting value.
//? A Promise is in one of three states: pending, fulfilled, or rejected.
//? The Promise object, resolve or reject values can be accessed using then() and catch() methods.
//? We can perform further operations or handle rejects more gracefully using then() and catch() methods respectively.
//? There is also a finally method, which is executed regardless of whether the promise is fulfilled or rejected.
//? There are also static methods of the Promise object like Promise.all() and Promise.race().
//? Promise.all() method takes an array of promises and returns a single promise that resolves when all the input promises resolve. And outputs them as an array with elements in the same order.
//? Promise.race() method takes an array of promises and returns a single promise that resolves or rejects as soon as one of the input promises resolves or rejects.

//! syntax:
//* const promise = new Promise((resolve, reject) => {});

//! example:
// const newPromise = new Promise((resolve, reject) => {
//   setTimeout(() => {
//     //? try commenting out resolve or reject to see the difference
//     resolve({ firstName: "Lenny", lastName: "Boseman", age: 29 });
//     reject("Promise rejected!");
//   }, 2000);
// });

// newPromise
//   .then((data) => {
//     console.log("data:", data);
//   })
//   .catch((err) => {
//     console.log(err);
//   })
//   .finally(() => {
//     console.log("Promise completed");
//   });

// console.log(newPromise);
