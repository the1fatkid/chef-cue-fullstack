import { useState, useEffect } from 'react'
import {Link} from 'react-router-dom'
import RecipeCard from './RecipeCard';

export default function Recipes() {

    const [savedRecipes, setSavedRecipes] = useState([]);

    useEffect(() => {
        async function getSavedRecipes() {
            const res = await fetch(`${import.meta.env.VITE_API_URL}/api/allrecipes`)
            const data = await res.json();
            setSavedRecipes(data)
        }

        getSavedRecipes()

    }, []);

    console.log(savedRecipes)

    return (
        <div className='container recipes-container'>

            <Link to="/"> &larr; Back to home page</Link>

            <h2>Saved Recipes :</h2>

            <div className="recipe-cards">
                {
                    savedRecipes.map(recipe => {
                        return <RecipeCard key={recipe._id} {...recipe} />
                    })
                }
            </div>

        </div>
    )
}
