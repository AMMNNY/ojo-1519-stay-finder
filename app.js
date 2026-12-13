const get = id => document.getElementById(id);
const filters = document.querySelectorAll("[data-type]");
const savedButton = get("saved");
const saved = new Set(JSON.parse(localStorage.getItem("trail-tide-saved") || "[]"));
let selectedType = "All";
let savedOnly = false;
let search = { destination: "", guests: 1, arrival: "", departure: "" };

function showStays() {
    const matches = stays.filter(stay =>
        (selectedType === "All" || stay.type === selectedType) &&
        (!savedOnly || saved.has(stay.id)) &&
        stay.guests >= search.guests &&
        stay.place.toLowerCase().includes(search.destination)
    );
    get("summary").textContent = matches.length === 0 ? "No stays match your current filters." : matches.length + (matches.length === 1 ? " stay" : " stays");
    const grid = get("stays");
    grid.replaceChildren();
    for (const stay of matches) {
        const query = new URLSearchParams({ id: stay.id, guests: search.guests, arrival: search.arrival, departure: search.departure });
        const column = document.createElement("div");
        column.className = "col-sm-6 col-xl-3";
        column.innerHTML = `<article class="card h-100">
            <img src="${stay.image}" class="card-img-top" alt="" loading="lazy">
            <div class="card-body">
                <p class="stay-type">${stay.type} · ${stay.place}</p>
                <h3 class="h5">${stay.name}</h3>
                <p>${stay.price} JOD per night · ${stay.rating}/5</p>
                <div class="stay-actions">
                    <a href="stay.html?${query}" class="btn btn-success">View stay</a>
                    <button type="button" class="btn btn-outline-success" aria-pressed="${saved.has(stay.id)}" aria-label="Save ${stay.name}">${saved.has(stay.id) ? "Saved" : "Save"}</button>
                </div>
            </div>
        </article>`;
        const button = column.querySelector("button");
        button.addEventListener("click", () => {
            if (saved.has(stay.id)) saved.delete(stay.id);
            else saved.add(stay.id);
            localStorage.setItem("trail-tide-saved", JSON.stringify([...saved]));
            if (savedOnly) showStays();
            else {
                button.textContent = saved.has(stay.id) ? "Saved" : "Save";
                button.setAttribute("aria-pressed", String(saved.has(stay.id)));
            }
        });
        grid.append(column);
    }
}

get("search").addEventListener("submit", event => {
    event.preventDefault();
    const arrival = get("arrival").value;
    const departure = get("departure").value;
    const message = get("search-message");
    if ((arrival || departure) && !(nightsBetween(arrival, departure) > 0)) {
        message.textContent = "Choose a check-out date after check-in.";
        message.hidden = false;
        return;
    }
    message.hidden = true;
    search = { destination: get("destination").value.trim().toLowerCase(), guests: Number(get("guests").value), arrival, departure };
    showStays();
});
savedButton.addEventListener("click", () => {
    savedOnly = !savedOnly;
    savedButton.setAttribute("aria-pressed", String(savedOnly));
    savedButton.classList.toggle("active", savedOnly);
    showStays();
});
for (const filter of filters) {
    filter.addEventListener("click", () => {
        selectedType = filter.dataset.type;
        for (const button of filters) {
            button.classList.toggle("active", button === filter);
            button.setAttribute("aria-pressed", String(button === filter));
        }
        showStays();
    });
}
showStays();
