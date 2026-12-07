const menu = document.querySelector(".menu");
const navigation = document.querySelector("#primary");
const compact = window.matchMedia("(max-width: 1000px)");

function setMenu(open) {
  navigation.classList.toggle("open", open);
  menu.setAttribute("aria-expanded", String(open));
}

function syncLayout() {
  menu.hidden = !compact.matches;
  setMenu(false);
}

document.documentElement.classList.add("js");
syncLayout();
compact.addEventListener("change", syncLayout);
menu.addEventListener("click", () => setMenu(menu.getAttribute("aria-expanded") === "false"));
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && menu.getAttribute("aria-expanded") === "true") {
    setMenu(false);
    menu.focus();
  }
});


