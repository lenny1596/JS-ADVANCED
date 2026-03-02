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

const element = document.getElementsByClassName("class");
//! remember that getElementsByClassName() returns a collection of elements, not a single element. use querySelector() instead for a single element.
element.setAttribute("style", "color: red;");
//! will not work because setAttribute() is used to set the attribute to a particular element, not on a collection of elements.

function changeColor(selector) {
  const elements = document.querySelectorAll(selector);
  !(
    //! note: querySelectorAll() returns a collection of elements, not a single element.
    elements.forEach((element) => {
      element.style.color = "red";
    })
  );
  //?   forEach will loop through the nodeList and change the color of each element.
  //?   also we can access attributes of each element using dot notation.
}
changeColor(".class"); // 2 elements
changeColor("#id"); // 1 element
changeColor("h1"); // 3 elements

//* document.querySelector("selector").remove();
// - removes the first element in the document that matches the specified CSS selector (e.g., ".class" or "#id") / html element (e.g., "div" or "h1").

//* ============================================
//* DOM EVENTS
//* ===========================================

//* EVENT HANDLERS:

const button = document.getElementById("Button-1");
button.addEventListener("click", function () {
  console.log("Button clicked!");
});

//? addEventListener() is a method that allows you to add event listeners to elements in the DOM.
//? The first argument is the event type (e.g., "click"), and the second argument is the event handler function.
//? The second argument is a function that should not be invoked there i.e., using (). Leave the ().
//? The event handler function should only be called when the event occurs e.g., when click is triggered.
//? The second argument could be a normal function or an arrow function or you can define the function elsewhere and use the function name as the second argument.
//? Most used event listeners are: click, mouseover, mouseout, keydown, keyup, change, submit, etc.

//* drag events:
//? html5 provides the drag and drop api which is used to track the element being dragged and dropped.
//? It also tracks the position of the element being dragged.
//? The drag-and-drop functionality requires multiple events to be handled simultaneously like dragstart, drag, dragend, dragover and drop.

//* EVENT OBJECT:

const button1 = document.getElementById("Button-2");
button1.addEventListener("click", function (event) {
  console.log("Event Object:", event);
  console.log("Event Type:", event.type);
  console.log("Event Target:", event.target);
  console.log("Event Current Target:", event.currentTarget);
  console.log("Key Pressed:", event.key);
});

//? the event object is a special object that is passed to the event handler function,
//? which contains information about the event that was triggered.
//? The event object has properties like type, target, currentTarget, key, etc.
//? event.type returns the type of event that was triggered (e.g., "click").
//? event.target returns the element that triggered the event (e.g., the button).
//? event.currentTarget returns the element that is currently handling the event (e.g., the button).
//? event.key returns the key that was pressed (e.g., "Enter").

//* EVENT PROPAGATION OR BUBBLING:

//? Event propagation or bubbling is a concept in JavaScript where an event is propagated from the element that triggered it to its parent elements.
//? When an event occurs on an element, it first runs the event handlers on that element, then on its parent, then on its grandparent, and so on up to the document root.
//? This creates a propagation path from the innermost element to the outermost container.

document
  .getElementById("grandparent")
  .addEventListener("click", () => console.log("Grandparent clicked"));
document
  .getElementById("parent")
  .addEventListener("click", () => console.log("Parent clicked"));
document
  .getElementById("child")
  .addEventListener("click", () => console.log("Child clicked"));
//? When the child is clicked, the output will be:
//? "Child clicked" → "Parent clicked" → "Grandparent clicked"

//? Event bubbling enables "event delegation", where you attach a single event listener to a parent element to handle events from multiple child elements.
//? This is especially useful for dynamic content or when you have many similar elements.

//? Example: Handling clicks on all list items with one listener
document.getElementById("list").addEventListener("click", (event) => {
  if (event.target.tagName === "LI") {
    console.log("List item clicked:", event.target.textContent);
  }
});

//? We can also reverse the bubbling process by passing a third argument to "addEventListener()", which is a boolean value "true".
//? By default it is false, which leads to bubbling outwards while true leads to bubbling inwards.

document
  .getElementById("grandparent")
  .addEventListener("click", () => console.log("Grandparent clicked"), true);
document
  .getElementById("parent")
  .addEventListener("click", () => console.log("Parent clicked"), true);
document
  .getElementById("child")
  .addEventListener("click", () => console.log("Child clicked"), true);

//? When the child is clicked, the output will be:
//? "Grandparent clicked" → "Parent clicked" → "Child clicked"

//? Event bubbling can cause unintended behavior when you only want to handle events on specific elements.
//? For example, clicking a child element might trigger handlers on parent elements that you didn't intend to activate.
//? This can be prevented using "event.stopPropagation()" to stop the bubbling process.

//? Example to stop bubbling:
document.getElementById("child").addEventListener("click", (event) => {
  event.stopPropagation(); // Prevents the event from bubbling up
  console.log("Only child handler will run");
});

//? Event Propagation is the broader term that describes the complete journey of an event through the DOM tree. It has three phases:

//? 1. Capturing Phase - The event travels from the document root down to the target element
//? 2. Target Phase - The event reaches the target element
//? 3. Bubbling Phase - The event travels back up from the target element to the document root
