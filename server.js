const express = require("express");

const app = express();

app.use(express.json());

const PORT = 3000;

app.get("/", (req, res) => {
    res.send("Cybersecurity Incident Tracker API is running!");
});
app.get("/api/incidents", (req, res) => {
    res.json([]);
});
app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});