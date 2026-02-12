import { useState, useEffect } from 'react'
import RecipeCard from './RecipeCard';

export default function RecentRecipes() {

    const [savedRecipes, setSavedRecipes] = useState([]);

    useEffect(() => {
        async function getSavedRecipes() {
            const res = await fetch(`${import.meta.env.VITE_API_URL}/api/recipes`);
            const data = await res.json();
            setSavedRecipes(data)
        }

        getSavedRecipes()

    }, []);


    if (savedRecipes.length === 0) {
        return <p>Loading...</p>
    }

    return (
        <div className='container recent-recipes-container'>
            <h2>Recently Generated Recipes :</h2>

            <div className="recent-recipe-cards">
                {
                    savedRecipes.map(recipe => {
                        return <RecipeCard key={recipe._id} {...recipe} />
                    })
                }
            </div>

        </div>
    )
}
