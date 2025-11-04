from flask import Flask, jsonify, request
from flask_sqlalchemy import SQLAlchemy
from flask_cors import CORS
from dotenv import load_dotenv
from werkzeug.security import generate_password_hash, check_password_hash
from sqlalchemy.exc import OperationalError
import os
import sys

# -------------------- SETUP --------------------
load_dotenv()

app = Flask(__name__)
CORS(app)

# -------------------- DATABASE CONFIG --------------------
# Build DB URL
database_url = os.getenv("DATABASE_URL")
if not database_url:
    db_user = os.getenv("DB_USER", "postgres")
    db_pass = os.getenv("DB_PASS", "")
    db_host = os.getenv("DB_HOST", "localhost")
    db_port = os.getenv("DB_PORT", "5432")
    db_name = os.getenv("DB_NAME", "innojiya_db")
    database_url = f"postgresql+psycopg2://{db_user}:{db_pass}@{db_host}:{db_port}/{db_name}"

app.config["SQLALCHEMY_DATABASE_URI"] = "postgresql+psycopg2://innojiya_user:12345@localhost/innojiya_db"
app.config["SQLALCHEMY_TRACK_MODIFICATIONS"] = False

db = SQLAlchemy(app)

# -------------------- MODELS --------------------
class User(db.Model):
    id = db.Column(db.Integer, primary_key=True)
    username = db.Column(db.String(80), unique=True, nullable=False)
    email = db.Column(db.String(120), unique=True, nullable=False)
    password = db.Column(db.String(200), nullable=False)
    full_name = db.Column(db.String(120))

    def to_dict(self):
        return {
            "id": self.id,
            "username": self.username,
            "email": self.email,
            "full_name": self.full_name,
        }

# -------------------- ROUTES --------------------
@app.route("/")
def home():
    return jsonify({"message": "Innomate backend is running!"})

@app.route("/register", methods=["POST"])
def register():
    data = request.get_json()
    username = data.get("username")
    email = data.get("email")
    password = data.get("password")
    full_name = data.get("full_name")

    if not all([username, email, password]):
        return jsonify({"error": "Username, email, and password are required"}), 400

    existing = User.query.filter((User.username == username) | (User.email == email)).first()
    if existing:
        return jsonify({"error": "Username or email already exists"}), 400

    hashed_pw = generate_password_hash(password)
    new_user = User(username=username, email=email, password=hashed_pw, full_name=full_name)
    db.session.add(new_user)
    db.session.commit()

    return jsonify({"message": "User registered successfully!"}), 201

@app.route("/login", methods=["POST"])
def login():
    data = request.get_json()
    username = data.get("username")
    password = data.get("password")

    user = User.query.filter_by(username=username).first()
    if not user or not check_password_hash(user.password, password):
        return jsonify({"error": "Invalid username or password"}), 401

    return jsonify({"message": "Login successful!", "user": user.to_dict()}), 200

@app.route("/profile/<int:user_id>", methods=["GET"])
def profile(user_id):
    user = User.query.get(user_id)
    if not user:
        return jsonify({"error": "User not found"}), 404
    return jsonify(user.to_dict()), 200

# -------------------- MAIN --------------------
if __name__ == "__main__":
    try:
        with app.app_context():
            db.create_all()
            print("\n✅ Tables created successfully!\n")
    except OperationalError as e:
        print("\n❌ ERROR: Could not connect to PostgreSQL.")
        print("Make sure your DB is running and the credentials are correct.")
        print(f"Using DATABASE_URL: {database_url}\n")
        print("Full error (for debugging):")
        print(e)
        sys.exit(1)

    app.run(debug=True)
