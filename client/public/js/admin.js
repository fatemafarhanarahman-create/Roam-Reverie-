
// Get HTML elements

const destinationForm = document.getElementById("destination-form");
const destinationList = document.getElementById("admin-destination-list");
const submitButton = document.getElementById("submit-btn");

// Store the ID of the destination being edited

let editingId = null;


// GET - Load all destinations

async function loadDestinations() {

    try {

        const response = await fetch("/api/destinations");
        const destinations = await response.json();

        destinationList.innerHTML = "";

        destinations.forEach(function(place) {

            destinationList.innerHTML += `
                <div class="admin-card">

                    <h3>${place.name}, ${place.country}</h3>

                    <p>Category: ${place.category}</p>

                    <button onclick="editDestination(${place.id})">
                        Edit
                    </button>

                    <button onclick="deleteDestination(${place.id})">
                        Delete
                    </button>

                </div>
            `;

        });

    } catch (error) {

        destinationList.innerHTML = "Failed to load destinations.";

        console.error(error);

    }
}


// POST - Add or PUT - Update destination

destinationForm.addEventListener("submit", async function(event) {

    event.preventDefault();

    const destination = {
        name: document.getElementById("name").value.trim(),
        country: document.getElementById("country").value.trim(),
        category: document.getElementById("category").value
    };

    try {

        let url = "/api/destinations";
        let method = "POST";

        if (editingId !== null) {

            url = `/api/destinations/${editingId}`;
            method = "PUT";

        }

        const response = await fetch(url, {

            method: method,

            headers: {
                "Content-Type": "application/json"
            },

            body: JSON.stringify(destination)

        });

        if (!response.ok) {
            throw new Error("Operation failed");
        }

        destinationForm.reset();

        editingId = null;

        submitButton.textContent = "Add Destination";

        loadDestinations();

    } catch (error) {

        console.error(error);
        alert("Something went wrong!");

    }

});


// Edit destination

async function editDestination(id) {

    const response = await fetch(`/api/destinations/${id}`);

    const place = await response.json();

    document.getElementById("name").value = place.name;
    document.getElementById("country").value = place.country;
    document.getElementById("category").value = place.category;

    editingId = id;

    submitButton.textContent = "Update Destination";

}


// DELETE - Remove destination

async function deleteDestination(id) {

    const confirmation = confirm("Are you sure you want to delete this destination?");

    if (!confirmation) return;

    try {

        const response = await fetch(`/api/destinations/${id}`, {
            method: "DELETE"
        });

        if (!response.ok) {
            throw new Error("Delete failed");
        }

        loadDestinations();

    } catch (error) {

        console.error(error);
        alert("Could not delete destination.");

    }

}


// Load destinations when page opens

loadDestinations();
