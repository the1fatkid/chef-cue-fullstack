export async function getRecipeFromGPT(ingredientsArr) {
  try {
    const response = await fetch(`${import.meta.env.VITE_API_URL}/api/generate`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        ingredients: ingredientsArr
      })
    });

    const data = await response.json();
    return data.recipe
  } catch (err) {
    console.error(err.message);
  }
}