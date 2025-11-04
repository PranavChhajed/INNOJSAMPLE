import requests

BASE_URL = "http://127.0.0.1:5000"  # Your Flask backend URL

# 1. Test / route
response = requests.get(f"{BASE_URL}/")
print("1️⃣ Root Route Response:", response.json())

# 2. Register a new user
register_data = {
    "username": "jiya",
    "email": "jiya@example.com",
    "password": "test123",
    "full_name": "Jiya Lakhani"
}

response = requests.post(f"{BASE_URL}/register", json=register_data)
print("\n2️⃣ Register Response:", response.json())

# 3. Login with the same user
login_data = {
    "username": "jiya",
    "password": "test123"
}

response = requests.post(f"{BASE_URL}/login", json=login_data)
print("\n3️⃣ Login Response:", response.json())

# 4. Fetch user profile (assuming user ID = 1)
response = requests.get(f"{BASE_URL}/profile/1")
print("\n4️⃣ Profile Response:", response.json())
