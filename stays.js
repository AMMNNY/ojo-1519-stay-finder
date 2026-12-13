const stays = [
    { id: "cedar", name: "Cedar Forest Cabin", place: "Ajloun, Jordan", type: "Cabin", guests: 4, price: 85, rating: "4.9", image: "images/cabin.jpg", description: "A quiet forest retreat with a covered porch and space for four guests." },
    { id: "dune", name: "Dune Coast Hideaway", place: "Aqaba, Jordan", type: "Beach", guests: 6, price: 135, rating: "4.8", image: "images/beach.jpg", description: "A bright coastal house with room for a group, near the water." },
    { id: "terrace", name: "Hilltop Terrace Studio", place: "Amman, Jordan", type: "City", guests: 2, price: 65, rating: "4.9", image: "images/studio.jpg", description: "An easy base for exploring Amman, with a quiet living space after a day in the city." },
    { id: "garden", name: "Stone Garden House", place: "Salt, Jordan", type: "City", guests: 3, price: 70, rating: "4.7", image: "images/garden.jpg", description: "A relaxed garden stay a short walk from local shops and food." }
];

function nightsBetween(arrival, departure) {
    return (Date.parse(departure) - Date.parse(arrival)) / (24 * 60 * 60 * 1000);
}
