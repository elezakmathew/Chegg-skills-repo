import React, { useState } from "react";

function RecipeCreate({updateRecipeList}) {

  // TODO: When the form is submitted, a new recipe should be created, and the form contents cleared.
  // TODO: Add the required input and textarea form elements.
  // TODO: Add the required submit and change handlers.
  const initialState = {
    name: "",
    cuisine: "",
    photo: "",
    ingredients: "",
    preparation: "",
  };
  const [formState,setFormState] = React.useState(initialState);
  const handleFormChange = (target) => {
  
      setFormState((currentState) => ({
        ...currentState, 
        [target.name]:target.value
      }));
   
  };
   
  const handleFormSubmit = (event) => {
    event.preventDefault();
    updateRecipeList(formState);
    setFormState(initialState);
  }
  return (
    <form name="create" onSubmit={handleFormSubmit}>
      <table>
        <tbody>
          <tr>
           <td>
              <input
                type="text"
                placeholder="Name"
                name="name"
                value={formState.name}
                onChange={(event) => {handleFormChange(event.target)}}
              />
            </td>
            <td>
              <input
                type="text"
                name="cuisine"
                placeholder="Cuisine"
                value={formState.cuisine}
                onChange={(event) => {handleFormChange(event.target)}}
              />
            </td>
            <td>
              
              <input
                type="url"
                name="photo"
                placeholder="URL"
                size={10}
                value={formState.photo}
                onChange={(event) => {handleFormChange(event.target)}}
              />
            </td>
            <td>
              <textarea rows="2" 
                type="text"
                placeholder="Ingredients"
                name="ingredients"
                size={12}
                value={formState.ingredients}
                onChange={(event) => {handleFormChange(event.target)}}
              />
            </td>
            <td>
              <textarea rows="2" 
                type="text"
                placeholder="Preparation"
                name="preparation"
                size={10}
                value={formState.preparation}
                onChange={(event) => {handleFormChange(event.target)}}
              />
            </td>
            <td>
              <button type="submit">Create</button>
            </td>
          </tr>
        </tbody>
      </table>
    </form>
  );
}

export default RecipeCreate;
