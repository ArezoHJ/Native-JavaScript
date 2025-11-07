fetch("https://api.exempel.com/data")
  .then(response => response.json())
  .then(data => {
     console.log(data);
  })
  .catch(error => console.error("API-fel:", error));
