//* ---- OBJECT-ORIENTED PROGRAMMING (OOP) IN JAVASCRIPT ---- *//

//? NOTE: JavaScript is a prototype-based, object-oriented programming language.
//? While it doesn't have classical OOP features like classes (until ES6),
//? it implements OOP concepts through prototypes and objects.

//* ============================================
//* THE 4 PILLARS OF OOP
//* ============================================

//? Object-Oriented Programming is built on 4 core principles:
//?
//? 1. ENCAPSULATION  - Bundling data (properties) and methods together inside an object,
//?                     and restricting direct access to internal details.
//?                     → Achieved via: private fields (#), getters/setters, closures.
//?
//? 2. ABSTRACTION    - Hiding complex implementation details and exposing only what is
//?                     necessary for the outside world to use.
//?                     → Achieved via: methods that hide internal logic, private fields.
//?
//? 3. INHERITANCE    - A class (child) can inherit properties and methods from another
//?                     class (parent), promoting code reuse.
//?                     → Achieved via: extends, super, prototype chain.
//?
//? 4. POLYMORPHISM   - Different objects can respond to the same method call in their
//?                     own way (method overriding / duck typing).
//?                     → Achieved via: method overriding in subclasses.

//* ============================================
//* KEY TERMS: INSTANCE & REFERENCE
//* ============================================

//? Before diving in, it's important to understand two terms used heavily in OOP:

//* INSTANCE:
//? An instance is a specific object created from a class or constructor function.
//? Think of a class as a BLUEPRINT and an instance as the actual THING built from it.
//? Every time you use the 'new' keyword, you create a new independent instance.

class Car {
  constructor(brand) {
    this.brand = brand;
  }
}

const myCar = new Car("Toyota"); // myCar is an INSTANCE of Car
const yourCar = new Car("Honda"); // yourCar is another INSTANCE of Car

//? myCar and yourCar are two separate instances - independent objects.
//? They share the same blueprint (Car class) but are completely separate in memory.

//* REFERENCE:
//? A reference is a pointer to where an object lives in memory.
//? In JavaScript, when you assign an object to a variable, the variable does NOT
//? hold the object itself - it holds a REFERENCE (address) to where the object is stored.
//? This means two variables can point to the SAME object.

const carA = { brand: "Toyota" };
const carB = carA; // carB holds a REFERENCE to the same object as carA

carB.brand = "Honda";
console.log(carA.brand); // "Honda" - both carA and carB point to the SAME object!

//? Changing carB also changed carA because they are both references to the same object.
//? This is called a "shallow copy" - no new object is created, just a new reference.

//! To create a truly independent copy (deep copy), use:
//! - Object.assign({}, original)  → shallow copy (only top-level properties)
//! - { ...original }              → spread operator (shallow copy)
//! - structuredClone(original)    → deep copy (ES2022, copies nested objects too)

const carC = { ...carA }; // carC is a NEW object (spread copy)
carC.brand = "BMW";
console.log(carA.brand); // "Honda" - carA is NOT affected this time

//? Analogy:
//? - An INSTANCE is like a house built from a blueprint. Each house is independent.
//? - A REFERENCE is like having two keys to the same house.
//?   Both keys open the same door - changes inside affect both key holders.

//* Object.assign() - Copying and Merging Objects:
//? Object.assign() is a static method that copies all enumerable own properties
//? from one or more source objects to a target object. It returns the target object.

//? Syntax: Object.assign(target, ...sources)

//* Example 1: Shallow Copy (Creating an Independent Object)
const original = { name: "John", age: 30 };
const copy = Object.assign({}, original);
copy.name = "Jane";
console.log(original.name); // "John" - original is NOT affected
console.log(copy.name); // "Jane" - only the copy changed

//* Example 2: Merging Multiple Objects
const defaults = { theme: "light", fontSize: 14 };
const userPrefs = { fontSize: 18, language: "en" };
const settings = Object.assign({}, defaults, userPrefs);
console.log(settings); // { theme: "light", fontSize: 18, language: "en" }
//? Note: Later sources override earlier ones for the same keys (fontSize: 18 from userPrefs)

//* Example 3: Mutating the Target Object (No Empty Target)
const target = { a: 1 };
const source = { b: 2, c: 3 };
Object.assign(target, source);
console.log(target); // { a: 1, b: 2, c: 3 } - target is modified directly!

//! IMPORTANT: Object.assign() creates a SHALLOW copy only!
//! Nested objects are still referenced, not copied independently:

const shallowCopyObj1 = { info: { city: "NYC" } };
const shallowCopyObj2 = Object.assign({}, shallowCopyObj1);
shallowCopyObj2.info.city = "LA";
console.log(shallowCopyObj1.info.city); // "LA" - nested object IS affected!
//? The nested 'info' object is still shared between shallowCopyObj1 and shallowCopyObj2

//? For deep copying nested objects, use structuredClone() (ES2022):
const deepCopyObj1 = { info: { city: "NYC" } };
const deepCopyObj2 = structuredClone(deepCopyObj1);
deepCopyObj2.info.city = "LA";
console.log(deepCopyObj1.info.city); // "NYC" - original nested object is safe!

//! But even structuredClone cannot copy methods to a new object:
const obj3 = { method() {} };
const obj4 = structuredClone(obj1);
obj4.method(); // TypeError: obj2.method is not a function

//? because methods are difficult to serialize and clone. But structuredClone can copy nested objects.

//* Deep copy using JSON.stringify() and JSON.parse():
const deepCopyObj3 = { info: { city: "NYC" } };
const deepCopyObj4 = JSON.parse(JSON.stringify(deepCopyObj3));
deepCopyObj4.info.city = "LA";
console.log(deepCopyObj3.info.city); // "NYC"

//? JSON.stringify() converts an object to a JSON string, and JSON.parse() converts a JSON string back to an object.
//? this can be used to deep copy objects, but it's less efficient than structuredClone() and also cannot copy methods.

//* Object Creation using Object.create:
//? Object.create() is a static method that creates a new object using an existing object as the prototype of the newly created object.
//? It allows you to create objects without having to define a constructor function.

const personPrototype = {
  name: "John",
  age: 30,
  greet() {
    console.log(
      "Hello, my name is " +
        this.name +
        " and I am " +
        this.age +
        " years old.",
    );
  },
};

const person4 = Object.create(personPrototype);
person4.greet(); // Hello, my name is John and I am 30 years old.

//? here person4 does not copies all of the properties and methods, but inherits them from personPrototype.
//? this is called "prototypal inheritance". It improves code reusability and performance.

//* ============================================
//* SECTION 1: THE 'this' KEYWORD
//* ============================================

//? The 'this' keyword in JavaScript refers to the object that is currently executing the code.
//? Its value depends on how and where a function is called.
//? Understanding 'this' is fundamental to OOP in JavaScript.

//* 1.1 - 'this' in Method Context:
const person = {
  name: "John Doe",
  age: 30,
  greet: function () {
    console.log("Hello, my name is " + this.name); // 'this' refers to person object
  },
};
person.greet(); // Hello, my name is John Doe

//? When a method is called as object.method(), 'this' refers to the object itself.

//* 1.2 - 'this' in Standalone Function (Global Context):
const obj1 = {
  name: "Johnny",
  greet: function () {
    console.log(`Hello there, my name is ${this.name}`);
  },
};

const greet = obj1.greet;
greet(); // Hello there, my name is undefined

//? when we call greet() as a standalone function, the 'this' keyword refers to the global object,
//? which can be window (in browser) or undefined (in strict mode).

//! IMPORTANT: 'this' is dynamically scoped, not lexically scoped.
//! It depends on HOW the function is called, not WHERE it's defined.

//* 1.3 - Binding 'this' to a Specific Object:

//! Using .call() method:
const newObj = { name: "Jinny" };
obj1.greet.call(newObj); // Hello there, my name is Jinny
//? The .call() method allows you to explicitly set the value of 'this' inside a function.
//? The first argument is the object to bind 'this' to.

//! Using .apply() method (similar to call, but takes arguments as array):
function introduce(greeting, punctuation) {
  console.log(`${greeting}, my name is ${this.name}${punctuation}`);
}
introduce.apply(newObj, ["Hello", "!"]); // Hello, my name is Jinny!

//! Using .bind() method (creates a new function with permanently bound 'this'):
const boundGreet = greet.bind(newObj);
boundGreet(); // Hello there, my name is Jinny
//? .bind() returns a new function with 'this' permanently bound to the specified object.

//* ============================================
//* SECTION 2: METHODS IN OBJECTS
//* ============================================

//? Methods are functions that are stored as properties of an object.
//? They define behavior that belongs to the object.

//* 2.1 - Anonymous Functions as Methods:
const person1 = {
  name: "John Doe",
  age: 30,
  greet: function () {
    console.log("Hello, my name is " + this.name);
  },
};
person1.greet(); // Hello, my name is John Doe

//? Here the function is linked to 'greet' key, so the name of function is 'greet'
//? and we can invoke it using object.functionKey().

//* 2.2 - Shorthand Method Syntax (ES6):
const person2 = {
  name: "Jane Doe",
  age: 28,
  greet() {
    // Shorthand syntax - no colon or function keyword
    console.log(`Hello, my name is ${this.name}`);
  },
};
person2.greet(); // Hello, my name is Jane Doe

//* 2.3 - Accessing Properties Dynamically with Bracket Notation:
const movie = {
  title: "The Avengers",
  year: 2012,
  director: "Joss Whedon",
  cast: [
    "Robert Downey Jr.",
    "Chris Evans",
    "Mark Ruffalo",
    "Scarlett Johansson",
  ],

  getMovieDetails: function (detail) {
    return this[detail]; // we cannot access a variable using dot notation, we must use bracket notation here.
  },
};
const detail = "cast";
console.log(movie.getMovieDetails(detail)); // ["Robert Downey Jr.", "Chris Evans", "Mark Ruffalo", "Scarlett Johansson"]

//? Here if we had used this.detail instead, it would return undefined,
//? because there is no such key called 'detail' in the object.
//? The dot notation is used to access obj keys,
//? and the bracket notation is used to access the value of parameter in a function.

//! NOTE: When setting a property of an object using bracket notation,
//! you can use any valid js expression inside brackets and it will be evaluated to get the key name.
let key = "name";
const person3 = { [key]: "John Doe" };
console.log(person3.name); // John Doe
//? This is called "Computed Property Names" - useful for dynamic key assignment.

//* ============================================
//* SECTION 3: FACTORY FUNCTIONS
//* ============================================

//? Factory functions are functions that return new objects.
//? They are a pattern for creating multiple objects with similar properties and methods.
//? This pattern was popular before ES6 classes were introduced.

//! Why use Factory Functions?
//? - Simple to understand and implement
//? - Each object gets its own copy of methods (memory intensive if many objects)
//? - No need for 'new' keyword
//? - Flexible - can easily return different object types

function createPerson(name, age) {
  return {
    name: name,
    age: age,
    // Using shorthand method syntax
    getDetails() {
      console.log(`My name is ${this.name} and I am ${this.age} years old.`);
    },
    // Can also add additional methods
    celebrateBirthday() {
      this.age++;
      console.log(`Happy Birthday! I am now ${this.age} years old.`);
    },
  };
}

const p1 = createPerson("Mary Jane", 25);
console.log(p1.getDetails()); // My name is Mary Jane and I am 25 years old.
p1.celebrateBirthday(); // Happy Birthday! I am now 26 years old.

const p2 = createPerson("Peter Parker", 28);
console.log(p2.getDetails()); // My name is Peter Parker and I am 28 years old.

//? Factory functions can be used to create multiple different objects with similar properties and methods.
//? Each object created has its own copy of all methods.

//* Factory Function with Dynamic Properties:
function createEmployee(name, role, salary) {
  return {
    name,
    role, // Shorthand property syntax (ES6)
    salary,
    describe() {
      console.log(
        `${this.name} works as a ${this.role} earning $${this.salary}/year`,
      );
    },
  };
}

const emp1 = createEmployee("Alice", "Developer", 80000);
const emp2 = createEmployee("Bob", "Designer", 70000);
emp1.describe(); // Alice works as a Developer earning $80000/year
emp2.describe(); // Bob works as a Designer earning $70000/year

//* ============================================
//* SECTION 4: CONSTRUCTOR FUNCTIONS
//* ============================================

//? Constructor functions are special functions used to create objects.
//? They work with the 'new' keyword to instantiate new objects.
//? They are the foundation of classical OOP in JavaScript (pre-ES6).

//! Key Characteristics of Constructor Functions:
//? - Function name is capitalized (convention - not required but recommended)
//? - Used with 'new' keyword
//? - 'this' refers to the new object being created
//? - Methods are typically added to the prototype for efficiency

function Person(name, age) {
  //? These properties are instance-specific - each object gets its own copy
  this.name = name;
  this.age = age;

  //? Method defined inside constructor - each instance gets its own copy
  //? This uses more memory than prototype methods
  this.getDetails = function () {
    console.log(`My name is ${this.name} and I am ${this.age} years old.`);
  };
}

//? Adding method to prototype - shared by all instances (memory efficient)
//? The prototype is an object that is shared among all instances
Person.prototype.greet = function () {
  console.log(`Hello, my name is ${this.name}`);
};

Person.prototype.celebrateBirthday = function () {
  this.age++;
  console.log(`Happy Birthday! ${this.name} is now ${this.age} years old.`);
};

const p = new Person("John Doe", 30);
console.log(p.getDetails()); // My name is John Doe and I am 30 years old.
p.greet(); // Hello, my name is John Doe
p.celebrateBirthday(); // Happy Birthday! John Doe is now 31 years old.

const p3 = new Person("Selina Kyle", 25);
console.log(p3.getDetails()); // My name is Selina Kyle and I am 25 years old.
p3.greet(); // Hello, my name is Selina Kyle

const p4 = new Person("Bruce Wayne", 28);
console.log(p4.getDetails()); // My name is Bruce Wayne and I am 28 years old.
p4.greet(); // Hello, my name is Bruce Wayne

//* 4.1 Inheritance with Constructor Functions:
function Vehicle(type, color, wheels) {
  this.type = type;
  this.color = color;
  this.wheels = wheels;
}

Vehicle.prototype.getDetails = function () {
  console.log(
    `Type: ${this.type}\nColor: ${this.color}\nWheels: ${this.wheels}`,
  );
};

function Car(type, color, wheels, brand, model) {
  // this will inherit the properties from Vehicle
  Vehicle.call(this, type, color, wheels);
  // add additional properties belonging to Car
  this.brand = brand;
  this.model = model;
}

// inherit prototype methods from Vehicle.prototype
Car.prototype = Object.create(Vehicle.prototype);
// Object.create() overrides the constructor property of Car.prototype.
// so we need to set the constructor property to point back to the Car constructor.
Car.prototype.constructor = Car;

Car.prototype.carInfo = function () {
  console.log(
    `Type: ${this.type}\nColor: ${this.color}\nWheels: ${this.wheels}\nBrand: ${this.brand}\nModel: ${this.model}`,
  );
};

const car1 = new Car("Sedan", "Red", 4, "Toyota", "Camry");
console.log(car1); // Car { type: 'Sedan', color: 'Red', wheels: 4, brand: 'Toyota', model: 'Camry' }
car1.getDetails(); // Type: Sedan Color: Red Wheels: 4
car1.carInfo();
// Type: Sedan
// Color: Red
// Wheels: 4
// Brand: Toyota
// Model: Camry

//? Constructor functions can also be used to create multiple different objects with similar properties and methods too.
//? But there are differences:
// - the function name is capitalized.
// - methods are shared via prototype. Define once, shared by all.
// - the 'new' keyword is used to create the object.
// - the 'this' keyword refers to the new object.
// - the 'new' creates a new empty object and then assigns 'this' to it.
// - executes the constructor function and returns the object.
// - the return is automatic, unlike factory function, where you need to return the object.

//* How 'new' Keyword Works:
//! 1. Creates a new empty object {}
//! 2. Sets the prototype of the new object to Person.prototype
//! 3. Binds 'this' to the new object
//! 4. Executes the constructor function
//! 5. Returns the object (implicitly)

//* ============================================
//* SECTION 5: ES6 CLASSES
//* ============================================

//! In ES2015 (ES6), classes were introduced as syntactic sugar over constructor functions and prototypes.
//! They make OOP in JavaScript more familiar to developers coming from classical OOP languages.

//* 5.1 - Basic Class Syntax:
class Animal {
  // Constructor - called when creating a new instance
  constructor(name, species) {
    this.name = name;
    this.species = species;
  }

  // Method - automatically added to prototype
  speak() {
    console.log(`${this.name} makes a sound.`);
  }

  // Static method - belongs to class, not instances
  static getSpeciesInfo() {
    return "Animals are multicellular, eukaryotic organisms.";
  }
}

const dog = new Animal("Buddy", "Dog");
dog.speak(); // Buddy makes a sound.
console.log(Animal.getSpeciesInfo()); // Animals are multicellular, eukaryotic organisms.

//* 5.2 - Class Inheritance (extends):
class Dog extends Animal {
  constructor(name, breed) {
    super(name, "Dog"); // Call parent constructor
    this.breed = breed;
  }

  // Override parent method
  speak() {
    console.log(`${this.name} barks: Woof! Woof!`);
  }

  // Additional method
  fetch() {
    console.log(`${this.name} fetches the ball!`);
  }
}

const buddy = new Dog("Buddy", "Golden Retriever");
buddy.speak(); // Buddy barks: Woof! Woof!
buddy.fetch(); // Buddy fetches the ball!

//? The 'super' keyword must be called before accessing 'this' in the constructor.

//* 5.3 - Getter and Setter:
class Rectangle {
  constructor(width, height) {
    this.width = width;
    this.height = height;
  }

  // Getter - accessed like a property
  get area() {
    return this.width * this.height;
  }

  // Setter - used when assigning to property
  set dimensions({ width, height }) {
    this.width = width;
    this.height = height;
  }
}

const rect = new Rectangle(10, 5);
console.log(rect.area); // 50 (accessed as property, not method)
rect.dimensions = { width: 20, height: 10 };
console.log(rect.area); // 200

//* 5.4 - Private Fields (ES2022):
class BankAccount {
  // Private field - only accessible within class
  #balance;
  #accountNumber;

  constructor(accountNumber, initialBalance = 0) {
    this.#accountNumber = accountNumber;
    this.#balance = initialBalance;
  }

  // Public method to access private data
  getBalance() {
    return this.#balance;
  }

  deposit(amount) {
    if (amount > 0) {
      this.#balance += amount;
      console.log(`Deposited $${amount}. New balance: $${this.#balance}`);
    }
  }

  withdraw(amount) {
    if (amount <= this.#balance) {
      this.#balance -= amount;
      console.log(`Withdrew $${amount}. New balance: $${this.#balance}`);
    } else {
      console.log("Insufficient funds!");
    }
  }
}

const account = new BankAccount("ACC123", 1000);
account.deposit(500); // Deposited $500. New balance: $1500
account.withdraw(200); // Withdrew $200. New balance: $1300
console.log(account.getBalance()); // 1300
// console.log(account.#balance); // SyntaxError: Private field '#balance' must be declared

//* ============================================
//* SECTION 6: ENCAPSULATION
//* ============================================

//? ENCAPSULATION means bundling data (properties) and the methods that operate on that data
//? together inside a single unit (object/class), and restricting direct access to internal state.
//? The outside world interacts only through a controlled public interface.

//! Why Encapsulation?
//? - Protects internal data from accidental modification
//? - Makes code easier to maintain and refactor
//? - Hides implementation details (closely related to Abstraction)

//* 6.1 - Encapsulation using Closures (pre-ES6 way):
function createCounter() {
  let count = 0; // private variable - not accessible from outside

  return {
    increment() {
      count++;
    },
    decrement() {
      count--;
    },
    getCount() {
      return count;
    },
  };
}

const counter = createCounter();
counter.increment();
counter.increment();
counter.increment();
counter.decrement();
console.log(counter.getCount()); // 2
// console.log(counter.count); // undefined - 'count' is private via closure

//? The variable 'count' is enclosed inside the factory function and cannot be accessed directly.
//? Only the returned methods can interact with it.

//* 6.2 - Encapsulation using Private Fields in Classes (ES2022):
//? (See Section 5.4 - BankAccount example for a full demonstration)
//? Private fields (#) are the modern, recommended way to achieve encapsulation in classes.

class UserProfile {
  #password; // private - cannot be accessed outside the class

  constructor(username, password) {
    this.username = username; // public
    this.#password = password; // private
  }

  // Controlled access via a method
  checkPassword(input) {
    return input === this.#password;
  }

  changePassword(oldPass, newPass) {
    if (this.checkPassword(oldPass)) {
      this.#password = newPass;
      console.log("Password changed successfully.");
    } else {
      console.log("Incorrect old password.");
    }
  }
}

const user = new UserProfile("john_doe", "secret123");
console.log(user.username); // john_doe (public)
// console.log(user.#password); // SyntaxError - private field
console.log(user.checkPassword("secret123")); // true
user.changePassword("secret123", "newPass456"); // Password changed successfully.

//* ============================================
//* SECTION 7: ABSTRACTION
//* ============================================

//? ABSTRACTION means hiding the complex internal implementation details of an object
//? and exposing only the necessary, simplified interface to the outside world.
//? The user of the object doesn't need to know HOW it works, only WHAT it does.

//! Think of it like driving a car:
//? - You use the steering wheel, pedals, and gear shift (public interface).
//? - You don't need to know how the engine, fuel injection, or transmission works internally.

//* 7.1 - Abstraction via Methods:
class CoffeeMachine {
  // Private internal steps - hidden from the user
  #heatWater() {
    console.log("  [internal] Heating water to 95°C...");
  }

  #grindBeans(type) {
    console.log(`  [internal] Grinding ${type} beans...`);
  }

  #brewCoffee() {
    console.log("  [internal] Brewing coffee...");
  }

  #pourIntoCup() {
    console.log("  [internal] Pouring into cup...");
  }

  // Public interface - simple and clean
  makeCoffee(type = "Arabica") {
    console.log(`Making a cup of ${type} coffee...`);
    this.#heatWater();
    this.#grindBeans(type);
    this.#brewCoffee();
    this.#pourIntoCup();
    console.log("Your coffee is ready! ☕");
  }
}

const machine = new CoffeeMachine();
machine.makeCoffee("Robusta");
// Making a cup of Robusta coffee...
//   [internal] Heating water to 95°C...
//   [internal] Grinding Robusta beans...
//   [internal] Brewing coffee...
//   [internal] Pouring into cup...
// Your coffee is ready! ☕

//? The user only calls makeCoffee() - all the complex steps are abstracted away.
//? They cannot call machine.#heatWater() directly - it's hidden.

//* 7.2 - Abstraction via Interfaces (conceptual in JS):
//? JavaScript doesn't have formal interfaces like TypeScript or Java,
//? but we can simulate the concept by defining a consistent public API.

class Shape {
  // This acts as an "abstract" base - subclasses must implement area()
  area() {
    throw new Error("Method 'area()' must be implemented by subclass.");
  }

  describe() {
    console.log(`This shape has an area of ${this.area()}`);
  }
}

class Circle extends Shape {
  constructor(radius) {
    super();
    this.radius = radius;
  }

  area() {
    return (Math.PI * this.radius ** 2).toFixed(2);
  }
}

class Triangle extends Shape {
  constructor(base, height) {
    super();
    this.base = base;
    this.height = height;
  }

  area() {
    return (0.5 * this.base * this.height).toFixed(2);
  }
}

const circle = new Circle(7);
circle.describe(); // This shape has an area of 153.94

const triangle = new Triangle(10, 6);
triangle.describe(); // This shape has an area of 30.00

//? The describe() method in Shape doesn't know HOW area() is calculated.
//? It just calls area() and trusts that subclasses will implement it.
//? This is abstraction - the base class defines WHAT to do, subclasses define HOW.

//* ============================================
//* SECTION 8: POLYMORPHISM
//* ============================================

//? POLYMORPHISM means "many forms". In OOP, it refers to the ability of different objects
//? to respond to the same method call in their own specific way.
//? The same interface (method name) produces different behavior depending on the object.

//! Two types of Polymorphism in JavaScript:
//? 1. Method Overriding  - A subclass provides its own version of a parent class method.
//? 2. Duck Typing        - "If it walks like a duck and quacks like a duck, it's a duck."
//?                         JS doesn't care about the type, only whether the method exists.

//* 8.1 - Polymorphism via Method Overriding:
class Vehicle {
  constructor(brand) {
    this.brand = brand;
  }

  move() {
    console.log(`${this.brand} is moving.`);
  }
}

class Car extends Vehicle {
  move() {
    console.log(`${this.brand} is driving on the road. 🚗`);
  }
}

class Boat extends Vehicle {
  move() {
    console.log(`${this.brand} is sailing on water. ⛵`);
  }
}

class Airplane extends Vehicle {
  move() {
    console.log(`${this.brand} is flying in the sky. ✈️`);
  }
}

const vehicles = [
  new Car("Toyota"),
  new Boat("Yamaha"),
  new Airplane("Boeing"),
];

//? Same method call 'move()' - different behavior for each object
vehicles.forEach((v) => v.move());
// Toyota is driving on the road. 🚗
// Yamaha is sailing on water. ⛵
// Boeing is flying in the sky. ✈️

//? This is the power of polymorphism - we can treat all objects uniformly
//? through a common interface, while each behaves in its own way.

//* 8.2 - Polymorphism via Duck Typing:
//? In JavaScript, polymorphism also works without inheritance.
//? As long as an object has the required method, it can be used interchangeably.

const cat = {
  name: "Whiskers",
  speak() {
    console.log(`${this.name} says: Meow! 🐱`);
  },
};

const robot = {
  name: "R2D2",
  speak() {
    console.log(`${this.name} says: Beep Boop! 🤖`);
  },
};

const human = {
  name: "Alice",
  speak() {
    console.log(`${this.name} says: Hello! 👋`);
  },
};

const speakers = [cat, robot, human];

//? None of these share a class, but they all have a speak() method
speakers.forEach((s) => s.speak());
// Whiskers says: Meow! 🐱
// R2D2 says: Beep Boop! 🤖
// Alice says: Hello! 👋

//? JavaScript doesn't check the type - it just checks if the method exists and calls it.
//? This is duck typing: "If it has a speak() method, we can call speak() on it."

//* ============================================
//* SECTION 9: PROTOTYPE CHAIN & INHERITANCE
//* ============================================

//? PROTOTYPAL INHERITANCE:
//? In classical OOP languages (like Java or C++), classes inherit from other classes.
//? JavaScript works differently — objects inherit DIRECTLY from other objects
//? through a mechanism called the PROTOTYPE CHAIN.

//? Every JavaScript object has a hidden internal link called [[Prototype]].
//? When you try to access a property or method on an object and it's NOT found,
//? JavaScript automatically looks UP the prototype chain until it finds it or reaches null.

//? The prototype chain looks like this:
//?   myObject  →  MyClass.prototype  →  Object.prototype  →  null
//?
//? JavaScript walks up this chain at each step until the property is found or null is reached.
//? If null is reached without finding the property, it returns undefined.

//! Even ES6 classes use prototypal inheritance under the hood.
//! 'class' and 'extends' are just cleaner syntax on top of the same prototype mechanism.

//? Analogy:
//? Imagine you ask your friend for a pen. They don't have one, so they ask their parent.
//? The parent doesn't have one, so they ask their grandparent — who does have one.
//? That chain of asking up the family tree is exactly how the prototype chain works.

//? JavaScript uses prototypal inheritance - objects inherit from other objects (prototypes).

//* 9.1 - Object.create() for Inheritance:
const parent = {
  greet() {
    console.log("Hello from parent!");
  },
};

const child = Object.create(parent);
child.greet(); // Hello from parent! (inherited from parent)
child.sayGoodbye = function () {
  console.log("Goodbye!");
};
child.sayGoodbye(); // Goodbye!

//? Object.create() creates a new object with the specified prototype.

//* 9.2 - Checking Prototype Relationships:
console.log(child instanceof parent.constructor); // false
console.log(Object.getPrototypeOf(child) === parent); // true

//* 9.3 - hasOwnProperty:
console.log(child.hasOwnProperty("greet")); // false (inherited)
console.log(child.hasOwnProperty("sayGoodbye")); // true (own property)

//* ============================================
//* SECTION 10: OOP BEST PRACTICES
//* ============================================

//? 1. Use classes (ES6+) for cleaner, more readable OOP code
//? 2. Use private fields (#) for encapsulation
//? 3. Use getters/setters for controlled property access
//? 4. Avoid storing methods in constructor - use prototype (or class methods)
//? 5. Use composition over inheritance when possible
//? 6. Keep functions small and focused
//? 7. Use meaningful names for classes, methods, and properties

//* ============================================
//* SECTION 11: SUMMARY - FACTORY vs CONSTRUCTOR vs CLASS
//* ============================================

/*
┌─────────────────┬─────────────────────┬──────────────────┬────────────────┐
│ Feature         │ Factory Function    │ Constructor      │ ES6 Class      │
├─────────────────┼─────────────────────┼──────────────────┼────────────────┤
│ 'new' keyword   │ Not required        │ Required         │ Required       │
│ 'this' keyword  │ Returns object      │ Bound to new obj │ Bound to new   │
│ Memory efficiency│ Each obj gets copy │ Prototype shares │ Prototype share│
│ Inheritance     │ Manual/Object.create│ Prototype chain  │ extends        │
│ Syntax          │ Regular function    │ Capitalized func │ class keyword  │
│ Readability     │ Simple              │ Less clear       │ Most clear     │
└─────────────────┴─────────────────────┴──────────────────┴────────────────┘
*/

//? Modern JavaScript development primarily uses ES6 classes for OOP patterns,
//? but understanding factory functions and constructor functions helps
//? comprehend the evolution of JavaScript and legacy codebases.

//! Remember: In JavaScript, almost everything is an object!
//! Arrays, Functions, Dates, etc. are all objects with prototypes and methods.

//* ============================================
//TODO: Problems on OOP:
//* ============================================

//todo: 1. Write a function that simulates a login system. Bind the login function to the systemCred object.

function User(name) {
  this.name = name;
}

const systemCred = {
  username: "kenny",
  password: "pass123",
};

User.prototype.login = function (username, password) {
  if (username === this.username && password === this.password) {
    console.log("Login Successful!");
  } else {
    console.log("Login Failed!");
  }
};

const user1 = new User("John Doe");
const loginFunc = user1.login.bind(systemCred);

loginFunc("kenny", "pass123"); // Output expected: Login Successful!
loginFunc("wronguser", "wrongpass"); // Output expected: Login Failed!

//todo: 2. Write a function that simulates a shipment tracking system.

//Create your constructor funtion with the name Shipment
function Shipment(id, location, destination, status) {
  this.id = id;
  this.location = location;
  this.destination = destination;
  this.status = status;
  this.resources = [];
}
//Add the updateStatusAndResources using the object prototype
Shipment.prototype.updateStatusAndResources = function (status, resources) {
  this.status = status;
  this.resources = resources;
};

//Add the assignResource methods through Object prototype
Shipment.prototype.assignResources = function (...args) {
  this.resources.push(...args);
};

//Create the object literal with tthe name TrackingSystem
const TrackingSystem = {
  shipments: [],
  updateStatus: function (id, status) {
    const shipment = this.shipments.find((s) => s.id === id);
    if (shipment) {
      shipment.status = status;
    }
  },
  viewShipment: function (id) {
    const shipment = this.shipments.find((s) => s.id === id);
    if (shipment) {
      const { id, status, resources, location, destination } = shipment;
      console.log(`Shipment ID: ${id}`);
      console.log(`Status: ${status}`);
      console.log(`Resources: ${resources.join(",")}`);
      console.log(`Location: ${location}`);
      console.log(`Destination: ${destination}`);
    }
  },
};

const shipment1 = new Shipment(1, "New York", "London", "In Transit");
shipment1.updateStatusAndResources("Delayed", ["Package 1", "Package 2"]);
shipment1.assignResources("Package 3", "Package 4");

const shipment2 = new Shipment(2, "London", "New York", "Delivered");
shipment2.updateStatusAndResources("Delivered", ["Package 5", "Package 6"]);
shipment2.assignResources("Package 7", "Package 8");

TrackingSystem.shipments.push(shipment1, shipment2);

TrackingSystem.updateStatus(1, "In Transit"); // Update the status of shipment 1 to "In Transit"
TrackingSystem.viewShipment(2);
// View the details of shipment 2:
// Shipment ID: 2,
// Status: Delivered,
// Resources: Package 5,Package 6,
// Location: London,
// Destination: New York
