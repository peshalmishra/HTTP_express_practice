const express = require('express');
const app = express();
const port = 3031;

app.use(express.json());

let tasks = [
    { id: 1, title: "Learn Express", completed: false },
    { id: 2, title: "Build API", completed: true }
];
let nextId = 3;

app.get('/', (req, res) => {
    res.status(200).send("Task Manager API is running. Access /tasks to view data.");
});

app.get('/tasks', (req, res) => {
    const { completed } = req.query;
    
    if (completed !== undefined) {
        const isCompleted = completed === 'true';
        const filteredTasks = tasks.filter(t => t.completed === isCompleted);
        return res.json(filteredTasks);
    }
    
    res.json(tasks);
});

app.get('/tasks/:id', (req, res) => {
    const id = parseInt(req.params.id);
    const task = tasks.find(t => t.id === id);

    if (!task) {
        return res.status(404).send();
    }

    res.json(task);
});

app.post('/tasks', (req, res) => {
    const { title, completed } = req.body;
    
    const newTask = {
        id: nextId++,
        title,
        completed: completed || false
    };

    tasks.push(newTask);
    res.status(201).json(newTask);
});

app.put('/tasks/:id', (req, res) => {
    const id = parseInt(req.params.id);
    const taskIndex = tasks.findIndex(t => t.id === id);

    if (taskIndex === -1) {
        return res.status(404).send();
    }

    const updatedTask = {
        ...tasks[taskIndex],
        ...req.body,
        id 
    };

    tasks[taskIndex] = updatedTask;
    res.json(updatedTask);
});

app.delete('/tasks/:id', (req, res) => {
    const id = parseInt(req.params.id);
    const taskIndex = tasks.findIndex(t => t.id === id);

    if (taskIndex === -1) {
        return res.status(404).send();
    }

    tasks.splice(taskIndex, 1);
    res.status(204).send();
});

app.listen(port, () => {
    console.log(`Server running on port ${port}`);
});