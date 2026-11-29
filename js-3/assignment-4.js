const numbers = [];

while (true) {
  const input = prompt("Enter a number (0 to stop):");
  if (input === null) {
    break;
  }

  const num = Number(input);
  if (num === 0) {
    break;
  }

  if (!Number.isNaN(num)) {
    numbers.push(num);
  }
}

numbers.sort((a, b) => b - a);
console.log(numbers);