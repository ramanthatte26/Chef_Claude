// src/components/IngredientList.jsx
import React from "react";

export default function IngredientsList({ ingredients }) {
  const items = ingredients.map((ing, idx) => (
    <li key={`${ing}-${idx}`}>{ing}</li>
  ));

  return (
    <section>
      <h3>Your ingredients</h3>
      {ingredients.length > 0 ? (
        <ul className="ingredients-list">{items}</ul>
      ) : (
        <p>Generate a recipe from your list of ingredients.</p>
      )}
    </section>
  );
}
