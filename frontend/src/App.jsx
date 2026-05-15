import React, { useEffect, useState } from "react";

function App() {
    const [tasks, setTasks] = useState([]);
    const [title, setTitle] = useState("");
    const [error, setError] = useState("");

    const API_URL = "http://localhost:5000/tasks";

    // Fetch tasks
    const fetchTasks = async () => {
        try {
            const response = await fetch(API_URL);
            const data = await response.json();
            setTasks(data);
        } catch (err) {
            setError("Failed to fetch tasks");
        }
    };

    useEffect(() => {
        fetchTasks();
    }, []);

    // Add task
    const addTask = async () => {
        if (title.trim() === "") {
            setError("Task title cannot be empty");
            return;
        }

        try {
            const response = await fetch(API_URL, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({ title }),
            });

            if (!response.ok) {
                throw new Error();
            }

            setTitle("");
            setError("");
            fetchTasks();
        } catch (err) {
            setError("Failed to add task");
        }
    };

    // Toggle task
    const toggleTask = async (id) => {
        try {
            const response = await fetch(`${API_URL}/${id}`, {
                method: "PUT",
            });

            if (!response.ok) {
                throw new Error();
            }

            fetchTasks();
        } catch (err) {
            setError("Failed to update task");
        }
    };

    // Delete task
    const deleteTask = async (id) => {
        try {
            const response = await fetch(`${API_URL}/${id}`, {
                method: "DELETE",
            });

            if (!response.ok) {
                throw new Error();
            }

            fetchTasks();
        } catch (err) {
            setError("Failed to delete task");
        }
    };

    return (
        <div className="container">
            <h1>Task Manager</h1>

            <div className="input-section">
                <input
                    type="text"
                    placeholder="Enter task"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                />
                <button onClick={addTask}>Add Task</button>
            </div>

            {error && <p className="error">{error}</p>}

            <ul>
                {tasks.map((task) => (
                    <li key={task.id}>
                        <span className={task.completed ? "completed" : ""}>
                            {task.title}
                        </span>

                        <div>
                            <button onClick={() => toggleTask(task.id)}>
                                {task.completed ? "Undo" : "Complete"}
                            </button>

                            <button onClick={() => deleteTask(task.id)}>Delete</button>
                        </div>
                    </li>
                ))}
            </ul>
        </div>
    );
}

export default App;