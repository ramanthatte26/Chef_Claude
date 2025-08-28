// src/ai.js
export async function getRecipeFromMistral(ingredientsArr) {
  const res = await fetch("/api/recipe", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ ingredients: ingredientsArr }),
  });

  if (!res.ok) {
    const text = await res.text().catch(() => "");
    console.error("API error:", res.status, text);
    throw new Error(`Failed to get recipe (${res.status})`);
  }

  const data = await res.json();
  return data.text;
}
