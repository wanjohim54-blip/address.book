// Address Book - Moringa School Assignment

// Constructor Function
function Place(location, landmarks, year, notes) {
    this.location = location;
    this.landmarks = landmarks || "None";
    this.year = year || new Date().getFullYear();
    this.notes = notes || "";
    this.dateAdded = new Date().toISOString();
}

// Prototype Methods
Place.prototype.getInfo = function() {
    return `${this.location} - ${this.year}`;
};

Place.prototype.displayDetails = function() {
    alert(`
Location: ${this.location}
Landmarks: ${this.landmarks}
Year: ${this.year}
Notes: ${this.notes}
    `);
};

// Main Array
let places = JSON.parse(localStorage.getItem('places')) || [];

// Save to localStorage
function savePlaces() {
    localStorage.setItem('places', JSON.stringify(places));
}

// Render List
function renderPlaces() {
    const list = document.getElementById('places-list');
    list.innerHTML = '';

    places.forEach((place, index) => {
        const div = document.createElement('div');
        div.className = 'place-card';
        div.innerHTML = `
            <strong>${place.location}</strong> (${place.year})
            <button onclick="showDetails(${index})">View Details</button>
            <button onclick="deletePlace(${index})">Delete</button>
        `;
        list.appendChild(div);
    });
}

// Show Details
window.showDetails = function(index) {
    const place = places[index];
    place.displayDetails();
};

// Delete Place
window.deletePlace = function(index) {
    if (confirm("Delete this place?")) {
        places.splice(index, 1);
        savePlaces();
        renderPlaces();
    }
};

// Form Submit
document.getElementById('place-form').addEventListener('submit', function(e) {
    e.preventDefault();

    const newPlace = new Place(
        document.getElementById('location').value,
        document.getElementById('landmarks').value,
        document.getElementById('year').value,
        document.getElementById('notes').value
    );

    places.push(newPlace);
    savePlaces();
    renderPlaces();
    this.reset();
    document.getElementById('modal').style.display = 'none';
});

// Modal Controls
document.getElementById('add-btn').addEventListener('click', () => {
    document.getElementById('modal').style.display = 'flex';
});

document.getElementById('cancel-btn').addEventListener('click', () => {
    document.getElementById('modal').style.display = 'none';
});

// Initial Render
renderPlaces();