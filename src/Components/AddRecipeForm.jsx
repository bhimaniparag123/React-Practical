import React, { useState } from "react";
import axios from "axios";
import "./AddRecipeForm.css";

export default function AddRecipeForm({ onAdd }) {
  const [title, setTitle] = useState("");
  const [ingredients, setIngredients] = useState("");
  const [instructions, setInstructions] = useState("");
  const [image, setImage] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!title || !ingredients || !instructions) {
      alert("Please fill in all fields!");
      return;
    }

    const newRecipe = { title, ingredients, instructions, image };

    try {
      const res = await axios.post("http://localhost:5000/recipes", newRecipe);
      onAdd(res.data);
      setTitle("");
      setIngredients("");
      setInstructions("");
      setImage("");
    } catch (err) {
      console.error("Error adding recipe:", err);
    }
  };

  return (
    <div className="add-recipe-container">
      <h2>Add New Recipe</h2>
      <form className="recipe-form" onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Recipe Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />

        <textarea
          placeholder="Ingredients (comma separated)"
          value={ingredients}
          onChange={(e) => setIngredients(e.target.value)}
        />

        <textarea
          placeholder="Instructions"
          value={instructions}
          onChange={(e) => setInstructions(e.target.value)}
        />

        <input
          type="text"
          placeholder="Image URL (optional)"
          value={image}
          onChange={(e) => setImage(e.target.value)}
        />

        <button type="submit">Add Recipe</button>
      </form>
    </div>
  );
}
