// Initialize map (Vidisha approx location)
const map = L.map('map').setView([23.5236, 77.8060], 14);

// Tile layer
L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
  attribution: '&copy; OpenStreetMap'
}).addTo(map);

// Single person marker
L.marker([23.5236, 77.8060])
  .addTo(map)
  .bindPopup(`
    <b>Aditya Chaubey</b><br>
    Branch: CSE<br>
    Year: 3rd
  `);
function goBack() {

    window.location.href =
        "dashboard.html";
}