const form = document.querySelector("form");
    const input = document.querySelector("#query");
    const resultsDiv = document.querySelector("#results");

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

        resultsDiv.innerHTML = "";

       
        for (const item of data) {
          const show = item.show;
          const article = document.createElement("article");

          
          const title = document.createElement("h2");
          title.textContent = show.name;

       
          const link = document.createElement("a");
          link.href = show.url;
          link.textContent = show.url;
          link.target = "_blank";

        
          const mediumImage = show.image?.medium;
          let img = null;
          if (mediumImage) {
            img = document.createElement("img");
            img.src = mediumImage;
            img.alt = show.name;
          }

          
          const summary = document.createElement("div");
          summary.innerHTML = show.summary ?? "";

          
          article.appendChild(title);
          article.appendChild(link);
          if (img) {
            article.appendChild(img);
          }
          article.appendChild(summary);

          resultsDiv.appendChild(article);
        }
      } catch (error) {
        console.error("Error fetching data:", error);
      }
    });