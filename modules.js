//* ES6 Modules:
//? ES6 modules are a way to import and export code from one module to another.
//? They provide a way to organize code into reusable units, and make it easier to share code between different parts of your application.
//? ES6 modules are similar to CommonJS modules, but they are more modern and easier to use.

//? modules provide separate scope for each module,
//? which means that variables and functions defined in one module are not accessible from another module unless explicitly exported or imported.

//? In html file:
//! <script type="module" src="modules.js"></script> // set type to module to use ES6 modules

//* CommonJS:
//? CommonJS is a module system for Node.js that uses the require() function to load modules.
//? In these notes however we shall be focusing on ES6 modules.

//! syntax:
// const module = require("./module.js");

//* Import:
//? The import keyword is used to import code from another module.
//? It allows you to reuse code from other modules in your current module.

//! syntax:
// import { function1, function2 } from "./module.js"; // import specific functions
// import * as module from "./module.js"; // import all functions
// import function3 from "./module.js"; // import default function

//* Import variables:
//? The import keyword is used to import variables from another module.
//? It allows you to reuse variables from other modules in your current module.

//! syntax:
// import { variable1, variable2 } from "./module.js";

//* Import classes:
//? The import keyword is used to import classes from another module.
//? It allows you to reuse classes from other modules in your current module.

//! syntax:
// import { Person } from "./module.js";

//* Export:
//? The export keyword is used to export code from a module.
//? It allows you to make the code from a module available for use in other modules.

//! syntax:
// export { function1, function2 };

//* Export Default:
//? The export default keyword is used to export a single default value from a module.
//? It allows you to make a single value from a module available for use in other modules.

//? Note: When importing a default export, you can use any name you want for the imported value.

//! syntax:
// export default function1;

//? Note: You can only have one default export per module.
//? Note: You can also default export classes and variables.

//* Export variables:
//? The export keyword is used to export variables from a module.
//? It allows you to make the variables from a module available for use in other modules.

//! syntax:
// export let variable1 = "value";
// export const variable2 = function2(){
// code
// };

//* Export classes:
//? The export keyword is used to export classes from a module.
//? It allows you to make the classes from a module available for use in other modules.

//! syntax:
// export class Person {
//   constructor(name, age) {
//     this.name = name;
//     this.age = age;
//   }
// }

//* as:
//? The as keyword is used to rename an imported variable or class.
//? It allows you to give the imported variable or class a different name.
//? Note: default exports cannot be renamed using the as keyword.

//! syntax:
// import { Person as Person1 } from "./module.js";
