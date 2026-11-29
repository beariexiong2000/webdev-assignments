const dogNames = [];

// Prompt for the names of six dogs
for (let i = 0; i < 6; i++) {
  const name = prompt(`Enter the name of dog ${i + 1}:`);
  if (name !== null) {
    dogNames.push(name.trim());
  }
}

// Sort alphabetically (A to Z), then reverse (Z to A)
dogNames.sort();
dogNames.reverse();

// Get the target <ul> element and append <li> items
const targetList = document.querySelector("#target");

for (const dog of dogNames) {
  const li = document.createElement("li");
  li.textContent = dog;
  targetList.appendChild(li);
}