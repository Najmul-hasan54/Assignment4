1. What is the difference between getElementById, getElementsByClassName, and querySelector / querySelectorAll?
ans:
getElementById:Selects only one element by its id.
getElementsByClassName:Selects elements by class name.
querySelectorAll:Selects all matching elements using CSS selector
 How do you create and insert a new element into the DOM?
ans:
To create and insert a new element into the DOM in JavaScript, we use the document.createElement() method. First, we create a new element by specifying the tag name. Then we can add content, attributes, or styles to the element. Finally, we insert the element into the DOM using methods like appendChild(), append(), or prepend().
3. What is Event Bubbling? And how does it work?
ans:
Event Bubbling is a process in the DOM where an event starts from the target element and then propagates to its parent elements, one by one, until it reaches the root element.
4. What is Event Delegation in JavaScript? Why is it useful?
ans:
Event Delegation is a technique in JavaScript where instead of adding event listeners to multiple child elements, we add a single event listener to their parent element and handle the events using event bubbling.

Since events bubble up from child to parent, the parent can detect which child triggered the event. This allows us to manage events more efficiently.
5. What is the difference between preventDefault() and stopPropagation() methods?
ans:
1.preventDefault() 
The preventDefault() method is used to stop the default behavior of an element from occurring.
2.stopPropagation()
The stopPropagation() method is used to stop the event from bubbling up (or capturing down) the DOM tree.
