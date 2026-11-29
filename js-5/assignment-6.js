const form = document.querySelector("form");
const input = document.querySelector("#query");

const resultsContainer =
  document.querySelector("#results") ||
  (() => {
    const div = document.createElement("div");
    div.id = "results";
    document.body.appendChild(div);
    return div;
  })();

form.addEventListener("submit", async function (evt) {
  evt.preventDefault();

  const query = input.value.trim();
  const url = `https://api.chucknorris.io/jokes/search?query=${encodeURIComponent(query)}`;

  try {
    const response = await fetch(url);
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    const data = await response.json();
    console.log(data);

    resultsContainer.innerHTML = "";

    for (const joke of data.result) {
      const article = document.createElement("article");
      const p = document.createElement("p");
      p.textContent = joke.value;

      article.appendChild(p);
      resultsContainer.appendChild(article);
    }
  } catch (error) {
    console.error("Error fetching jokes:", error);
  }
});