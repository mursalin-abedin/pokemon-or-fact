# scripts.js — Overview

This JavaScript file demonstrates key web development concepts such as DOM manipulation, type handling, asynchronous API requests, and variable scoping. It also includes examples of fetching and rendering live data from public APIs.

---

## Technologies
- JavaScript (ES6+)
- Fetch API (Promises & Async/Await)
- HTML DOM
- JSON Parsing
- Public APIs: PokéAPI, Useless Facts API

---

## Capabilities

### Type Conversion  
`hiThere()` and `checkValue(val)` show how JavaScript handles number and string operations, and how `Number()` and `parseInt()` convert values.

### Array Handling  
`checkArray()` demonstrates `reduce()` behavior with mixed data types.

### Variable Scoping  
`letVsVar()` and `letVsVar2()` illustrate how `var` and `let` differ in hoisting and block scope.

### DOM Interaction  
When the page loads, event listeners attach to two buttons:  
- `#pokeBtn` — fetches Pokémon data  
- `#factBtn` — fetches a random fact  

### Fetch and Render  
- **displayPokemon()**: Retrieves Pokémon names and URLs from the PokéAPI and displays them on the page.  
- **displayFact()**: Fetches a random fact and adds it to the document.

---

## Example HTML

```html
<button id="pokeBtn">Load Pokémon</button>
<button id="factBtn">Get a Random Fact</button>
<div id="contents"></div>
<script src="./scripts.js"></script>


