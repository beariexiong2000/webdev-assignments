const num = parseInt(prompt("Enter an integer:"), 10);

let isPrime = true;

if (Number.isNaN(num) || num <= 1) {
  isPrime = false;
} else {
  for (let i = 2; i < num; i++) {
    if (num % i === 0) {
      isPrime = false;
      break;
    }
  }
}

const message = isPrime
  ? `${num} is a prime number.`
  : `${num} is not a prime number.`;

const p = document.createElement("p");
p.textContent = message;
document.body.append(p);