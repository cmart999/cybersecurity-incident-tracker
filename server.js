const express = require("express");

const app = express();

app.use(express.json());

const PORT = 3000;
const incidents = [
    {
        id: 1,
        title: "Phishing Email",
        description: "Employee received a suspicious email requesting login credentials.",
        severity: "High",
        status: "Open"
    },
    {
        id: 2,
        title: "Malware Detected", 
        description: "Antivirus software detected malware on a company workstation.",
        severity: "Critical",
        status: "Investigating",
    }
];

app.get("/", (req, res) => {
    res.send("Cybersecurity Incident Tracker API is running!");
});
app.get("/api/incidents", (req, res) => {
    res.json(incidents);
});
app.post("/api/incidents", (req, res) => {
    const newIncident = req.body;

    if (!newIncident || typeof newIncident !== "object" ||
Array.isArray(newIncident)) {
        return res.status(400).json({ message: "Invalid incident data."
});
    }
    if (
        typeof newIncident.title !== "string" ||
        !newIncident.title.trim() ||
        typeof newIncident.description !== "string" ||
        !newIncident.description.trim() ||
        !["Low", "Medium", "High", "Critical"].includes(newIncident.severity)
    ||
        !["Open", "Investigating", "Resolved"].includes(newIncident.status)
    ) {
        return res.status(400).json({
            message: "Invalid or missing incident fields."
        });
    }

    newIncident.id = incidents.length + 1;

    incidents.push(newIncident);

    res.status(201).json({
        message: "Incident created successfully!",
        incident: newIncident
    });   
});
app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});