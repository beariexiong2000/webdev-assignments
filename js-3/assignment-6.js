function rollDice() {
  return Math.floor(Math.random() * 6) + 1;
}

const targetList = document.querySelector("#target");
let roll = 0;

while (roll !== 6) {
  roll = rollDice();

  const li = document.createElement("li");
  li.textContent = roll;
  targetList.appendChild(li);
}