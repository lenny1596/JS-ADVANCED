//* ----- DOCUMENT OBJECT MODEL (DOM) ----- *//

//? The DOM (Document Object Model) is a programming interface for HTML and XML documents.

//? It represents the structure of the document, allowing you to access and manipulate its content.

//? In the DOM, the document is represented as a tree of nodes,
//? with each node representing an element, attribute, text node, or comment.

//? You can access and modify the content of the document dynamically using JavaScript.

//* ===========================================
//* API
//* ===========================================

//? API stands for Application Programming Interface.

//? An API is a set of rules and protocols that allow different software components to communicate with each other.
//? APIs define how different software components should interact, and they define what data can be exchanged between them.

//? There are two types of APIs:
//? Browser APIs (e.g., window, document, navigator, location, history, etc.)
//? Web APIs (e.g., google maps api, twitter api, etc.)

//! Although these notes are going to focus on the DOM API, there are many other APIs available in JavaScript.

//* ===========================================
//* DOM MANIPULATION
//* ===========================================

//? DOM manipulation refers to the process of adding, removing, or modifying elements in an HTML document.

//? It allows you to dynamically update the structure and content of a web page,
//? enabling you to create interactive and dynamic user interfaces.

//? DOM HTML is a tree-like structure, where each node represents an element in the HTML document.

//? the window object represents the browser's window, and the document object represents the HTML document.

//? The document object can be used to access all the html elements in the document(html page).

//? window.document "or" document keyword is used to access the document object.

//* SELECTORS:

//* document.body.childNodes
// - returns a collection(array) of nodes (elements, text nodes, comments, etc.), but it does also include spaces as nodes called "text".

//* document.body.children
// - returns a collection(array) of elements that are direct children of the document.

//* document.body.firstElementChild
// - returns the first child element of the document.

//* document.body.lastElementChild
// - returns the last child element of the document.

//* document.body.nextElementSibling
// - returns the next sibling element of the document.

//* document.querySelector("selector")
// - returns the first element in the document that matches the specified CSS selector (e.g., ".class" or "#id") / html element (e.g., "div" or "h1").

//* document.querySelectorAll("selector")
// - returns an array of all elements in the document that match the specified CSS selector / html element.

//* document.getElementById("id")
// - returns the element with the specified id attribute. Here we do not need to add a # before the id name.

//* document.getElementsByClassName("class")
// - returns an array of all elements with the specified class attribute. Here we do not need to add a . before the class name.

//* document.getElementsByTagName("tag")
// - returns an array of all elements with the specified tag name.

//* document.createElement("tag")
// - creates a new element with the specified tag name.

//* MANIPULATION:

const heading = document.createElement("h1");
heading.style.color = "red"; // sets the color of the heading
heading.textContent = "Hello World!"; // sets the text content of the heading
document.body.appendChild(heading); // adds the heading to the body

//? style element can be used to change the style of an element, like color, font size, etc.

//* setAttribute("attribute", "value")
// - sets the value of the attribute to the specified value.

//* getAttribute("attribute")
// - returns the value of the attribute.

//* removeAttribute("attribute")
// - removes the attribute from the element.

// const element = document.getElementsByClassName("class");
// element.setAttribute("style", "color: red;");
//! will not work because setAttribute() is used to set the attribute to a particular element, not on a collection of elements.

// function changeColor(selector) {
//   const elements = document.querySelectorAll(selector);
//!   note: querySelectorAll() returns a collection of elements, not a single element.
//   elements.forEach((element) => {
//     element.style.color = "red";
//   });
//?   forEach will loop through the nodeList and change the color of each element.
//?   also we can access attributes of each element using dot notation.
// }
// changeColor(".class"); x2
// changeColor("#id"); x1
// changeColor("h1"); x3

//* document.querySelector("selector").remove();
// - removes the first element in the document that matches the specified CSS selector (e.g., ".class" or "#id") / html element (e.g., "div" or "h1").

//* ============================================
//* DOM EVENTS
//* ===========================================

//* EVENT HANDLERS

// const button = document.getElementById("myButton");
// button.addEventListener("click", function () {
//   console.log("Button clicked!");
// });

//? addEventListener() is a method that allows you to add event listeners to elements in the DOM.
//? The first argument is the event type (e.g., "click"), and the second argument is the event handler function.
//? The second argument is a function that should not be invoked there i.e., using (). Leave the ().
//? The event handler function should only be called when the event occurs e.g., when click is triggered.
//? The second argument could be a normal function or an arrow function or you can define the function elsewhere and use the function name as the second argument.
//? Most used event listeners are: click, mouseover, mouseout, keydown, keyup, change, submit, etc.
