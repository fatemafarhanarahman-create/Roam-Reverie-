
// Temporary destination data

let destinations = [
    {
        id: 1,
        name: "Bali",
        country: "Indonesia",
        category: "beach",
         latitude: "-8.4095",
         longitude: "115.1889"
    },
    {
        id: 2,
        name: "Swiss Alps",
        country: "Switzerland",
        category: "mountain",
         latitude: "46.8182",
        longitude: "8.2275"
    },
    {
        id: 3,
        name: "Paris",
        country: "France",
        category: "city",
        latitude: "48.8566",
        longitude: "2.3522"
    },
    {
        id: 4,
        name: "Santorini",
        country: "Greece",
        category: "beach",
         latitude: "36.3932",
        longitude: "25.4615"
    },
    {
        id: 5,
        name: "Kyoto",
        country: "Japan",
        category: "city",
        latitude: "35.0116",
        longitude: "135.7681"
    }
];

// Get all destinations
function getAllDestinations(req, res) {
    res.json(destinations);
}

// Get destination by ID
function getDestinationById(req, res) {
    const id = Number(req.params.id);

    const destination = destinations.find(function(place) {
        return place.id === id;
    });

    if (!destination) {
        return res.status(404).json({
            message: "Destination not found"
        });
    }

    res.json(destination);
}

// Add a new destination
function addDestination(req, res) {
   const newDestination = {
    id: Date.now(),
    name: req.body.name,
    country: req.body.country,
    category: req.body.category,
    region: req.body.region,
    latitude: req.body.latitude,
    longitude: req.body.longitude
};

    destinations.push(newDestination);

    res.status(201).json(newDestination);
}

// Update a destination
function updateDestination(req, res) {
    const id = Number(req.params.id);

    const destination = destinations.find(function(place) {
        return place.id === id;
    });

    if (!destination) {
        return res.status(404).json({
            message: "Destination not found"
        });
    }

    destination.name = req.body.name || destination.name;
    destination.country = req.body.country || destination.country;
    destination.category = req.body.category || destination.category;
    destination.region = req.body.region ?? destination.region;
    destination.latitude = req.body.latitude ?? destination.latitude;
    destination.longitude = req.body.longitude ?? destination.longitude;


    res.json(destination);
}

// Delete a destination
function deleteDestination(req, res) {
    const id = Number(req.params.id);

    const index = destinations.findIndex(function(place) {
        return place.id === id;
    });

    if (index === -1) {
        return res.status(404).json({
            message: "Destination not found"
        });
    }

    destinations.splice(index, 1);

    res.json({
        message: "Destination deleted successfully"
    });
}

module.exports = {
    getAllDestinations,
    getDestinationById,
    addDestination,
    updateDestination,
    deleteDestination
};
