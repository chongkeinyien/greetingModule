const prompt = require('prompt-sync')();

function greet(){
  const nameInput = prompt("Enter your name: ")
  return `Hello! ${nameInput}!`
}

module.exports = greet


