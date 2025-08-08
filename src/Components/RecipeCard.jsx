import React from "react";
import "./RecipeCard.css";

export default function RecipeCard({ recipe }) {
  if (!recipe) {
    return null; // or loading spinner
  }

  return (
    <div className="recipe-card">
      <img src={recipe.image || "/placeholder.jpg"} alt={recipe.title || "Recipe"} />
      <h3>{recipe.title || "No title"}</h3>
    </div>
  );
}
