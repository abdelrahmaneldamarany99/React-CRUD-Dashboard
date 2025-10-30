const express = require("express");
const cors = require("cors");
const bodyParser = require("body-parser");
const fs = require("fs-extra");
const path = require("path");

const app = express();
const PORT = 5000;
const DATA_FILE = path.join(__dirname, "users.json");

app.use(cors());
app.use(bodyParser.json());

// Helper: Read users from file
async function readUsers() {
  try {
    const data = await fs.readFile(DATA_FILE, "utf-8");
    return JSON.parse(data);
  } catch (error) {
    return [];
  }
}

// Helper: Write users to file
async function writeUsers(users) {
  await fs.writeFile(DATA_FILE, JSON.stringify(users, null, 2));
}

// GET /api/users (with filters)
app.get("/api/users", async (req, res) => {
  const users = await readUsers();
  const { name = "", email = "", status = "", privilege = "" } = req.query;

  const filtered = users.filter((u) => {
    const nameMatch = u.name.toLowerCase().includes(name.toLowerCase());
    const emailMatch = u.email.toLowerCase().includes(email.toLowerCase());
    const statusMatch = status ? u.status === status : true;
    const privilegeMatch = privilege ? u.privilege === privilege : true;
    return nameMatch && emailMatch && statusMatch && privilegeMatch;
  });

  res.json(filtered);
});

// POST /api/users
app.post("/api/users", async (req, res) => {
  const { name, email, status, privilege } = req.body;
  if (!name || !email) return res.status(400).json({ error: "Invalid data" });

  const users = await readUsers();
  const newUser = {
    id: Date.now(),
    name,
    email,
    status,
    privilege,
    createdAt: new Date().toISOString(),
  };
  users.push(newUser);
  await writeUsers(users);
  res.status(201).json(newUser);
});

// PUT /api/users/:id
app.put("/api/users/:id", async (req, res) => {
  const id = Number(req.params.id);
  const { name, email, status, privilege } = req.body;

  const users = await readUsers();
  const index = users.findIndex((u) => u.id === id);
  if (index === -1) return res.status(404).json({ error: "User not found" });

  users[index] = { ...users[index], name, email, status, privilege };
  await writeUsers(users);
  res.json(users[index]);
});

// DELETE /api/users/:id
app.delete("/api/users/:id", async (req, res) => {
  const id = Number(req.params.id);
  const users = await readUsers();
  const filtered = users.filter((u) => u.id !== id);
  await writeUsers(filtered);
  res.json({ success: true });
});

app.listen(PORT, () =>
  console.log(`Server running on http://localhost:${PORT}`)
);
