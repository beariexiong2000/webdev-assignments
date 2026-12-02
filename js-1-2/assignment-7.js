const rollsCount = parseInt(prompt("How many dice rolls?"), 10);
let sum = 0;

for (let i = 0; i < rollsCount; i++) {
  const roll = Math.floor(Math.random() * 6) + 1;
  sum += roll;
}

console.log(`Sum of ${rollsCount} dice rolls: ${sum}`);

const p = document.createElement("p");
p.textContent = `Sum: ${sum}`;
document.body.append(p);