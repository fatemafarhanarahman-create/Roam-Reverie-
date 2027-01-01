// API Function: Search Destinations

async function searchDestinations(city) {

    const apiURL = `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(city)}&count=10&language=en`;

    const response = await fetch(apiURL);

    if (!response.ok) {
        throw new Error("Failed to fetch destinations");
    }

    const data = await response.json();

    return data.results || [];
}



 // Wikipedia API - Get Destination Information


// Wikipedia API - Get Destination Information

async function getWikipediaSummary(placeName, country, region) {

    try {

        const searchName = region
            ? `${placeName}, ${region}`
            : `${placeName}, ${country}`;

        const url = `https://en.wikipedia.org/api/rest_v1/page/summary/${encodeURIComponent(placeName)}`;

        const response = await fetch(url);

        if (!response.ok) {
            return null;
        }

        const data = await response.json();

        return {
            extract: data.extract || "",
            thumbnail: data.thumbnail || null
        };

    } catch (error) {

        console.error("Wikipedia API Error:", error);

        return null;

    }
}


// Curated Travel Destinations

async function searchDestinationsByCategory(category) {

    const destinations = [
        // Beaches
        { name: "Bondi Beach", country: "Australia", category: "beaches", wiki: "Bondi Beach" },
        { name: "Whitehaven Beach", country: "Australia", category: "beaches", wiki: "Whitehaven Beach" },
        { name: "Waikiki Beach", country: "USA", category: "beaches", wiki: "Waikiki" },
        { name: "Maya Bay", country: "Thailand", category: "beaches", wiki: "Maya Bay" },

        // Mountains
        { name: "Mount Everest", country: "Nepal", category: "mountains", wiki: "Mount Everest" },
        { name: "Mount Fuji", country: "Japan", category: "mountains", wiki: "Mount Fuji" },
        { name: "Matterhorn", country: "Switzerland", category: "mountains", wiki: "Matterhorn" },
        { name: "Swiss Alps", country: "Switzerland", category: "mountains", wiki: "Swiss Alps" },

        // Cities
        { name: "Paris", country: "France", category: "cities", wiki: "Paris" },
        { name: "Kyoto", country: "Japan", category: "cities", wiki: "Kyoto" },
        { name: "Rome", country: "Italy", category: "cities", wiki: "Rome" },
        { name: "Venice", country: "Italy", category: "cities", wiki: "Venice" },

        // Historic Places
        { name: "Taj Mahal", country: "India", category: "historic places", wiki: "Taj Mahal" },
        { name: "Petra", country: "Jordan", category: "historic places", wiki: "Petra" },
        { name: "Machu Picchu", country: "Peru", category: "historic places", wiki: "Machu Picchu" },
        { name: "Colosseum", country: "Italy", category: "historic places", wiki: "Colosseum" },

        // Nature
        { name: "Iguazu Falls", country: "Argentina and Brazil", category: "nature", wiki: "Iguazu Falls" },
        { name: "Banff National Park", country: "Canada", category: "nature", wiki: "Banff National Park" },
        { name: "Plitvice Lakes", country: "Croatia", category: "nature", wiki: "Plitvice Lakes National Park" },
        { name: "Amazon Rainforest", country: "South America", category: "nature", wiki: "Amazon rainforest" }
    ];

    const selectedDestinations =
        category === "all"
            ? destinations
            : destinations.filter(function(place) {
                return place.category === category.toLowerCase();
            });

    const results = await Promise.all(
        selectedDestinations.map(async function(place) {

            try {

                const url =
                    `https://en.wikipedia.org/api/rest_v1/page/summary/${encodeURIComponent(place.wiki)}`;

                const response = await fetch(url);

                if (!response.ok) return null;

                const data = await response.json();

                if (!data.thumbnail?.source) return null;

                return {
                    name: place.name,
                    country: place.country,
                    category: place.category,
                    image: data.thumbnail.source,
                    description: data.extract || "Explore this destination."
                };

            } catch (error) {
                console.log("Image loading error:", place.name);
                return null;
            }

        })
    );

    return results.filter(function(place) {
        return place !== null;
    });
}
// Backend API - Get all destinations

async function getBackendDestinations() {

    try {
        const response = await fetch("/api/destinations");

        if (!response.ok) {
            throw new Error("Failed to fetch destinations");
        }

        const data = await response.json();

        console.log("Backend destinations:", data);

        return data;

    } catch (error) {
        console.error("Backend API Error:", error);
        return [];
    }
}