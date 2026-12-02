const name = prompt("Enter student's name:");
const houseNumber = Math.floor(Math.random() * 4) + 1;

// Math.random() * N 生成 [0,N)之间的数
// Math.floor 向下取整数

let house = "";

switch (houseNumber) {
  case 1:
    house = "Gryffindor";
    break;
  case 2:
    house = "Slytherin";
    break;
  case 3:
    house = "Hufflepuff";
    break;
  case 4:
    house = "Ravenclaw";
    break;
  default:
    house = "Unknown";
}

const output = `<p>${name}, you are ${house}.</p>`;
document.body.innerHTML += output;