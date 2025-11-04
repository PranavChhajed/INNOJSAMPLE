// src/api.js

const API_BASE_URL = "http://127.0.0.1:5000"; // Flask backend URL

// Function to test backend connection
export async function testBackend() {
  try {
    const response = await fetch(`${API_BASE_URL}/`);
    const data = await response.json();
    console.log("✅ Backend connected:", data);
    return data;
  } catch (error) {
    console.error("❌ Backend connection failed:", error);
  }
}

// Example: GET request to fetch all users (if you have a /users route)
export async function getUsers() {
  try {
    const response = await fetch(`${API_BASE_URL}/users`);
    if (!response.ok) throw new Error("Failed to fetch users");
    return await response.json();
  } catch (error) {
    console.error("❌ Error fetching users:", error);
    return [];
  }
}

// Example: POST request to add a new user (if you have a /add_user route)
export async function addUser(userData) {
  try {
    const response = await fetch(`${API_BASE_URL}/add_user`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(userData),
    });
    return await response.json();
  } catch (error) {
    console.error("❌ Error adding user:", error);
  }
}
