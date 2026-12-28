const express = require("express");

const app = express();
app.use(express.json());

// Dữ liệu tạm trong bộ nhớ (chưa dùng database cho đỡ thêm công nghệ)
const items = [
  { id: 1, name: "Learn Docker" },
  { id: 2, name: "Build CI pipeline" },
  { id: 3, name: "Deploy with ArgoCD (v3)" },
];

app.get("/health", (req, res) => {
  res.json({ status: "ok" });
});

app.get("/api/items", (req, res) => {
  res.json(items);
});

app.post("/api/items", (req, res) => {
  const name = req.body?.name;
  if (!name || typeof name !== "string") {
    return res.status(400).json({ error: "name is required" });
  }
  const item = { id: items.length + 1, name };
  items.push(item);
  res.status(201).json(item);
});

module.exports = app;