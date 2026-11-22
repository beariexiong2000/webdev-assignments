const userName = prompt("What is your name?");
const targetElement = document.querySelector("#target");

if (targetElement) {
  targetElement.innerHTML = `Hello, ${userName}!`;
}