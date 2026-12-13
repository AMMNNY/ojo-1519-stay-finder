const get = id => document.getElementById(id);
const query = new URLSearchParams(location.search);
const stay = stays.find(item => item.id === query.get("id"));

if (!stay) {
    get("details").innerHTML = '<h1>Stay unavailable</h1><a href="index.html">Back to stays</a>';
} else {
    document.title = stay.name + " — Trail & Tide";
    get("stay-name").textContent = stay.name;
    get("location").textContent = stay.place + " · " + stay.type + " · " + stay.rating + "/5";
    get("photo").src = stay.image;
    get("photo").alt = stay.name;
    get("description").textContent = stay.description;
    get("capacity").textContent = "Up to " + stay.guests + " guests";
    get("nightly").textContent = stay.price + " JOD per night";
    get("arrival").value = query.get("arrival") || "";
    get("departure").value = query.get("departure") || "";
    get("guests").value = query.get("guests") || "1";
    get("guests").max = stay.guests;
    get("estimate").addEventListener("submit", event => {
        event.preventDefault();
        const nights = nightsBetween(get("arrival").value, get("departure").value);
        get("quote").textContent = nights > 0
            ? nights + (nights === 1 ? " night: " : " nights: ") + nights * stay.price + " JOD"
            : "Choose a check-out date after check-in.";
    });
}
