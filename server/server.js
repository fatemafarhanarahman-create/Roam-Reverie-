
const express = require("express");
const path = require("path");

// Import destination routes
const destinationRoutes = require("./routes/destinationRoutes");

const app = express();
const PORT = 3000;

// Middleware
app.use(express.json());

// Serve frontend files
app.use(express.static(path.join(__dirname, "../client/public")));

// Connect API routes
app.use("/api/destinations", destinationRoutes);

// Start server
app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});