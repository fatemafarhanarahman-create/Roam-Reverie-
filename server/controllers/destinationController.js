
// Temporary destination data

let destinations = [
    {
        id: 1,
        name: "Bali",
        country: "Indonesia",
        category: "beach"
    },
    {
        id: 2,
        name: "Swiss Alps",
        country: "Switzerland",
        category: "mountain"
    },
    {
        id: 3,
        name: "Paris",
        country: "France",
        category: "city"
    },
    {
        id: 4,
        name: "Santorini",
        country: "Greece",
        category: "beach"
    },
    {
        id: 5,
        name: "Kyoto",
        country: "Japan",
        category: "city"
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
        category: req.body.category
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
