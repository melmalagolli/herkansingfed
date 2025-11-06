const nav = document.querySelector("header nav");
const btn = nav.querySelector("button");

btn.addEventListener("click", () => {
  nav.classList.toggle("toonMenu");
});

nav
  .querySelectorAll("a")
  .forEach((a) =>
    a.addEventListener("click", () => nav.classList.remove("toonMenu"))
  );
