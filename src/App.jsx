import React, { useState } from "react";
import Navbar from "./Components/Navbar";
import RecipeList from "./Components/RecipeList";
import AddRecipeForm from "./Components/AddRecipeForm";
import RecipeCard  from "./Components/RecipeCard";  
import "./App.css";

export default function App() {
  const [newRecipe, setNewRecipe] = useState(null);

  return (
    <div>
      <Navbar />
      <AddRecipeForm onAdd={setNewRecipe} />
      <RecipeCard recipe={newRecipe} />
      <RecipeList key={newRecipe?.id || "list"} />
    </div>
  );
}
