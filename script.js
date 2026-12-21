// Surprise Me Feature

const surpriseButton = document.getElementById("surprise-btn");

const destinations = [
    "Bali, Indonesia",
    "Switzerland",
    "Amalfi Coast, Italy",
    "Santorini, Greece",
    "Kyoto, Japan"
];

if (surpriseButton) {

    surpriseButton.addEventListener("click", function() {

        const randomIndex = Math.floor(Math.random() * destinations.length);

        alert("Your next destination is: " + destinations[randomIndex]);

    });

}
console.log("Javascript is connected!")

// Online Destination Search
const searchButton = document.getElementById("search-btn");
const searchInput = document.getElementById("search-input");
if (searchButton && searchInput) {

    searchButton.addEventListener("click", async function() {
        const searchValue =
         searchInput.value.trim();
        console.log("Search value:", searchValue);


        if (searchValue === "") {
            alert("Please enter a destination name!");
            return;
        }

        const apiURL = `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(searchValue)}&count=10&language=en`;

        try {
            const response = await fetch(apiURL);

            const data = await response.json();

            destinationContainer.innerHTML = "";

            if (!data.results) {
                destinationContainer.innerHTML = "<p>No destinations found!</p>";
                return;
            }

            data.results.forEach(function(destination) {

                destinationContainer.innerHTML += `
                    <div class="destination-card">
                        <div class="card-content">
                            <h3>${destination.name}</h3>
                            <p>Country: ${destination.country || "Unknown"}</p>
                            <p>Region: ${destination.admin1 || "Not available"}</p>
                            <button class="details-btn"
                                data-name="${destination.name}">
                                View Details
                            </button>
                        </div>
                    </div>
                `;

            });

        } catch (error) {
            destinationContainer.innerHTML =
                "<p>Something went wrong. Please try again!</p>";
        }

    });

}
   
// Destination Data

const destinationData = [
    {
        name: "Bali",
        country: "Indonesia",
        category: "beach",
        description: "Tropical escapes and peaceful beaches.",
        image:"https://img.magnific.com/premium-photo/beautiful-sunset-beach-bali-indonesia-long-exposure_693589-558.jpg?semt=ais_hybrid&w=740&q=80"
    },
    {
        name: "Swiss Alps",
        country: "Switzerland",
        category: "mountain",
        description: "Beautiful mountains and breathtaking views.",
        image:"https://a-us.storyblok.com/f/1018766/1600x2400/c6915b04de/switzerland_lauterbrunnen.jpg/m/700x1100"
    },
    {
        name: "Paris",
        country: "France",
        category: "city",
        description: "A city filled with art and luxury.",
        image:"https://png.pngtree.com/thumb_back/fh260/background/20240814/pngtree-view-on-downtown-of-paris-at-night-france-image_16132679.jpg"

    },
    {
        name: "Santorini",
        country: "Greece",
        category: "beach",
        description: "White villages overlooking the blue sea.",
        image:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQf2tj4_zlFjg-dO7K_kwhD5aYKPaMotvykJASZ3wRfqFeUJbk8uO2m9MT6&s=10"
    },
    {
        name: "Kyoto",
        country: "Japan",
        category: "city",
        description: "Ancient temples and peaceful streets.",
        image:"https://media.istockphoto.com/id/2225588043/photo/japan-editorial-attractions.jpg?s=612x612&w=0&k=20&c=SPr0EFlSdKSfvs3QPkgVCNGjpdW9URr2nh081gzPzxc="
    }
];
// Display Destination Cards

const destinationContainer = document.getElementById("destination-container");

if (destinationContainer) {
    destinationContainer.innerHTML = "";

    destinationData.forEach(function(destination) {
        destinationContainer.innerHTML += `
            <div class="destination-card">
                <img src="${destination.image}" alt="${destination.name}">

                <div class="card-content">
                    <p class="card-category">${destination.category}</p>

                    <h3>${destination.name}, ${destination.country}</h3>

                    <p>${destination.description}</p>

                    <button class="details-btn"
                    data-name="${destination.name}')">
                    View Details</button>
                </div>
            </div>
        `;
    });
}
// Category Filter

const filterButtons = document.querySelectorAll(".filter-btn");

filterButtons.forEach(function(button) {
    button.addEventListener("click", function() {
        const selectedCategory = button.getAttribute("data-category");

        const filteredDestinations = destinationData.filter(function(destination) {
            return selectedCategory === "all" ||
                   destination.category === selectedCategory;
        });

        destinationContainer.innerHTML = "";

       filteredDestinations.forEach(function(destination) {
    destinationContainer.innerHTML += `
        <div class="destination-card">
            <img src="${destination.image}" alt="${destination.name}">

            <div class="card-content">
                <p class="card-category">${destination.category}</p>
                <h3>${destination.name}, ${destination.country}</h3>
                <p>${destination.description}</p>

                <button class="details-btn" 
                data-name="${destination.name}')">
                    View Details
                </button>
            </div>
        </div>
    `;
});
    });
});
// View Destination Details

function viewDetails(destinationName) {
    alert("Button is working!"
        +destinationName);
    localStorage.setItem("selectedDestination", destinationName);
    window.location.href = "details.html";
}
document.addEventListener("click", function(event) {
    if (event.target.classList.contains("details-btn")) {
        const destinationName = event.target.getAttribute("data-name");
        viewDetails(destinationName);
    }
});