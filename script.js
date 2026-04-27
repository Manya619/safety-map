// Initialize map
var map = L.map('map').setView([12.9716, 77.5946], 13); // Bangalore

// Load map tiles
L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
    attribution: 'Map data © OpenStreetMap contributors'
}).addTo(map);

// Get user location
map.locate({setView: true, maxZoom: 16});

function onLocationFound(e) {
    var radius = e.accuracy;

    L.marker(e.latlng).addTo(map)
        .bindPopup("📍 You are here").openPopup();

    L.circle(e.latlng, radius).addTo(map);
}

map.on('locationfound', onLocationFound);

// Add danger marker
function addDanger() {
    map.on('click', function(e) {
        L.marker(e.latlng)
            .addTo(map)
            .bindPopup("⚠️ Danger Zone")
            .openPopup();
    });
}