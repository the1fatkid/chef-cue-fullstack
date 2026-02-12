
export default function SuggestededRecipe({ recipe }) {

    const saveRecipe = async () => {
        await fetch(`${import.meta.env.VITE_API_URL}/api/recipes`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                "name": recipe.name,
                "ingredients": recipe.ingredients,
                "instructions": recipe.instructions,
                "prepTime": recipe.prepTime,
                "imageUrl" : recipe.imageUrl
            })
        });

        alert("Recipe saved!");
    };

    console.log(typeof recipe)
    console.log(recipe);

    if (!recipe) return null;

    return (
        <section className="suggested-recipe-container">
            <h2>Suggested Recipe:</h2>

            <h3>{recipe.name}</h3>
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

            <div className="save-recipe-container">
                    <div>
                        <h3>Liked the recipe?</h3>
                        <p>Save it for later!</p>
                    </div>
                    <button onClick={saveRecipe}>Save recipe</button>
            </div>
          
        </section>

    )
}