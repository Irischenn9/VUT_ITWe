// Filter the existing HTML cards by category and search text.
const controls = document.querySelector(".attraction-controls");
const filters = document.querySelectorAll("[data-filter]");
const search = document.querySelector("#attraction-query");
const cards = document.querySelectorAll(".attraction-card");
const count = document.querySelector("#attraction-count");
const empty = document.querySelector("#attraction-empty");
let selected = "all";

function filterAttractions() {
    const keyword = search.value.trim().toLowerCase();
    let visible = 0;

    cards.forEach((card) => {
        const categories = card.dataset.category.split(" ");
        const matchesCategory = selected === "all" || categories.includes(selected);
        const searchableText = card.querySelectorAll("h3, .attraction-location, .attraction-description, .attraction-tags");
        const text = Array.from(searchableText, (element) => element.textContent).join(" ");
        const matchesKeyword = text.toLowerCase().includes(keyword);
        card.hidden = !(matchesCategory && matchesKeyword);
        if (!card.hidden) visible++;
    });

    count.textContent = `${visible} ${visible === 1 ? "attraction" : "attractions"}`;
    empty.hidden = visible !== 0;
}

filters.forEach((button) => {
    button.addEventListener("click", () => {
        selected = button.dataset.filter;
        filters.forEach((item) => {
            item.setAttribute("aria-pressed", String(item === button));
        });
        filterAttractions();
    });
});

search.addEventListener("input", filterAttractions);
controls.hidden = false;
