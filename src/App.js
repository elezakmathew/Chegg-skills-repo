import React, { useState } from "react";
import "./App.css";
import RecipeCreate from "./RecipeCreate";
import RecipeList from "./RecipeList";
import RecipeData from "./RecipeData"

function App() {
  const [recipes, setRecipes] = useState(RecipeData);

  // TODO: Add the ability for the <RecipeList /> component to list and delete an existing recipe.
  // TODO: Add the ability for the <RecipeCreate /> component to create new recipes.
const updateRecipeList = (newRecipe) => {
  // Ensure newRecipe has all required fields before adding
  if (
    newRecipe &&
    newRecipe.name &&
    newRecipe.cuisine &&
    newRecipe.photo &&
    newRecipe.ingredients &&
    newRecipe.preparation
  ) {
    setRecipes((currentRecipe) => [...currentRecipe, newRecipe]);
  }
};
  const deleteRecipe = (index) => {
    setRecipes((currentRecipe) => {
      return currentRecipe.filter((_, i) => i !== index);
    });
  };
  return (
    <div className="App">
      <header><h1>Delicious Food Recipes</h1></header>
      <RecipeList recipes = {recipes} deleteHandler={deleteRecipe} />
      <RecipeCreate  updateRecipeList = {updateRecipeList}/>
    </div>
  );
}

export default App;
