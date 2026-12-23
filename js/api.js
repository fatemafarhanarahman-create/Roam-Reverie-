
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

async function getWikipediaSummary(placeName, country, region) {
    try {
        const searchQueries = [
            `${placeName} ${country || ""}`,
            `${placeName} ${region || ""}`,
            placeName
        ];

        for (const searchQuery of searchQueries) {

            const searchURL = `https://en.wikipedia.org/w/api.php?action=query&list=search&srsearch=${encodeURIComponent(searchQuery)}&srlimit=3&format=json&origin=*`;

            const searchResponse = await fetch(searchURL);

            if (!searchResponse.ok) {
                continue;
            }

            const searchData = await searchResponse.json();

            if (!searchData.query.search.length) {
                continue;
            }

            for (const result of searchData.query.search) {

                const summaryURL = `https://en.wikipedia.org/api/rest_v1/page/summary/${encodeURIComponent(result.title)}`;

                const response = await fetch(summaryURL);

                if (!response.ok) {
                    continue;
                }

                const data = await response.json();

                if (
                    data.type !== "disambiguation" &&
                    data.thumbnail &&
                    data.thumbnail.source
                ) {
                    return data;
                }
            }
        }

        return null;

    } catch (error) {
        console.log("Wikipedia API error:", error);
        return null;
    }
}
