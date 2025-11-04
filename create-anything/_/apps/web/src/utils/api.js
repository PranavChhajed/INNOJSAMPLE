// src/utils/api.js
const API_BASE_URL = "http://127.0.0.1:5000";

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
