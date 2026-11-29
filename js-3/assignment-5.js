const numbers = [];

while (true) {
  const input = prompt("Enter a number:");
  if (input === null) {
    break;
  }

  const num = Number(input);
  if (Number.isNaN(num)) {
    continue;
  }

  if (numbers.includes(num)) {
    alert(`The number ${num} has already been given.`);
    break;
  }

  numbers.push(num);
}

numbers.sort((a, b) => a - b);
console.log(numbers);