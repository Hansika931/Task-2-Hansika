const express = require("express");

const app = express();

const PORT = 3000;

// Middleware
app.use(express.json());

// Sample Data
const users = [
    {
        id: 1,
        name: "Hansika"
    },
    {
        id: 2,
        name: "Rahul"
    }
];

// Home Route
app.get("/", (req, res) => {
    res.send("Server is running!");
});

// GET API
app.get("/users", (req, res) => {
    res.status(200).json(users);
});

// POST API
app.post("/users", (req, res) => {

    const newUser = req.body;

    if (!newUser.name) {
        return res.status(400).json({
            message: "Name is required"
        });
    }

    users.push(newUser);

    res.status(201).json({
        message: "User Added Successfully",
        user: newUser
    });

});

// Start Server
app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});