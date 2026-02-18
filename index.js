const express = require('express');

const app = express();
const PORT = 3007;

app.use(express.json());

let users = [
    { id: 1, name: "Rashmi", age: 22 },
    { id: 2, name: "Supriya", age: 25 }
];

// GET all users
app.get('/users', (req, res) => {
    res.json(users);
});

// GET single user
app.get('/users/:id', (req, res) => {
    const id = parseInt(req.params.id, 10);

    const user = users.find(u => u.id === id);

    if (!user) {
        return res.status(404).json({ message: "User not found" });
    }

    res.json(user);
});

// POST create user
app.post('/users', (req, res) => {
    const { name, age } = req.body;

    if (!name || age === undefined || age === null) {
        return res.status(400).json({ message: "Name and age are required" });
    }

    const parsedAge = Number(age);
    if (Number.isNaN(parsedAge)) {
        return res.status(400).json({ message: "Age must be a number" });
    }

    const nextId = users.length ? Math.max(...users.map(u => u.id)) + 1 : 1;

    const newUser = { id: nextId, name, age: parsedAge };

    users.push(newUser);

    res.status(201).json(newUser);
});

// PATCH update user (partial update)
app.patch('/users/:id', (req, res) => {
    const id = parseInt(req.params.id, 10);
    const { name, age } = req.body;

    const user = users.find(u => u.id === id);

    if (!user) {
        return res.status(404).json({ message: "User not found" });
    }

    if (name !== undefined) user.name = name;
    if (age !== undefined) {
        const parsedAge = Number(age);
        if (Number.isNaN(parsedAge)) {
            return res.status(400).json({ message: "Age must be a number" });
        }
        user.age = parsedAge;
    }

    res.json(user);
});

// PUT update user (full update style)
app.put('/users/:id', (req, res) => {
    const id = parseInt(req.params.id, 10);
    const { name, age } = req.body;

    const userIndex = users.findIndex(u => u.id === id);

    if (userIndex === -1) {
        return res.status(404).json({ message: "User not found" });
    }

    if (!name || age === undefined || age === null) {
        return res.status(400).json({ message: "Name and age required for full update" });
    }

    const parsedAge = Number(age);
    if (Number.isNaN(parsedAge)) {
        return res.status(400).json({ message: "Age must be a number" });
    }

    users[userIndex] = { id, name, age: parsedAge };

    res.json(users[userIndex]);
});

// DELETE user
app.delete('/users/:id', (req, res) => {
    const id = parseInt(req.params.id, 10);

    const userIndex = users.findIndex(u => u.id === id);

    if (userIndex === -1) {
        return res.status(404).json({ message: "User not found" });
    }

    const deletedUser = users.splice(userIndex, 1);

    res.json({ message: "User deleted successfully", user: deletedUser[0] });
});

app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});
