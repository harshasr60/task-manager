const express = require("express");
const cors = require("cors");

const app = express();
const PORT = 5000;


app.use(cors());
app.use(express.json());


let tasks = [
    {
        id: 1,
        title: "Learn React",
        completed: false,
    },
];


app.get("/tasks", (req, res) => {
    res.status(200).json(tasks);
});


app.post("/tasks", (req, res) => {
    const { title } = req.body;

    if (!title || title.trim() === "") {
        return res.status(400).json({
            message: "Task title cannot be empty",
        });
    }

    const newTask = {
        id: Date.now(),
        title,
        completed: false,
    };

    tasks.push(newTask);

    res.status(201).json(newTask);
});


app.put("/tasks/:id", (req, res) => {
    const taskId = Number(req.params.id);

    const task = tasks.find((t) => t.id === taskId);

    if (!task) {
        return res.status(404).json({
            message: "Task not found",
        });
    }

    task.completed = !task.completed;

    res.status(200).json(task);
});


app.delete("/tasks/:id", (req, res) => {
    const taskId = Number(req.params.id);

    const taskExists = tasks.some((t) => t.id === taskId);

    if (!taskExists) {
        return res.status(404).json({
            message: "Task not found",
        });
    }

    tasks = tasks.filter((t) => t.id !== taskId);

    res.status(200).json({
        message: "Task deleted successfully",
    });
});



app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});