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

//? When a Promise is rejected in JavaScript, the rejection is automatically caught and handled by the catch block if one is present after the then block(s).
//? If no catch block is present, the rejection will be propagated to the global error handler, and an unhandled promise rejection error may be shown in the console.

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

//* Async / Await:
//? The async keyword is used to define an asynchronous function.
//? The await keyword is used to pause the execution of the function until the promise is resolved.
//? The return keyword is used to return the resolved value of the promise.
//? The try / catch block is used to handle errors.
//? The finally block is used to execute code regardless of whether the promise is resolved or rejected.

//! syntax:
// async function functionName() {
//   try {
//     const response = await functionName() / http request / promise;
//     //? code to be executed
//   } catch (error) {
//     //? code to be executed if an error occurs
//   } finally {
//     //? code to be executed regardless of whether the promise is resolved or rejected
//   }
// }

//! example:
// async function getData() {
//   try {
//     const response = await fetch("https://jsonplaceholder.typicode.com/users");
//     const data = await response.json();
//     console.log(data);
//   } catch (error) {
//     console.log(error);
//   } finally {
//     console.log("Promise completed");
//   }
// }
// getData();

//* Event Loop:
//? The event loop is a mechanism that allows JavaScript to handle multiple events and tasks in a non-blocking manner.
//? It works by executing code in a task queue, and processing events as they are added to the task queue.
//? The event loop is responsible for handling timers, I/O operations, and other asynchronous operations.

//? The process is like this, synchronous code is executed first i.e, added to the call stack first.
//? Then the timers and I/O operations are added to the task queue.
//? Now the task queue must wait for the call stack to be empty i.e, no synchronous code is running,
//? then the event loop starts processing the events in the task queue.

//? Promises have a higher priority than timers and I/O operations.
//? However, promises are added to microtasks queue.
//? The microtasks queue is executed after the call stack is empty (No synchronous code is running),
//? but before the events in the task queue are processed (added to the call stack).
