const express = require("express");
const path = require("path");

const app = express();

app.use(express.json());

app.use(express.static(path.join(__dirname, "public")));

app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "public", "index.html"));
});

app.get("/health", (req, res) => {
  res.json({ status: "healthy" });
});

app.post("/chat", (req, res) => {
  const message = req.body.message || "";

  res.json({
    reply: "Hello! I am ZARA AI. You said: " + message
  });
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, "0.0.0.0", () => {
  console.log("ZARA AI is running!");
});
