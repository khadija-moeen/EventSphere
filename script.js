const searchBar = document.getElementById("searchBar");
const events = document.querySelectorAll(".event-card");

searchBar.addEventListener("keyup", (e) => {
  const keyword = e.target.value.toLowerCase();
  events.forEach(event => {
    const text = event.innerText.toLowerCase();
    event.style.display = text.includes(keyword) ? "block" : "none";
  });
});
