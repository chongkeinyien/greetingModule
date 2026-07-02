**Objective:** Create a module called `english.js` that exports a simple `greet` function to be imported and used in `index.js`. The `greet` function takes a person's name as an input and outputs a greeting using a template literal. 

## Steps

1. Create a file named `english.js`.
2. Inside `english.js`, create a function named `greet` that takes a single parameter `name`.
3. In the `greet` function, use a template literal to output `'Hello, {name}!'` using `console.log`.
4. Export the `greet` function from the `english.js` module.
5. Create a file named `index.js`.
6. Inside `index.js`, import the `greet` function from `english.js`.
7. Call the `greet` function with different name inputs to see the greetings.

### Expected Outputs

Output 1:
```
Hello, Alice!
```

Output 2:
```
Hello, Bob!
```

Output 3:
```
Hello, Charlie!
```

<details>
<summary>Full Code</summary>

`english.js`
```javascript
function greet(name) {
  console.log(`Hello, ${name}!`);
}

module.exports = greet;
```

`index.js`
```javascript
// Import the greet function from the english.js module
const greet = require('./english');

// Call the greet function with different name inputs
greet('Alice');
greet('Bob');
greet('Charlie');
```

To run the code, execute `node index.js` in the terminal.
</details>