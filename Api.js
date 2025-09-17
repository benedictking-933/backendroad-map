const express = require("express");

const app = express();
const PORT = 5000;

app.use(express.json());

app.post("/api/users", (req, res) => {
  const { name, id, age } = req.body;
  if (!name || !id || !age) {
    return res.status(400).json({ error: "Please provide name, id, and age" });
  }
  res.json({
    message: "User data received successfully",
    user: { name, id, age }
  });
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
