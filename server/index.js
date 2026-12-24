
const express = require("express");

const app = express();
const PORT = 4001;

// Middleware
app.use(express.json());

// Test route
app.get("/", (req, res) => {
    res.send("Express server is running!");
});

// Start server
app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
