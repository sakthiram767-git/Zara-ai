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

app.post("/chat", async (req, res) => {
  try {
    const message = String(req.body.message || "").trim();

    if (!message) {
      return res.status(400).json({
        error: "Please enter a message"
      });
    }

    const apiKey = process.env.GEMINI_API_KEY;

    if (!apiKey) {
      return res.status(500).json({
        error: "Gemini API key is missing"
      });
    }

    const response = await fetch(
      "https://generativelanguage.googleapis.com/v1beta/interactions",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "x-goog-api-key": apiKey
        },
        body: JSON.stringify({
          model: "gemini-3.5-flash-lite",
          input: message,
          system_instruction:
            "You are ZARA AI, a helpful personal assistant. Support Tamil and English. Always reply in the same language as the user.",
          store: false
        })
      }
    );

    const data = await response.json();

    if (!response.ok) {
      console.error("Gemini error:", data);
      return res.status(502).json({
        error: data.error?.message || "Gemini request failed"
      });
    }

    
const reply = (data.steps || [])
  .filter(step => step.type === "model_output")
  .flatMap(step => step.content || [])
  .filter(item => item.type === "text")
  .map(item => item.text || "")
  .join("\n");

if (!reply.trim()) {
  console.error("Gemini response:", JSON.stringify(data));
  return res.status(502).json({
    error: "Gemini returned no text. Check Render Logs."
  });
}

res.json({ reply });


    res.json({
      reply: reply || "No response received from AI."
    });

  } catch (error) {
    console.error(error);
    res.status(500).json({
      error: "Server error: " + error.message
    });
  }
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, "0.0.0.0", () => {
  console.log("ZARA AI is running!");
});
