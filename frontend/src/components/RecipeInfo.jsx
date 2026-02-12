import { Link, useParams } from "react-router-dom";
import { useState, useEffect } from 'react'

export default function RecipeInfo() {
  const { id } = useParams();
  console.log(id)

  const [recipe, setRecipe] = useState(null);

  useEffect(() => {
    async function getRecipeById() {
      const res = await fetch(`${import.meta.env.VITE_API_URL}/api/recipes/${id}`)
      const data = await res.json();
      console.log(data)
      setRecipe(data)
    }

    getRecipeById()

  }, []);

  console.log(recipe)
  if(recipe === null){
    return <p>Loading...</p>
  }
  return (
    <div className="container recipe-info-container">
      <Link to="../recipes"> &larr; Back to all recipes</Link>
      <h3>{recipe.name}</h3>
      <div className="pill-container">
        <span className='prep-time'>Prep time: {recipe.prepTime} min</span>
        <span className='ingredient-count'>No. of ingredients : {recipe.ingredients.length}</span>
      </div>

      <div className="img-container">
        <img src={recipe.imageUrl} alt="" />
      </div>

      <h4>Ingredients:</h4>
      <ul>
        {
          recipe.ingredients.map((ingredient, index) => {
            return <li key={index}>{ingredient}</li>
          })
        }
      </ul>

      <h4>Instructions:</h4>
      <ol>
        {
          recipe.instructions.map((instruction, index) => {
            return <li key={index}>{instruction}</li>
          })
        }
      </ol>

    </div>

  )
}
