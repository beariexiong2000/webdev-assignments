"use strict";

// create a empty list
let numbers = [];

// collect numbers 5 times and push to arrays
let num1 = Number(prompt("Enter number 1:"));
let num2 = Number(prompt("Enter number 2:"));
let num3 = Number(prompt("Enter number 3:"));
let num4 = Number(prompt("Enter number 4:"));
let num5 = Number(prompt("Enter number 5:"));

numbers.push(num1);
numbers.push(num2);
numbers.push(num3);
numbers.push(num4);
numbers.push(num5);

// Method 2 collect nums using loop
// for (let i = 0; i < 5; i++) {
//     let userInput = Number(prompt(`Enter number ${i + 1} of 5:`));
//     numbers.push(userInput);
}

//display in console
console.log("The latest numbers are");
for (let i = 4; i >= 0; i--) {
    console.log(numbers[i]);
}