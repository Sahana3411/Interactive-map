// Initialize map centered on India
const map = L.map('map').setView([20.5937, 78.9629], 5);

// Add OpenStreetMap Tile Layer
L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
    attribution: '© OpenStreetMap contributors'
}).addTo(map);

// 10 Main Locations from India 
const poiData = [
    { name: "Taj Mahal", cat: "Monument", lat: 27.1751, lng: 78.0421, desc: "An ivory-white marble mausoleum in Agra." },
    { name: "Qutub Minar", cat: "Monument", lat: 28.5245, lng: 77.1855, desc: "A UNESCO World Heritage Site in Delhi." },
    { name: "Gateway of India", cat: "Monument", lat: 18.9220, lng: 72.8347, desc: "Arch-monument built in the 20th century in Mumbai." },
    { name: "Golden Temple", cat: "Spiritual", lat: 31.6200, lng: 74.8765, desc: "The preeminent spiritual site of Sikhism in Amritsar." },
    { name: "Hawa Mahal", cat: "Monument", lat: 26.9239, lng: 75.8267, desc: "The 'Palace of Winds' in Jaipur." },
    { name: "Victoria Memorial", cat: "Monument", lat: 22.5448, lng: 88.3426, desc: "Large marble building in Kolkata." },
    { name: "Mysore Palace", cat: "Monument", lat: 12.3051, lng: 76.6551, desc: "Historical palace in the city of Mysore." },
    { name: "Meenakshi Amman Temple", cat: "Spiritual", lat: 9.9195, lng: 78.1193, desc: "Historic Hindu temple in Madurai." },
    { name: "Dal Lake", cat: "Nature", lat: 34.1130, lng: 74.8700, desc: "A beautiful lake in Srinagar, known as the Jewel of Kashmir." },
    { name: "India Gate", cat: "Monument", lat: 28.6129, lng: 77.2295, desc: "War memorial located near the Rajpath in New Delhi." }
];

const markers = [];

// Create Markers & Interactive Pop-ups [cite: 10, 11, 12, 13]
poiData.forEach(item => {
    // Customizing marker popup with HTML [cite: 11, 13]
    const marker = L.marker([item.lat, item.lng]).addTo(map);
    marker.bindPopup(`
        <div class="custom-popup">
            <h3>${item.name}</h3>
            <p><strong>Category:</strong> ${item.cat}</p>
            <p>${item.desc}</p>
        </div>
    `);
    item.markerRef = marker;
});

// Search functionality by name or category 
function handleSearch() {
    const query = document.getElementById('locationSearch').value.toLowerCase();
    const result = poiData.find(p =>
        p.name.toLowerCase().includes(query) ||
        p.cat.toLowerCase().includes(query)
    );

    if (result) {
        map.flyTo([result.lat, result.lng], 12); // Centers on matching location [cite: 15]
        result.markerRef.openPopup(); // Displays associated marker info [cite: 15]
    } else {
        alert("Location or Category not found! Try searching for 'Monument' or 'Spiritual'.");
    }
}