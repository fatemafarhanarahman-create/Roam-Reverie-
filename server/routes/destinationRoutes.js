const express = require("express");
const router = express.Router();

const {
    getAllDestinations,
    getDestinationById,
    addDestination,
    updateDestination,
    deleteDestination
} = require("../controllers/destinationController");

// API routes
router.get("/", getAllDestinations);
router.get("/:id", getDestinationById);
router.post("/", addDestination);
router.put("/:id", updateDestination);
router.delete("/:id", deleteDestination);

module.exports = router;