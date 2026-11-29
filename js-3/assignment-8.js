function concat(arr) {
  let result = "";
  for (const item of arr) {
    result += item;
  }
  return result;
}

const names = ["Johnny", "DeeDee", "Joey", "Marky"];
const output = concat(names);

const target = document.querySelector("#target");
target.textContent = output;