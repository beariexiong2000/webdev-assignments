const shouldCalculate = confirm("Should I calculate the square root?");

let message = "";

if (shouldCalculate) {
  const num = Number(prompt("Enter a number:"));

  if (num < 0) {
    message = "The square root of a negative number is not defined";
  } else {
    const sqrtValue = Math.sqrt(num);
    message = `The square root of ${num} is ${sqrtValue}.`;
  }
} else {
  message = "The square root is not calculated.";
}

// 创建新的p标签节点
const p = document.createElement("p");
// 给p节点增加内容
p.textContent = message;
// 把p节点挂进html框架里
document.body.append(p);