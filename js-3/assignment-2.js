"use strict";
// get the number of user_input
let count = Number(prompt("How many participants?"));

let names = [];
// ask one by one using loop
for (let i = 0; i < count; i++) {
    let participantName = prompt("Enter name of participant ${i + 1}:");
    names.push(participantName);
}
//start sort out
names.sort();

// create a ordered list and push names in
let olElement = document.createElement("ol");
// iterate the numbers and order and make "li"st
for (let i = 0; i < names.length; i++) {
    let liElement = document.createElement("li");
    // extend list
    liElement.textContent = names[i];
    olElement.appendChild(liElement);
} // display name list on selector
document.body.appendChild(olElement);