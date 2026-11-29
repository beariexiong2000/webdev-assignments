function rollDice(sides) {
  return Math.floor(Math.random() * sides) + 1;
}

const maxNumber = Number(prompt("Enter the number of sides on the dice:"));
const targetList = document.querySelector("#target");

if (Number.isInteger(maxNumber) && maxNumber > 0) {
  let roll = 0;

  while (roll !== maxNumber) {
    roll = rollDice(maxNumber);

    const li = document.createElement("li");
    li.textContent = roll;
    targetList.appendChild(li);
  }
}