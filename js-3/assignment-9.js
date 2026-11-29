function even(numbers) {
  const evenNumbers = [];
  for (const num of numbers) {
    if (num % 2 === 0) {
      evenNumbers.push(num);
    }
  }
  return evenNumbers;
}

const originalNumbers = [2, 7, 4];
const evenOnly = even(originalNumbers);

console.log("Original array:", originalNumbers);
console.log("Even numbers array:", evenOnly);