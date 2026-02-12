import { useState, useEffect } from "react"
import {Link} from "react-router-dom"

export default function RecipeCard({_id: id, name, ingredients, instructions, prepTime, imageUrl}) {

    return (
        <Link to={`/recipes/${id}`}  className="recipe-card">
            <h3>{name}</h3>
            <div className="pill-container">
                <span className='prep-time'>Prep time: {prepTime} min</span>
                <span className='ingredient-count'>No. of ingredients : {ingredients.length}</span>
            </div>
 
            <div className="img-container">
                <img src={imageUrl} alt="" />
            </div>
           
        </Link>
        
    )
}
