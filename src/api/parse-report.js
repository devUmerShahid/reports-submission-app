// api/parse-report.js
import process from "node:process";
import { GoogleGenerativeAI } from "@google/generative-ai";

export default async function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).json({ error: "Method not allowed" });
  }

  if (!process.env.GEMINI_API_KEY) {
    return res.status(500).json({ error: "Missing GEMINI_API_KEY" });
  }

  try {
    const { text } = req.body;
    if (!text) return res.status(400).json({ error: "Missing text" });

    const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);
    const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" }); // or gemini-pro if that's your default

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
    } catch {
      return res.status(500).json({ error: "Invalid JSON from Gemini", rawOutput });
    }

    return res.status(200).json({ data: parsed });
  } catch (err) {
    console.error("API error:", err);
    return res.status(500).json({ error: "Internal server error" });
  }
}
