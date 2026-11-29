const form = document.querySelector("form");
    const input = document.querySelector("#query");

    form.addEventListener("submit", async function (evt) {
      evt.preventDefault(); 

      const query = input.value.trim();
      const url = `https://api.tvmaze.com/search/shows?q=${encodeURIComponent(query)}`;

      try {
        const response = await fetch(url);
        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`);
        }
        const data = await response.json();
        console.log(data);
      } catch (error) {
        console.error("Error fetching data:", error);
      }
    });