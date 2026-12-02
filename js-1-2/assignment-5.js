const year = parseInt(prompt("Enter a year:"), 10);
let message = "";

if (year % 4 === 0) {
  if (year % 100 === 0) {
    if (year % 400 === 0) {
      message = `${year} is a leap year.`;
    } else {
      message = `${year} is not a leap year.`;
    }
  } else {
    message = `${year} is a leap year.`;
  }
} else {
  message = `${year} is not a leap year.`;
}

document.body.innerHTML += `<p>${message}</p>`;