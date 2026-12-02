const num1 = parseInt(prompt("Enter the first integer:"), 10);
const num2 = parseInt(prompt("Enter the second integer:"), 10);
const num3 = parseInt(prompt("Enter the third integer:"), 10);

const sum = num1 + num2 + num3;
const product = num1 * num2 * num3;
const average = sum / 3;

//什么时候用反引号 ` 呢？ 带${}时,需要换行时
const output = `
  <p>Sum: ${sum}</p>
  <p>Product: ${product}</p>
  <p>Average: ${average}</p>
`;

// document.body.innerHTML += 在html文件后面追加
document.body.innerHTML += output;