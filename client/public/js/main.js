console.log("MAIN JS CONNECTED");
 // Surprise Me Feature

const surpriseButton = document.getElementById("surprise-btn");

if (surpriseButton) {

    surpriseButton.addEventListener("click", async function() {

        try {

            // Get destinations from backend
            const response = await fetch("/api/destinations");

            const backendDestinations = response.ok
                ? await response.json()
                : [];

            // Combine frontend and backend destinations
            const allDestinations = [
                ...destinationData,
                ...backendDestinations
            ];

            // Remove duplicate destinations
            const uniqueDestinations = allDestinations.filter(
                function(place, index, array) {
                    return array.findIndex(function(item) {
                        return item.name.toLowerCase() === place.name.toLowerCase();
                    }) === index;
                }
            );

            if (uniqueDestinations.length === 0) {
                alert("No destinations available!");
                return;
            }

            // Select a random destination
            const randomIndex = Math.floor(
                Math.random() * uniqueDestinations.length
            );

            const randomDestination = uniqueDestinations[randomIndex];

            localStorage.setItem(
                "selectedDestination",
                randomDestination.name
            );

            localStorage.removeItem("selectedDestinationInfo");

            window.location.href = "details.html";

        } catch (error) {

            console.error("Surprise Me Error:", error);
            alert("Could not load a surprise destination.");

        }

    });

}


// Online Destination Search

const searchButton = document.getElementById("search-btn");
const searchInput = document.getElementById("search-input");

if (searchButton && searchInput) {

   async function performSearch() {

        const searchValue = searchInput.value.trim();

        if (searchValue === "") {
            alert("Please enter a destination name!");
            return;
        }

        // Show loading message

        destinationContainer.innerHTML = "<p>Searching destinations...</p>";

        searchButton.disabled = true;

        const apiURL = `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(searchValue)}&count=10&language=en`;

        try {

            const response = await fetch(apiURL);

            if (!response.ok) {
                throw new Error("API request failed");
            }

            const data = await response.json();
            console.log("API DATA:", data);

            destinationContainer.innerHTML = "";

            // Check whether destinations were found

            if (!data.results || data.results.length === 0) {

                destinationContainer.innerHTML =
                    "<p>No destinations found. Try another name!</p>";

                return;
            }

            // Display search results
            console.log(data.results);

            data.results.forEach(function(destination) {

                destinationContainer.innerHTML += `
                    <div class="destination-card">

                        <div class="card-content">

                            <h3>${destination.name}</h3>

                            <p>Country: ${destination.country || "Unknown"}</p>

                            <p>Region: ${destination.admin1 || "Not available"}</p>

                            <button class="details-btn"
                                data-name="${destination.name}"
                                data-country="${destination.country || 'Unknown'}"
                                data-region="${destination.admin1 || ''}"
                                data-latitude="${destination.latitude}"
                                data-longitude="${destination.longitude}">
                                View Details
                            </button>

                        </div>

                    </div>
                `;

            });

        } catch (error) {

            destinationContainer.innerHTML =
                "<p>Unable to load destinations. Please check your internet connection and try again!</p>";

        } finally {

            searchButton.disabled = false;

        }

    }

searchButton.addEventListener("click", performSearch);

searchInput.addEventListener("keydown", function(event) {
    if (event.key === "Enter") {
        performSearch();
    }
});
}
   
// Destination Data

const destinationData = [
    {
        name: "Bali",
        country: "Indonesia",
        category: "beach",
        region: "Bali Province",
         latitude: -8.4095,
         longitude: 115.1889,
        description: "Tropical escapes and peaceful beaches.",
        image:"https://img.magnific.com/premium-photo/beautiful-sunset-beach-bali-indonesia-long-exposure_693589-558.jpg?semt=ais_hybrid&w=740&q=80"
    },
    {
        name: "Swiss Alps",
        country: "Switzerland",
        category: "mountain",
         region: "Swiss Alps",
        latitude: 46.8182,
        longitude: 8.2275,
        description: "Beautiful mountains and breathtaking views.",
        image:"https://a-us.storyblok.com/f/1018766/1600x2400/c6915b04de/switzerland_lauterbrunnen.jpg/m/700x1100"
    },
    {
        name: "Paris",
        country: "France",
        category: "city",
        region: "Île-de-France",
        latitude: 48.8566,
        longitude: 2.3522,
        description: "A city filled with art and luxury.",
        image:"https://png.pngtree.com/thumb_back/fh260/background/20240814/pngtree-view-on-downtown-of-paris-at-night-france-image_16132679.jpg"

    },
    {
        name: "Santorini",
        country: "Greece",
        category: "beach",
        region: "South Aegean",
        latitude: 36.3932,
        longitude: 25.4615,
        description: "White villages overlooking the blue sea.",
        image:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQf2tj4_zlFjg-dO7K_kwhD5aYKPaMotvykJASZ3wRfqFeUJbk8uO2m9MT6&s=10"
    },
    {
        name: "Kyoto",
        country: "Japan",
        category: "city",
        region: "Kyoto Prefecture",
        latitude: 35.0116,
        longitude: 135.7681,
        description: "Ancient temples and peaceful streets.",
        image:"https://media.istockphoto.com/id/2225588043/photo/japan-editorial-attractions.jpg?s=612x612&w=0&k=20&c=SPr0EFlSdKSfvs3QPkgVCNGjpdW9URr2nh081gzPzxc="
    },
    {
    name: "Switzerland",
    country: "Switzerland",
    category: "mountain",
    region: "Swiss Alps",
    latitude: 46.8182,
    longitude: 8.2275,
    description: "Mountains, lakes and breathtaking views.",
    image: "https://ak-d.tripcdn.com/images/1mi1z224x92m04v4c8A46.jpg?proc=resize%2Fm_z%2Cw_375%2Ch_0%3Bformat%2Ff_webp%2C9C2E"
},

{
    name: "Amalfi Coast",
    country: "Italy",
    category: "beach",
    region: "Campania",
    latitude: 40.6281,
    longitude: 14.4849,
    description: "Colourful villages and coastal beauty.",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRULHUBTTZliia9WK4tzaH1IMdeK7GvwFNFFCKpiNEfCZFDTdwkirN20zB6&s=10"
},

{
    name: "Panam City",
    country: "Bangladesh",
    category: "historic places",
    region: "Sonargaon, Narayanganj",
    latitude: 23.6525,
    longitude: 90.5970,
    description: "Bengal's rich heritage and the stories of a forgotten capital.",
    image: "https://ak-d.tripcdn.com/images/1mi2f224x99hzcau390AF.jpg?proc=resize%2Fm_z%2Cw_375%2Ch_0%3Bformat%2Ff_webp%2C9C2E"
},

{
    name: "Sagrada Família",
    country: "Spain",
    category: "historic places",
    region: "Barcelona, Catalonia",
    latitude: 41.4036,
    longitude: 2.1744,
    description: "Rich history and timeless architectural beauty.",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ0WsY2u81meRq2g0zYHSoFMYkXONsDSv3ad_5ARDNyhDYCs7-cNo6tzCMu&s=10"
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
    data-name="${destination.name}">
    View Details
</button>
                </div>
            </div>
        `;
    });
}

// Category Filter - Online Destinations

const filterButtons = document.querySelectorAll(".filter-btn");

filterButtons.forEach(function(button) {

    button.addEventListener("click", async function() {

        const selectedCategory = button.getAttribute("data-category");

        destinationContainer.innerHTML = "<p>Loading destinations...</p>";

        const onlineDestinations =
            await searchDestinationsByCategory(selectedCategory);

        destinationContainer.innerHTML = "";

        if (onlineDestinations.length === 0) {
            destinationContainer.innerHTML =
                "<p>No destinations found. Please try again.</p>";
            return;
        }

        onlineDestinations.forEach(function(destination) {

            destinationContainer.innerHTML += `
                <div class="destination-card">

                    <img src="${destination.image}"
                         alt="${destination.name}">

                    <div class="card-content">

                        <p class="card-category">
                            ${selectedCategory}
                        </p>

                        <h3>${destination.name}</h3>

                        <p>${destination.description}</p>

                       <button class="details-btn"
    data-name="${destination.name}"
    data-country="${destination.country}">
    View Details
</button>
                    </div>
                </div>
            `;

        });

    });

});
// View Destination Details

function viewDetails(destinationName, destinationInfo = null) {
    localStorage.setItem("selectedDestination", destinationName);

    if (destinationInfo) {
        localStorage.setItem(
            "selectedDestinationInfo",
            JSON.stringify(destinationInfo)
        );
    } else {
        localStorage.removeItem("selectedDestinationInfo");
    }

    window.location.href = "details.html";
}
// View Details Button Click Event

document.addEventListener("click", function(event) {

    const button = event.target.closest(".details-btn");

    if (button) {

        const destinationName = button.dataset.name;
        console.log("BUTTON DATA:", button.dataset);

        console.log("Clicked destination:", destinationName);

      if (button.dataset.country) {

    const destinationInfo = {
        name: destinationName,
        country: button.dataset.country,
        region: button.dataset.region,
        latitude: button.dataset.latitude,
        longitude: button.dataset.longitude
    };

    viewDetails(destinationName, destinationInfo);

        } else {

            viewDetails(destinationName);

        }

    }

});



// Display Destination Details

async function displayDestinationDetails() {

    const detailsContainer = document.getElementById("destination-details");

    // Stop if this is not the Details page
    if (!detailsContainer) {
        return;
    }

    const selectedName = localStorage.getItem("selectedDestination");

    const onlineInfo = JSON.parse(
        localStorage.getItem("selectedDestinationInfo")
    );

    // Case 1: Online search result
    if (onlineInfo) {

        detailsContainer.innerHTML = "<h1>Loading destination details...</h1>";

        let wikiInfo = null;

        try {
            wikiInfo = await getWikipediaSummary(
                onlineInfo.name,
                onlineInfo.country,
                onlineInfo.region
            );
        } catch (error) {
            console.error("Wikipedia error:", error);
        }

        const image = wikiInfo && wikiInfo.thumbnail
            ? wikiInfo.thumbnail.source
            : "";

        const description = wikiInfo && wikiInfo.extract
            ? wikiInfo.extract
            : "No additional description is available.";

        onlineInfo.image = image;

        localStorage.setItem(
            "selectedDestinationInfo",
            JSON.stringify(onlineInfo)
        );

        detailsContainer.innerHTML = `
            <p class="section-label">DISCOVER SOMETHING BEAUTIFUL</p>
            <h1>${onlineInfo.name}</h1>

            <p class="intro-text">
                Explore the beauty, stories and interesting facts
                about your chosen destination.
            </p>

            ${image ? `<img src="${image}" alt="${onlineInfo.name}" class="detail-image">` : ""}

            <h2>${onlineInfo.country || "Unknown"}</h2>
            <p>Region: ${onlineInfo.region || "Not available"}</p>
            <p>Latitude: ${onlineInfo.latitude || "Not available"}</p>
            <p>Longitude: ${onlineInfo.longitude || "Not available"}</p>
            <p>${description}</p>
        `;

    }

    // Case 2: Curated or Admin Panel destination
    else {

        let selectedPlace = null;

        // Check frontend destination data
        if (typeof destinationData !== "undefined") {

            selectedPlace = destinationData.find(function(destination) {
                return destination.name === selectedName;
            });

        }

        // If not found, check backend
        if (!selectedPlace) {

            try {

                const response = await fetch("/api/destinations");

                if (!response.ok) {
                    throw new Error("Failed to load destinations");
                }

                const backendDestinations = await response.json();

                selectedPlace = backendDestinations.find(function(place) {
                    return place.name === selectedName;
                });

            } catch (error) {

                console.error("Backend destination error:", error);

            }

        }

        if (selectedPlace) {

            detailsContainer.innerHTML = "<h1>Loading destination details...</h1>";

            let wikiInfo = null;

            try {

                wikiInfo = await getWikipediaSummary(
                    selectedPlace.name,
                    selectedPlace.country
                );

            } catch (error) {

                console.error("Wikipedia error:", error);

            }

            const image = wikiInfo && wikiInfo.thumbnail
                ? wikiInfo.thumbnail.source
                : selectedPlace.image || "";

            const description = wikiInfo && wikiInfo.extract
                ? wikiInfo.extract
                : selectedPlace.description || "No additional description is available.";

            detailsContainer.innerHTML = `
                <p class="section-label">DISCOVER SOMETHING BEAUTIFUL</p>

                <h1>${selectedPlace.name}</h1>

                ${image ? `<img src="${image}" alt="${selectedPlace.name}" class="detail-image">` : ""}

                <h2>${selectedPlace.country || "Unknown"}</h2>

                <p>Category: ${selectedPlace.category || "Not available"}</p>
                <p>Region: ${selectedPlace.region || "Not available"}</p>

<p>Latitude: ${selectedPlace.latitude ?? "Not available"}</p>

<p>Longitude: ${selectedPlace.longitude ?? "Not available"}</p>

                <p>${description}</p>
            `;

        } else {

            detailsContainer.innerHTML = "<h1>Destination not found</h1>";

        }

    }

}

displayDestinationDetails();


 // Add to Favourites

const favoriteButton = document.getElementById("favorite-btn");

if (favoriteButton) {
    favoriteButton.addEventListener("click", function() {

        const selectedName = localStorage.getItem("selectedDestination");

        let favorites = JSON.parse(localStorage.getItem("favorites")) || [];

        const onlineInfo = JSON.parse(
            localStorage.getItem("selectedDestinationInfo")
        );

        const selectedPlace = destinationData.find(function(destination) {
            return destination.name === selectedName;
        });

        const placeInfo = onlineInfo || selectedPlace;

        const placeData = {
            name: selectedName,
            country: placeInfo ? placeInfo.country : "Unknown",
            image: placeInfo ? (placeInfo.image || "") : "",
            description: selectedPlace ? selectedPlace.description : ""
        };

        const existingIndex = favorites.findIndex(function(place) {
            return (typeof place === "string" ? place : place.name) === selectedName;
        });

        if (existingIndex !== -1) {
            favorites[existingIndex] = placeData;
        } else {
            favorites.push(placeData);
        }

        localStorage.setItem("favorites", JSON.stringify(favorites));

        favoriteButton.textContent = "Added to Favourites";
    });
}





// Display Favourites

const favouritesContainer = document.getElementById("favourites-container");

function displayFavourites() {

    if (favouritesContainer) {

        const favorites = JSON.parse(localStorage.getItem("favorites")) || [];

        if (favorites.length > 0) {

            favouritesContainer.innerHTML = "";

            favorites.forEach(function(place) {

                if (typeof place === "string") {
                    place = { name: place };
                }

                const fixedPlace = destinationData.find(function(destination) {
                    return destination.name === place.name;
                });

                const image = place.image || (fixedPlace ? fixedPlace.image : "");
                const country = place.country || (fixedPlace ? fixedPlace.country : "");
                const description = place.description || (fixedPlace ? fixedPlace.description : "");

                favouritesContainer.innerHTML += `
                    <div class="destination-card">

                        ${image ? `<img src="${image}" alt="${place.name}">` : ""}

                        <div class="card-content">

                            <h3>${place.name}</h3>

                            <p>${country}</p>

                            <p>${description}</p>

                          <button class="details-btn" data-name="${place.name}">
    View Details
</button>

<button class="remove-favourite" data-name="${place.name}">
    Remove
</button>

                        </div>
                    </div>
                `;
            });

            const removeButtons = document.querySelectorAll(".remove-favourite");

            removeButtons.forEach(function(button) {

                button.addEventListener("click", function() {

                    const placeName = button.dataset.name;

                    let favorites = JSON.parse(localStorage.getItem("favorites")) || [];

                    favorites = favorites.filter(function(place) {
                        return (typeof place === "string" ? place : place.name) !== placeName;
                    });

                    localStorage.setItem("favorites", JSON.stringify(favorites));

                    displayFavourites();

                });

            });

        } else {

            favouritesContainer.innerHTML =
                "<p>You haven't added any favourites yet.</p>";

        }
    }
}

displayFavourites();

// Category Filter

const categoryCards = document.querySelectorAll(".category-card");
const destinationCards = document.querySelectorAll(".destination-card");

categoryCards.forEach(function(category) {

    category.addEventListener("click", function() {

        const selectedCategory = category.dataset.filter;

        destinationCards.forEach(function(destination) {

            const categories = destination.dataset.category.split(" ");

            if (categories.includes(selectedCategory)) {
                destination.style.display = "block";
            } else {
                destination.style.display = "none";
            }

        });

    });

});
// Display Backend Destinations

async function displayBackendDestinations() {

    const container = document.getElementById("destination-container");

    if (!container) return;

    const destinations = await getBackendDestinations();

    destinations.forEach(function(place) {

        const alreadyExists = Array.from(
            container.querySelectorAll("h3")
        ).some(function(heading) {
            return heading.textContent.includes(place.name);
        });

        if (!alreadyExists) {

            container.innerHTML += `
                <div class="destination-card">

                    <div class="card-content">

                        <p class="card-category">${place.category}</p>

                        <h3>${place.name}, ${place.country}</h3>

                        <button class="details-btn"
                            data-name="${place.name}">
                            View Details
                        </button>

                    </div>

                </div>
            `;
        }

    });
}

displayBackendDestinations();