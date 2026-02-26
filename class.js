//* ---- ES6 CLASSES IN JAVASCRIPT ---- *//

//? In ES2015 (ES6), classes were introduced as syntactic sugar over constructor functions and prototypes.
//? They make OOP in JavaScript more familiar to developers coming from classical OOP languages.

//* ============================================
//* 1. INSTANCE
//* ============================================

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

//* hasOwnProperty():
//? the hasOwnProperty() is a method that is inherited from Object.prototype.
//? It checks if the specified property is a direct property of the object.
//? If it is, it returns true; otherwise, it returns false.

class Square {
  constructor(side) {
    this.side = side;
  }

  area() {
    return this.side * this.side;
  }
}

const square = new Square(5);
console.log(square.hasOwnProperty("side")); // true (own property)
console.log(square.hasOwnProperty("area")); // false (inherited from Square.prototype)

//* ============================================
//* 1.1 CLASS LIFECYCLE & EXECUTION CONTEXT
//* ============================================

//? In JavaScript, classes follow a lifecycle similar to variables declared with 'let' and 'const'.
//? While they are hoisted, they behave differently than function declarations.

//! 1. Memory Creation Phase (Hoisting):
//? - During the memory creation phase, the class name is recognized and registered in memory.
//? - However, UNLIKE function declarations, classes are NOT initialized.
//? - They enter a TEMPORAL DEAD ZONE (TDZ).

//! 2. Execution Phase:
//? - The class stays in the TDZ until the JavaScript engine reaches the actual line of code
//?    where the class is declared.
//? - Once the declaration is executed, the class is initialized and becomes available for use.

//* Example: Hoisting and TDZ
try {
  const myDog = new AnimalInstance("Buddy"); // ReferenceError!
} catch (e) {
  console.log(e.name + ": " + e.message); // ReferenceError: Cannot access 'AnimalInstance' before initialization
}

class AnimalInstance {
  constructor(name) {
    this.name = name;
  }
}

const myDog = new AnimalInstance("Buddy"); // This works fine now!

//? KEY DIFFERENCES IN HOISTING:
//? ┌──────────────────────┬──────────────────────────────────┐
//? │ Feature              │ Behavior                         │
//? ├──────────────────────┼──────────────────────────────────┤
//? │ Function Declaration │ Fully hoisted & initialized      │
//? │ Class Declaration    │ Hoisted but NOT initialized (TDZ)│
//? │ Var Variables        │ Hoisted & initialized to undefined│
//? │ Let/Const Variables  │ Hoisted but NOT initialized (TDZ)│
//? └──────────────────────┴──────────────────────────────────┘

//* ============================================
//* 2. BASIC CLASS SYNTAX
//* ============================================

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

//* ============================================
//* 3. CLASS INHERITANCE (extends) & METHOD OVERRIDING
//* ============================================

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

//* ============================================
//* 4. STATIC MEMBERS
//* ============================================

//? STATIC MEMBERS belong to the CLASS itself, not to individual instances.
//? They are shared across all instances and can be accessed without creating an object.

class Calculator {
  // Static field - shared by all instances
  static PI = 3.14159;

  // Static method - can be called without creating an instance
  static add(a, b) {
    return a + b;
  }

  static multiply(a, b) {
    return a * b;
  }

  // Instance method - requires an instance to call
  constructor(value = 0) {
    this.value = value;
  }

  add(value) {
    this.value += value;
    return this;
  }
}

//? STATIC MEMBERS - Accessed directly on the class:
console.log(Calculator.PI); // 3.14159
console.log(Calculator.add(5, 3)); // 8
console.log(Calculator.multiply(4, 6)); // 24

//? INSTANCE MEMBERS - Require creating an object:
const calc = new Calculator(10);
console.log(calc.value); // 10
console.log(calc.add(5).value); // 15

//? You CANNOT access static members through instances:
// console.log(calc.PI); // undefined
// console.log(calc.add(2, 3)); // TypeError: calc.add is not a function

//? Use STATIC when:
//? 1. The method/field doesn't need instance data (no 'this' required)
//? 2. The functionality is related to the class concept, not specific objects
//? 3. You want to create utility functions or constants

//* 4.1 - Static members inheritance

class Shape {
  static count = 0;

  constructor(type) {
    this.type = type;
    Shape.count++;
  }

  static getTotalShapes() {
    return Shape.count;
  }
}

class Circle extends Shape {
  constructor(radius) {
    super("Circle");
    this.radius = radius;
  }

  // Static method specific to Circle
  static calculateArea(radius) {
    return Math.PI * radius * radius;
  }
}

class Square extends Shape {
  constructor(side) {
    super("Square");
    this.side = side;
  }

  // Static method specific to Square
  static calculateArea(side) {
    return side * side;
  }
}

const circle1 = new Circle(5);
const circle2 = new Circle(3);
const square1 = new Square(4);

console.log(Shape.getTotalShapes()); // 3 (all shapes counted)
console.log(Circle.getTotalShapes()); // 3 (inherited from Shape)
console.log(Square.getTotalShapes()); // 3 (inherited from Shape)

console.log(Circle.calculateArea(5)); // 78.54 (specific to Circle)
console.log(Square.calculateArea(4)); // 16 (specific to Square)

//* ============================================
//* 5. GETTERS AND SETTERS
//* ============================================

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

//* ============================================
//* 6. PRIVATE FIELDS (ES2022) & ENCAPSULATION
//* ============================================

//? Private fields (#) are the modern, recommended way to achieve encapsulation in classes.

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
      console.log(
        `Deposited $${amount} to account ${this.#accountNumber}. New balance: $${this.#balance}`,
      );
    }
  }

  withdraw(amount) {
    if (amount <= this.#balance) {
      this.#balance -= amount;
      console.log(
        `Withdrew $${amount} from account ${this.#accountNumber}. New balance: $${this.#balance}`,
      );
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

//? Encapsulation using Private Fields in Classes (ES2022):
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
//* 7. ABSTRACTION WITH CLASSES
//* ============================================

//? ABSTRACTION means hiding the complex internal implementation details of an object
//? and exposing only the necessary, simplified interface to the outside world.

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

//* 7.2 - Abstraction via Conceptual Interfaces:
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
//* 8. POLYMORPHISM WITH CLASSES
//* ============================================

//? POLYMORPHISM means "many forms". In OOP, it refers to the ability of different objects
//? to respond to the same method call in their own specific way.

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

vehicles.forEach((v) => v.move());
// Toyota is driving on the road. 🚗
// Yamaha is sailing on water. ⛵
// Boeing is flying in the sky. ✈️

//? This is the power of polymorphism - we can treat all objects uniformly
//? through a common interface, while each behaves in its own way.

//* ============================================
//* 9. PROTOTYPE CHAIN & CLASS INHERITANCE
//* ============================================

//? Even ES6 classes use prototypal inheritance under the hood.
//? 'class' and 'extends' are just cleaner syntax on top of the same prototype mechanism.
//? The prototype chain looks like this:
//?   myObject  →  MyClass.prototype  →  Object.prototype  →  null

//* ============================================
//* 10. OOP BEST PRACTICES (CLASS-RELATED)
//* ============================================

//? 1. Use classes (ES6+) for cleaner, more readable OOP code
//? 2. Use private fields (#) for encapsulation
//? 3. Use getters/setters for controlled property access
//? 4. Avoid storing methods in constructor - use prototype (or class methods)
//? 5. Use composition over inheritance when possible
//? 6. Keep functions small and focused
//? 7. Use meaningful names for classes, methods, and properties

//* ============================================
//* 11. CLASS EXPRESSIONS
//* ============================================

//? Like functions, classes can be defined in two ways: declarations and expressions.
//? Class expressions allow you to define classes dynamically or pass them as arguments.

//* 11.1 - Anonymous Class Expression:
const MyClass = class {
  constructor(name) {
    this.name = name;
  }
  greet() {
    console.log(`Hello from anonymous class, ${this.name}!`);
  }
};

const instance1 = new MyClass("John");
instance1.greet(); // Hello from anonymous class, John!

//* 11.2 - Named Class Expression:
const AnotherClass = class NamedClass {
  constructor(value) {
    this.value = value;
  }
  getValue() {
    return this.value;
  }
};

const instance2 = new AnotherClass(123);
console.log(instance2.getValue()); // 123
// console.log(NamedClass.name); // ReferenceError: NamedClass is not defined (outside the class scope)
console.log(AnotherClass.name); // NamedClass (name property of the variable holding the class)

//? Named class expressions are useful for debugging as the name appears in stack traces.
//? The name is local to the class body and cannot be used to instantiate the class from outside.

//* 11.3 - Class Expressions in Functions or as Arguments:
function createClass(ClassName) {
  return new ClassName("Dynamic");
}

const dynamicInstance = createClass(
  class {
    constructor(name) {
      this.name = name;
    }
    sayName() {
      console.log(`My name is ${this.name}`);
    }
  },
);
dynamicInstance.sayName(); // My name is Dynamic

//* ============================================
//* 12. SUMMARY - FACTORY vs CONSTRUCTOR vs CLASS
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

//todo ============================================
//todo PROBLEMS ON CLASSES
//todo ============================================

//todo: 1. Create a class to keep the income and expenses private, and calculate the balance

class ExpenseTracker {
  //Create your private properites here
  #expenses = [];
  #income;

  //Create a constructor function
  constructor(income) {
    this.#income = income;
  }

  //create your private properties to calculate expenses
  #calculateTotalExpenses() {
    return this.#expenses.reduce((total, expense) => total + expense.amount, 0);
  }

  //Create your public properties here
  addExpense(name, amount, date) {
    this.#expenses.push({ name, amount, date });
  }

  calculateBalance() {
    return this.#income - this.#calculateTotalExpenses();
  }
}
const tracker = new ExpenseTracker(5000);
tracker.addExpense("Rent", 1000, "2021-10-01");
tracker.addExpense("Groceries", 500, "2021-10-02");
console.log(tracker.calculateBalance()); // should output 3500

//todo: 2. Music System using class inheritance and using super keyword
// Create your class media with proper constructor properties and methods as mentioned.
class Media {
  constructor(title, artist, duration) {
    this.title = title;
    this.artist = artist;
    this.duration = duration;
  }

  getTitle() {
    return this.title;
  }

  getArtist() {
    return this.artist;
  }

  getDuration() {
    return this.duration;
  }
}
//Create a Class Song extending the Media with proper constructor ,properties and methods
class Song extends Media {
  constructor(title, artist, duration, album, genre) {
    super(title, artist, duration);
    this.album = album;
    this.genre = genre;
  }

  getAlbum() {
    return this.album;
  }

  getGenre() {
    return this.genre;
  }
}

//Create class PopSong and RockSong using Song class
class PopSong extends Song {
  constructor(title, artist, duration, album, genre, danceability, energy) {
    super(title, artist, duration, album, genre);
    this.danceability = danceability;
    this.energy = energy;
  }

  getDanceability() {
    return this.danceability;
  }

  getEnergy() {
    return this.energy;
  }
}

class RockSong extends Song {
  constructor(title, artist, duration, album, genre, distortion, tempo) {
    super(title, artist, duration, album, genre);
    this.distortion = distortion;
    this.tempo = tempo;
  }

  getDistortion() {
    return this.distortion;
  }

  getTempo() {
    return this.tempo;
  }
}

//Create a class Podcast inherting from the Media
class Podcast extends Media {
  constructor(title, artist, duration, host, topic) {
    super(title, artist, duration);
    this.host = host;
    this.topic = topic;
  }

  getHost() {
    return this.host;
  }

  getTopic() {
    return this.topic;
  }
}

//Create NewsPodcast and ComedyPodcast using the Podcast class.
class NewsPodcast extends Podcast {
  constructor(title, artist, duration, host, topic, source) {
    super(title, artist, duration, host, topic);
    this.source = source;
  }

  getSource() {
    return this.source;
  }

  getDuration() {
    return super.getDuration();
  }
}

class ComedyPodcast extends Podcast {
  constructor(title, artist, duration, host, topic, comedian, rating) {
    super(title, artist, duration, host, topic);
    this.comedian = comedian;
    this.rating = rating;
  }

  getComedian() {
    return this.comedian;
  }

  getRating() {
    return this.rating;
  }
}

//Your code will be evaluated on basis of these operation.
const popSong = new PopSong(
  "Shape of You",
  "Ed Sheeran",
  235,
  "?",
  "Pop",
  0.825,
  0.652,
);
console.log(popSong.getTitle()); // should output 'Shape of You'
console.log(popSong.getArtist()); // should output 'Ed Sheeran'
console.log(popSong.getDuration()); // should output 235

console.log(popSong.getAlbum()); // should output '?'
console.log(popSong.getGenre()); // should output 'Pop'
console.log(popSong.getDanceability()); // should output 0.825
console.log(popSong.getEnergy()); // should output 0.652

const rockSong = new RockSong(
  "Stairway to Heaven",
  "Led Zeppelin",
  482,
  "Led Zeppelin IV",
  "Rock",
  0.056,
  63.5,
);
console.log(rockSong.getTitle()); // should output 'Stairway to Heaven'
console.log(rockSong.getArtist()); // should output 'Led Zeppelin'
console.log(rockSong.getDuration()); // should output 482
console.log(rockSong.getAlbum()); // should output 'Led Zeppelin IV'
console.log(rockSong.getGenre()); // should output 'Rock'
console.log(rockSong.getDistortion()); // should output 0.056
console.log(rockSong.getTempo()); // should output 63.5

const newsPodcast = new NewsPodcast(
  "The Daily",
  "The New York Times",
  30,
  "Michael Barbaro",
  "News",
  "The New York Times",
);
console.log(newsPodcast.getTitle()); // should
// output 'The Daily'
console.log(newsPodcast.getArtist()); // should output 'The New York Times'
console.log(newsPodcast.getDuration()); // should output 30
console.log(newsPodcast.getHost()); // should output 'Michael Barbaro'
console.log(newsPodcast.getTopic()); // should output 'News'
console.log(newsPodcast.getSource()); // should output 'The New York Times'

const comedyPodcast = new ComedyPodcast(
  "My Favorite Murder",
  "Karen Kilgariff and Georgia Hardstark",
  60,
  "Karen Kilgariff and Georgia Hardstark",
  "Comedy",
  "Karen Kilgariff and Georgia Hardstark",
  4.8,
);
console.log(comedyPodcast.getTitle()); // should output 'My Favorite Murder'
console.log(comedyPodcast.getArtist()); // should output 'Karen Kilgariff and Georgia Hardstark'
console.log(comedyPodcast.getDuration()); // should output 60
console.log(comedyPodcast.getHost()); // should output 'Karen Kilgariff and Georgia Hardstark'
console.log(comedyPodcast.getTopic()); // should output 'Comedy'
console.log(comedyPodcast.getComedian()); // should output 'Karen Kilgariff and Georgia Hardstark'

console.log(comedyPodcast.getRating()); // should output 4.8

//todo: 3. Create a User class that keeps user details and no. of posts and a Post class that inherits the User and keeps post details.
class User {
  // private fields
  #name;
  #email;
  #password;
  #posts = [];

  // constructor
  constructor(name, email, password) {
    this.#name = name;
    this.#email = email;
    this.#password = password;
  }

  // getters
  get name() {
    return this.#name;
  }

  get email() {
    return this.#email;
  }

  get password() {
    return this.#password;
  }

  // setters
  set name(newName) {
    this.#name = newName;
  }

  set email(newEmail) {
    this.#email = newEmail;
  }

  set password(newPassword) {
    this.#password = newPassword;
  }

  // methods
  addPost(newPost) {
    this.#posts.push(newPost);
  }

  deletePost(post) {
    this.#posts = this.posts.filter((p) => p !== post);
  }

  displayPosts() {
    console.log(`Posts by ${this.name}:`);
    this.#posts.forEach((post) => {
      console.log(`- ${post.title}`);
    });
  }
}

//Create your class "Post" here inheritting the User class with all the properties and methods as mentioned
class Post extends User {
  // private fields
  #title;
  #content;
  #date;
  #likeCount = 0;

  // constructor
  constructor(name, email, password, title, content, date) {
    super(name, email, password);
    this.#title = title;
    this.#content = content;
    this.#date = date;
  }

  // getters
  get title() {
    return this.#title;
  }

  get content() {
    return this.#content;
  }

  get date() {
    return this.#date;
  }

  get likeCount() {
    return this.#likeCount;
  }

  // setters
  set title(newTitle) {
    this.#title = newTitle;
  }

  set content(newContent) {
    this.#content = newContent;
  }

  set date(newDate) {
    this.#date = newDate;
  }

  // methods
  addLike() {
    this.#likeCount++;
  }

  displayDetails() {
    console.log(`Owner: ${this.name}`);
    console.log(`Title: ${this.title}`);
    console.log(`Content: ${this.content}`);
    console.log(`Date: ${this.date}`);
    console.log(`Likes: ${this.likeCount}`);
  }
}

// Class invocation
const user1 = new User("John", "john@example.com", "password123");
const post1 = new Post(
  "John",
  "john@example.com",
  "password123",
  "My first post",
  "Lorem ipsum dolor sit amet",
  "2021-01-01",
);
const post2 = new Post(
  "John",
  "john@example.com",
  "password123",
  "My second post",
  "Consectetur adipiscing elit",
  "2021-01-02",
);

user1.addPost(post1);
user1.addPost(post2);

post1.addLike();
post1.addLike();

user1.displayPosts();
// Output:
// Posts by John:
// - My first post
// - My second post

post1.displayDetails();
// Output:
// Owner: John
// Title: My first post
// Content: Loremipsum dolor sit amet
// Date: 2021-01-01
// Likes: 2
