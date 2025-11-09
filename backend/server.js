// Simple Role-Based Backend (No DB)
const express = require("express");
const cors = require("cors");
const app = express();

// ✅ Allow all origins for local testing
app.use(cors({ origin: "*" }));
app.use(express.json());

// ✅ Simple test route (for browser check)
app.get("/", (req, res) => {
  res.send("✅ Backend is running successfully on port 4000");
});

// ✅ Dummy user data
let users = [
  { username: "admin", password: "admin123", role: "admin" },
  { username: "user", password: "user123", role: "user" },
];

// ✅ Sample entries (History of Computers)
let entries = [
  { title: "1940s - First Computers", content: "ENIAC, vacuum tubes, early computing era." },
  { title: "1970s - Microprocessors", content: "Intel 4004 started the microprocessor revolution." },
];

// ✅ Login Route
app.post("/api/login", (req, res) => {
  const { username, password } = req.body;
  const user = users.find((u) => u.username === username && u.password === password);
  if (!user) return res.status(401).json({ error: "Invalid credentials" });
  res.json({ message: "Login success", user });
});

// ✅ Register Route
app.post("/api/register", (req, res) => {
  const { username, password } = req.body;
  if (users.find((u) => u.username === username))
    return res.status(400).json({ error: "User already exists" });
  users.push({ username, password, role: "user" });
  res.json({ message: "Registered successfully" });
});

// ✅ Get All Entries
app.get("/api/entries", (req, res) => res.json(entries));

// ✅ Add Entry (Admin only)
app.post("/api/entries", (req, res) => {
  const { username, title, content } = req.body;
  const user = users.find((u) => u.username === username);
  if (!user || user.role !== "admin")
    return res.status(403).json({ error: "Only admin can add entries" });
  entries.push({ title, content });
  res.json({ message: "Entry added successfully" });
});

// ✅ Start server
app.listen(4000, () => console.log("🚀 Backend running on http://127.0.0.1:4000"));
