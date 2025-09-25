// server.js
import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import bodyParser from "body-parser";
import { GoogleGenerativeAI } from "@google/generative-ai";
import process from "node:process";

dotenv.config();

const app = express();
app.use(cors());
app.use(bodyParser.json({ limit: "5mb" }));

// Ensure API key exists
if (!process.env.GEMINI_API_KEY) {
  console.error("Missing GEMINI_API_KEY in .env.local");
  process.exit(1);
}

app.post("/api/parse-report", async (req, res) => {
  try {
    const { text } = req.body;
    if (!text) {
      return res.status(400).json({ error: "Missing text" });
    }

    const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);
    const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });

    const prompt = `
    Extract test steps into JSON with fields:
    TestCase, Description, Elapsed, Status, Reason.
    Return only valid JSON array.
    Raw text:
    """${text}"""
    `;

    const result = await model.generateContent(prompt);
    const rawOutput = result.response.text().trim();
    console.log("Gemini raw output:", rawOutput);

    let parsed;
    try {
      parsed = JSON.parse(rawOutput);
    } catch (err) {
      console.error("JSON parse failed:", err, rawOutput);
      return res.status(500).json({ error: "Invalid JSON from Gemini", rawOutput });
    }

    res.json({ data: parsed });
  } catch (err) {
    console.error("API error:", err);
    res.status(500).json({ error: "Internal server error" });
  }
});

// Run server
const PORT = process.env.PORT || 4000;
app.listen(PORT, () => console.log(`🚀 API server running on http://localhost:${PORT}`));
