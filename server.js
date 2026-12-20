const express = require("express");
const cors = require("cors");
const fs = require("fs");

const app = express();
const PORT = 3000;

app.use(cors());
app.use(express.json());

const USERS_FILE = "users.json";

function getUsers() {
    if (!fs.existsSync(USERS_FILE)) {
        fs.writeFileSync(USERS_FILE, "[]");
    }

    return JSON.parse(fs.readFileSync(USERS_FILE, "utf8"));
}

function saveUsers(users) {
    fs.writeFileSync(USERS_FILE, JSON.stringify(users, null, 2));
}

app.post("/signup", (req, res) => {
    const { name, email, password } = req.body;

    if (!name || !email || !password) {
        return res.status(400).json({
            message: "Please fill all fields."
        });
    }

    const users = getUsers();

    const existingUser = users.find(
        user => user.email.toLowerCase() === email.toLowerCase()
    );

    if (existingUser) {
        return res.status(409).json({
            message: "Account already exists."
        });
    }

    users.push({
        id: Date.now(),
        name,
        email,
        password
    });

    saveUsers(users);

    res.json({
        success: true,
        message: "Account created successfully."
    });
});

app.post("/login", (req, res) => {
    const { email, password } = req.body;

    const users = getUsers();

    const user = users.find(
        user =>
            user.email.toLowerCase() === email.toLowerCase() &&
            user.password === password
    );

    if (!user) {
        return res.status(401).json({
            message: "Invalid email or password."
        });
    }

    res.json({
        success: true,
        message: "Login successful.",
        user: {
            id: user.id,
            name: user.name,
            email: user.email
        }
    });
});

app.listen(PORT, () => {
    console.log(`Plant Care server running at http://localhost:${PORT}`);
});