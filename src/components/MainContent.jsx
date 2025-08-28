// src/components/MainContent.jsx
import React from "react";
import IngredientsList from "./IngredientList";
import ClaudeRecipe from "./ClaudeRecipe";
import { getRecipeFromMistral } from "../ai";

export default function Main() {
  const [ingredients, setIngredients] = React.useState([]);
  const [recipe, setRecipe] = React.useState("");
  const [loading, setLoading] = React.useState(false);
  const [error, setError] = React.useState("");
  const recipeSection = React.useRef(null);

  React.useEffect(() => {
    if (recipe !== "" && recipeSection.current) {
      recipeSection.current.scrollIntoView({ behavior: "smooth" });
    }
  }, [recipe]);

  async function getRecipe() {
    setError("");
    setLoading(true);
    try {
      const recipeMarkdown = await getRecipeFromMistral(ingredients);
      setRecipe(recipeMarkdown);
    } catch (e) {
      console.error(e);
      setRecipe("");
      setError("Could not fetch recipe.");
    } finally {
      setLoading(false);
    }
  }

  function addIngredient(e) {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const raw = formData.get("ingredient");
    const newIngredient = (raw || "").toString().trim();
    if (!newIngredient) return;
    setIngredients((prev) => [...prev, newIngredient]);
    e.currentTarget.reset();
  }

  function clearAll() {
    setIngredients([]);
    setRecipe("");
    setError("");
  }

  return (
    <main className="main">
      <section>
        <form
          onSubmit={addIngredient}
          aria-label="Add ingredient form"
          className="add-ingredient-form"
        >
          <input
            name="ingredient"
            type="text"
            placeholder="e.g., onion"
            aria-label="Ingredient"
            disabled={loading}
          />
          <button type="submit" disabled={loading}>
            Add ingredient
          </button>
          <button type="button" onClick={clearAll} disabled={loading}>
            Clear
          </button>
        </form>

        <IngredientsList ingredients={ingredients} />

        <div className="get-recipe-container" style={{ marginTop: 12 }}>
          <div>
            <h3>Get a recipe</h3>
            <p>Generate an Indian recipe using the ingredients above.</p>
          </div>
          <button
            type="button"
            onClick={getRecipe}
            disabled={loading || ingredients.length === 0}
          >
            {loading ? "Getting recipe..." : "Generate recipe"}
          </button>
        </div>

        {/* Accessible loading + status region */}
        <div
          aria-live="polite"
          aria-atomic="true"
          aria-busy={loading ? "true" : "false"}
          style={{ minHeight: 24, marginTop: 8 }}
        >
          {loading && (
            <span role="status">
              Getting recipe… Please wait
              <span className="spinner" aria-hidden="true" />
            </span>
          )}
        </div>

        {error && (
          <p role="alert" style={{ color: "crimson" }}>
            {error}
          </p>
        )}
      </section>

      {/* Recipe output */}
      <section ref={recipeSection} style={{ marginTop: 24 }}>
        {!loading && recipe && <ClaudeRecipe recipe={recipe} />}
      </section>
    </main>
  );
}
