# Task Manager API

A simple RESTful API built with **Express.js** to manage tasks. This project allows you to create, read, update, and delete tasks (CRUD operations) and includes a query filter for task completion status.

## 📋 Features

* [cite_start]**GET /tasks**: Retrieve all tasks or filter by completion status (e.g., `?completed=true`) [cite: 12-16].
* [cite_start]**GET /tasks/:id**: Retrieve a single task by its unique ID [cite: 17-19].
* [cite_start]**POST /tasks**: Create a new task (defaults to `completed: false`) [cite: 20-25].
* [cite_start]**PUT /tasks/:id**: Update an existing task's title or status [cite: 26-28].
* [cite_start]**DELETE /tasks/:id**: Remove a task from the list [cite: 29-31].

## 🛠️ Tech Stack

* **Node.js**: Runtime environment.
* **Express.js**: Web framework for the API.
* **Nodemon**: Development tool for auto-restarts.
* **Axios**: HTTP client (used for testing/fetching).

## 🚀 Installation & Setup

1.  **Initialize the project** (if you haven't already):
    ```bash
    npm init -y
    ```

2.  **Install dependencies**:
    ```bash
    npm install express axios
    npm install --save-dev nodemon
    ```

3.  **Project Structure**:
    Ensure your main server file is named `index1.js` (as defined in `package.json`).

## 🏃‍♂️ How to Run

### Development Mode (Auto-restart)
Use this command while developing. It uses `nodemon` to restart the server automatically when you save changes.
```bash
npm run dev
