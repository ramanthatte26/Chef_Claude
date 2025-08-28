// api.js (root)
import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import { HfInference } from "@huggingface/inference";

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

// Simple health route to test connectivity
app.get("/api/health", (req, res) => res.json({ ok: true }));

const hfToken = process.env.HF_ACCESS_TOKEN;
if (!hfToken) {
  console.error("Missing HF_ACCESS_TOKEN in .env");
  process.exit(1);
}

const hf = new HfInference(hfToken);

// Indian-focused system prompt
const SYSTEM_PROMPT = `
You are an assistant that specializes in Indian cuisine. Given a list of ingredients, suggest one Indian recipe (regional styles welcome: North, South, East, West, and local specialties).
Use the user's ingredients primarily; you may add a few common Indian pantry staples if essential (e.g., turmeric, cumin, coriander, garam masala, mustard seeds, curry leaves, asafoetida, green chilies, ginger-garlic paste, ghee).
Format the response in markdown with:
- Title
- Short Description (one or two sentences)
- Ingredients with quantities
- Numbered Instructions
- Optional Variations
- Serving Suggestions
Keep extra ingredients minimal and authentic to Indian cooking, and keep the recipe concise and practical.
`;
// ...existing code...
app.post("/api/recipe", async (req, res) => {
  try {
    const { ingredients = [] } = req.body;
    console.log("POST /api/recipe ->", ingredients);

    const ingredientsString = Array.isArray(ingredients)
      ? ingredients.join(", ")
      : String(ingredients || "");

    const response = await hf.chatCompletion({
      model: "mistralai/Mistral-7B-Instruct-v0.3",
      messages: [
        { role: "system", content: SYSTEM_PROMPT },
        {
          role: "user",
          content: `I have ${ingredientsString}. Please give me an Indian recipe you'd recommend!`,
        },
      ],
      max_tokens: 512,
      // temperature: 0.7,
      // top_p: 0.9,
    });

    // ...existing code...
    console.log("HF response:", JSON.stringify(response, null, 2)); // <-- Better logging
// ...existing code...

    // ...existing code...
const text = response?.choices?.[0]?.message?.content || "";
return res.json({ text });
// ...existing code...
  } catch (err) {
    // Print the actual HTTP error body if present
    if (err?.response) {
      const body = await err.response.text().catch(() => "");
      console.error("HF error:", err.response.status, body);
    } else {
      console.error("HF error:", err);
    }
    return res.status(500).json({ error: "Failed to fetch recipe" });
  }
});
// ...existing code...
app.post("/api/recipe", async (req, res) => {
  try {
    const { ingredients = [] } = req.body;
    console.log("POST /api/recipe ->", ingredients);

    const ingredientsString = Array.isArray(ingredients)
      ? ingredients.join(", ")
      : String(ingredients || "");

    const response = await hf.chatCompletion({
      model: "mistralai/Mistral-7B-Instruct-v0.3",
      messages: [
        { role: "system", content: SYSTEM_PROMPT },
        {
          role: "user",
          content: `I have ${ingredientsString}. Please give me an Indian recipe you'd recommend!`,
        },
      ],
      max_tokens: 1024,
      // temperature: 0.7,
      // top_p: 0.9,
    });

    const text = response?.choices?.message?.content || "";
    return res.json({ text });
  } catch (err) {
    // Print the actual HTTP error body if present
    if (err?.response) {
      const body = await err.response.text().catch(() => "");
      console.error("HF error:", err.response.status, body);
    } else {
      console.error("HF error:", err);
    }
    return res.status(500).json({ error: "Failed to fetch recipe" });
  }
});

const PORT = process.env.PORT || 3001;
app.listen(PORT, () => {
  console.log(`API server running on http://localhost:${PORT}`);
});
