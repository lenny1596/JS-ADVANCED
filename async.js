//* ====== ASYNC JS ====== *//

//* setTimeout():
//? The setTimeout() method sets a timer which executes a specified function once the timer expires.
//? The method takes two arguments: the function to execute, and the number of milliseconds to wait before executing the function.

//! syntax:
//* setTimeout(function, milliseconds);

//! example:
const headingEl = document.createElement("h1");
document.body.appendChild(headingEl);
headingEl.textContent = "setTimeout";

const button = document.createElement("button");
button.textContent = "click me";
document.body.appendChild(button);

const subHeading = document.createElement("h3");
document.body.appendChild(subHeading);

button.addEventListener("click", () => {
  subHeading.textContent = "button is pressed";
  setTimeout(() => {
    subHeading.textContent = "";
  }, 2000);
});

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
const headingEl_1 = document.createElement("h2");
let seconds = 10;
headingEl_1.textContent = `${seconds} seconds left.`;
document.body.appendChild(headingEl_1);

const timer = setInterval(() => {
  seconds--;
  headingEl_1.textContent = `${seconds} seconds left.`;
  if (seconds === 0) {
    clearInterval(timer); //? clears the interval
    headingEl_1.textContent = `Time Expired!`;
  }
}, 1000);

//* clearInterval(setInterval)):
//? The clearInterval() method clears an interval set with setInterval().

//! syntax:
//* clearInterval(timer);
