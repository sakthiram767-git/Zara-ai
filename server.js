
const express = require("express");

const app = express();

app.use(express.json());

app.get("/", (req, res) => {
  res.json({
    name: "ZARA AI",
    message: "Hello! I am Zara, your personal AI assistant.",
    status: "online"
  });
});

app.get("/health", (req, res) => {
  res.json({
    status: "healthy"
  });
});

app.post("/chat", (req, res) => {
  const message = req.body.message || "";

  res.json({
    reply: "Hello! You said: " + message
  });
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, "0.0.0.0", () => {
  console.log("ZARA AI is running!");
});
