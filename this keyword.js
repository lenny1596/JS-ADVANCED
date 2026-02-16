//* This:
//? The this keyword refers to the object that is currently executing the code.
//? It is used to access and manipulate properties and methods of the current object.

//? In a global variable, 'this' refers to the global window object.
//? In a regular function, 'this' refers to the global window object.
//? In a method, 'this' refers to the object that owns the method.
//? In a constructor, 'this' refers to the newly created object.
//? In an event handler, 'this' refers to the element that triggered the event.

//! example:
console.log(this); // here 'this' refers to global window object.

function myFunction() {
  console.log(this);
}

myFunction(); // here 'this' refers to global window object.

//? NOTE: In 'strict' mode, the 'this' keyword refers to undefined because in strict mode,
//? the 'this' keyword is not bound to global window object.

//? In an arrow function, 'this' refers to the parent scope,
//? if the arrow function is a method, it refers to the object that owns the method.
//? if the arrow function is defined in a global scope, it refers to the global window object.

const person = {
  name: "John Doe",
  age: 30,
  greet: function () {
    console.log(
      "Hello, my name is " +
        this.name +
        " and I am " +
        this.age +
        " years old.",
    );
  },
};

person.greet(); // here 'this' refers to person object

const button = document.getElementById("myButton");
button.addEventListener("click", function () {
  console.log(this); // here 'this' refers to button element
});

class Person {
  constructor(name, age) {
    this.name = name; // here 'this' refers to Person object
    this.age = age; // here 'this' refers to Person object
  }

  greet() {
    console.log(
      "Hello, my name is " +
        this.name +
        " and I am " +
        this.age +
        " years old.",
    );
  }
}

const user = new Person("Jane Doe", 28);

//*************************************************************
// Comprehensive Guide to 'this' Keyword in JavaScript
//*************************************************************

//? The 'this' keyword is one of the most misunderstood concepts in JavaScript.
//? Its value is determined by how a function is called, not where it is defined.
//? This dynamic nature makes it crucial to understand the different binding rules.

//** 1. Default Binding (Global Object) **
//? When a function is called without any explicit owner, 'this' defaults to the global object (window in browsers, global in Node.js).
//? In strict mode, 'this' will be 'undefined' in this scenario, preventing accidental global object pollution.

function showThis() {
  console.log("Default Binding:", this);
}
showThis(); // 'this' will be the global object (window/global) or undefined in strict mode.

("use strict");
function showThisStrict() {
  console.log("Default Binding (Strict Mode):");
  console.log(this); // 'this' will be undefined
}
showThisStrict();

//** 2. Implicit Binding (Object Method) **
//? When a function is called as a method of an object, 'this' refers to the object that owns the method.
//? This is the most common and intuitive way 'this' is used.

const car = {
  brand: "Toyota",
  model: "Camry",
  displayInfo: function () {
    console.log(`Implicit Binding: This is a ${this.brand} ${this.model}.`);
  },
};
car.displayInfo(); // 'this' refers to the 'car' object

//? Important: If a method is assigned to a different variable and then called, 'this' will lose its implicit binding and revert to default binding.
const displayCar = car.displayInfo;
displayCar(); // 'this' will be the global object or undefined in strict mode

//** 3. Explicit Binding (.call(), .apply(), .bind()) **
//? You can explicitly set the value of 'this' using the 'call', 'apply', and 'bind' methods available on all functions.

//*** .call(thisArg, arg1, arg2, ...) ***
//? Invokes the function immediately with 'this' set to 'thisArg'.
//? Arguments are passed individually.

function greetUser(greeting, farewell) {
  console.log(`${greeting}, ${this.name}. ${farewell}`);
}
const user1 = { name: "Alice" };
greetUser.call(user1, "Hi", "Goodbye!"); // 'this' refers to 'user1'

//*** .apply(thisArg, [argsArray]) ***
//? Invokes the function immediately with 'this' set to 'thisArg'.
//? Arguments are passed as an array.

const user2 = { name: "Bob" };
greetUser.apply(user2, ["Hello", "See you!"]); // 'this' refers to 'user2'

//*** .bind(thisArg, arg1, arg2, ...) ***
//? Returns a *new* function with 'this' permanently bound to 'thisArg'.
//? The bound function can be invoked later.

const user3 = { name: "Charlie" };
const boundGreet = greetUser.bind(user3, "Hey");
boundGreet("Later!"); // 'this' is permanently bound to 'user3'

//** 4. New Binding (Constructor Functions/Classes) **
//? When a function is called with the 'new' keyword, a new object is created, and 'this' refers to that newly created object.
//? This is how constructor functions and ES6 classes work.

class Animal {
  constructor(name, species) {
    this.name = name; // 'this' refers to the new Animal instance
    this.species = species;
    this.introduce = function () {
      console.log(`New Binding: I am ${this.name}, a ${this.species}.`);
    };
  }
}
const dog = new Animal("Buddy", "Dog");
dog.introduce(); // 'this' refers to 'dog'

class Vehicle {
  constructor(type) {
    this.type = type; // 'this' refers to the new Vehicle instance
  }
  start() {
    console.log(`New Binding (Class): The ${this.type} is starting.`);
  }
}
const carInstance = new Vehicle("Car");
carInstance.start(); // 'this' refers to 'carInstance'

//** 5. Arrow Functions (Lexical 'this') **
//? Arrow functions do not have their own 'this' context.
//? Instead, 'this' in an arrow function is lexically scoped, meaning it inherits 'this' from its immediate enclosing (parent) scope.
//? This makes arrow functions particularly useful for callbacks where you want to preserve the 'this' context of the surrounding code.

const manager = {
  name: "David",
  team: ["Eve", "Frank"],
  showTeam: function () {
    console.log(`Lexical 'this' (Outer): Manager: ${this.name}`); // 'this' refers to 'manager'
    this.team.forEach((member) => {
      // 'this' in the arrow function inherits from the 'showTeam' method's scope
      console.log(
        `Lexical 'this' (Inner Arrow): ${member} reports to ${this.name}.`,
      );
    });
  },
  // Example of an arrow function method (inherits 'this' from global scope in this context, NOT the object)
  // This is generally not recommended for object methods unless specifically desired.
  arrowMethod: () => {
    console.log("Lexical 'this' (Arrow Method):");
    console.log(this); // 'this' inherits from global scope (window/global) or undefined in strict mode
  },
};
manager.showTeam();
manager.arrowMethod();

//? Contrast this with a regular function in a callback, which would lose 'this' context:
const anotherManager = {
  name: "Grace",
  team: ["Heidi", "Ivan"],
  showTeamLostContext: function () {
    console.log(`Lost Context (Outer): Manager: ${this.name}`);
    this.team.forEach(function (member) {
      // 'this' here defaults to global object or undefined in strict mode
      console.log(
        `Lost Context (Inner Regular): ${member} reports to ${this.name}. (This will be wrong!)`,
      );
      console.log(this); // global object or undefined
    });
  },
};
anotherManager.showTeamLostContext();

//** 6. 'this' in Event Listeners **
//? As you noted, in a traditional function expression used as an event handler, 'this' refers to the DOM element that triggered the event.
//? If an arrow function is used as an event handler, 'this' will be lexically scoped to the context where the listener was defined.

// Assuming 'myButton' exists in the HTML
// const button = document.getElementById("myButton"); // Your original example
// button.addEventListener("click", function() {
//   console.log("Event Listener (Regular Function):", this); // 'this' is the button element
// });

// Example with arrow function (if 'this' should refer to the surrounding scope)
const app = {
  name: "My App",
  init: function () {
    const appButton = document.createElement("button");
    appButton.id = "appButton";
    appButton.textContent = "Click Me (App 'this')";
    document.body.appendChild(appButton);

    appButton.addEventListener("click", () => {
      console.log("Event Listener (Arrow Function):", this); // 'this' refers to 'app' object
      console.log(`${this.name} processed the click.`);
    });
  },
};
// app.init(); // Uncomment to run this example in a browser environment

//** 7. 'this' in Global Scope **
//? In the global execution context (outside any function), 'this' refers to the global object (window in browsers, global in Node.js).
//? Even in strict mode, 'this' in the global scope still refers to the global object.

console.log("Global Scope 'this':", this);

//** 8. The 'this' Precedence Rules **
//? When multiple binding rules could apply, 'this' follows a specific order of precedence:
//? 1. New Binding (most precedence - 'new' keyword)
//? 2. Explicit Binding (.call(), .apply(), .bind())
//? 3. Implicit Binding (method call on an object)
//? 4. Default Binding (least precedence - standalone function call)

// Example demonstrating precedence (Explicit over Implicit)
const myObject = {
  value: 10,
  getValue: function () {
    console.log("Precedence (Implicit):", this.value);
  },
};
const anotherObject = {
  value: 20,
};

myObject.getValue(); // Implicit Binding: 10
myObject.getValue.call(anotherObject); // Explicit Binding overrides Implicit: 20

//*************************************************************
// Common Pitfalls and Solutions
//*************************************************************

//? Losing 'this' context is a common issue, especially with callbacks and asynchronous operations.

// Example of context loss
const timerObject = {
  count: 0,
  start: function () {
    console.log("Timer start 'this':", this); // 'this' refers to timerObject
    setInterval(function () {
      // 'this' here defaults to global object/undefined, NOT timerObject
      this.count++; // Error or affects global object if not in strict mode
      console.log("Timer interval 'this':", this);
      // console.log("Current count (wrong 'this'):", this.count);
    }, 1000);
  },
};
// timerObject.start(); // Uncomment and run in browser console to see the issue

// Solutions to context loss:

// 1. Using a variable (e.g., 'that' or 'self') to capture 'this'
const timerObjectFix1 = {
  count: 0,
  start: function () {
    const that = this; // Capture 'this'
    setInterval(function () {
      that.count++;
      console.log("Fix 1 (captured 'this'):", that.count);
    }, 1000);
  },
};
// timerObjectFix1.start();

// 2. Using .bind() to create a new function with bound 'this'
const timerObjectFix2 = {
  count: 0,
  start: function () {
    setInterval(
      function () {
        this.count++;
        console.log("Fix 2 (bound 'this'):", this.count);
      }.bind(this),
      1000,
    ); // Bind 'this' of 'start' method to the callback
  },
};
// timerObjectFix2.start();

// 3. Using an arrow function (most common and idiomatic solution for callbacks)
const timerObjectFix3 = {
  count: 0,
  start: function () {
    setInterval(() => {
      this.count++; // 'this' lexically inherits from 'start' method's scope
      console.log("Fix 3 (arrow function 'this'):", this.count);
    }, 1000);
  },
};
// timerObjectFix3.start();

//*************************************************************
// Conclusion
//*************************************************************

//? Understanding 'this' is fundamental to mastering JavaScript, especially when working with objects, classes, and asynchronous code.
//? Always consider the *invocation context* to determine what 'this' will refer to.
