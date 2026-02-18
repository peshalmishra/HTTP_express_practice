const axios = require('axios');

const BASE_URL = 'http://localhost:3031/tasks';

async function testAPI() {
    try {
        console.log("--- 1. Fetching All Tasks ---");
        const allTasks = await axios.get(BASE_URL);
        console.log(allTasks.data);

        console.log("\n--- 2. creating New Task ---");
        const newTask = await axios.post(BASE_URL, { 
            title: "Test Axios", 
            completed: false 
        });
        console.log("Created:", newTask.data);

        console.log("\n--- 3. Fetching Single Task (ID: 1) ---");
        const taskOne = await axios.get(`${BASE_URL}/1`);
        console.log("Found:", taskOne.data);

        console.log("\n--- 4. Updating Task (ID: 1) ---");
        const updatedTask = await axios.put(`${BASE_URL}/1`, { 
            title: "Learn Express & Axios", 
            completed: true 
        });
        console.log("Updated:", updatedTask.data);

        console.log("\n--- 5. Deleting Task (ID: 2) ---");
        await axios.delete(`${BASE_URL}/2`);
        console.log("Task 2 Deleted (Status 204)");

        console.log("\n--- Final Check: Fetching All Tasks ---");
        const finalCheck = await axios.get(BASE_URL);
        console.log(finalCheck.data);

    } catch (error) {
        console.error("Error:", error.message);
        if (error.response) console.error("Status:", error.response.status);
    }
}

testAPI();