"use strict";

// create a empty list
let numbers = [];

// collect 5 numbers
let num1 = Number(prompt("Enter number 1:"));
let num2 = Number(prompt("Enter number 2:"));
let num3 = Number(prompt("Enter number 3:"));
let num4 = Number(prompt("Enter number 4:"));
let num5 = Number(prompt("Enter number 5:"));

// method 2 to collect
// for (let i = 0; i < 5; i++) {
// let userInput = Number(prompt(`Enter number ${i + 1} of 5:`));  
// numbers.push(userInput);

numbers.push(num1);
numbers.push(num2);
numbers.push(num3);
numbers.push(num4);
numbers.push(num5);

console.log("Numbers entered are: ");

for (let i = numbers.length - 1; i >= 0; i--) {
    console.log(numbers[i]);
}