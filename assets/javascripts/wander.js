// Front page: "Let me wander" opens a random page from the list in docs/index.en.md.
// Without JavaScript the link still works and opens the Observatory.
document.addEventListener("DOMContentLoaded", () => {
  const link = document.getElementById("wander");
  const pages = document.querySelectorAll("#wander-pages a[href]");
  if (!link || !pages.length) return;
  link.addEventListener("click", () => {
    link.href = pages[Math.floor(Math.random() * pages.length)].href;
  });
});
