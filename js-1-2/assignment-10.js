const diceCount = parseInt(prompt("Enter the number of dice:"), 10);
const targetSum = parseInt(prompt("Enter the sum of the eye numbers:"), 10);

const trials = 10000;
let matchedCount = 0;

for (let i = 0; i < trials; i++) {
  let currentSum = 0;

  for (let d = 0; d < diceCount; d++) {
    const roll = Math.floor(Math.random() * 6) + 1;
    currentSum += roll;
  }

  if (currentSum === targetSum) {
    matchedCount++;
  }
}

const probability = ((matchedCount / trials) * 100).toFixed(2);

const p = document.createElement("p");
p.textContent = `Probability to get sum ${targetSum} with ${diceCount} dice is ${probability}%`;
document.body.append(p);