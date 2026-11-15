const target = document.querySelector("#target");

// Create first item
const firstItem = document.createElement("li");
firstItem.textContent = "First item";
target.appendChild(firstItem);

// Create second item
const secondItem = document.createElement("li");
secondItem.textContent = "Second item";
secondItem.classList.add("my-item");
target.appendChild(secondItem);

// Create third item
const thirdItem = document.createElement("li");
thirdItem.textContent = "Third item";
target.appendChild(thirdItem);