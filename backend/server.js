const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");
const Recipe = require("./models/Recipe");

require("dotenv").config();

const app = express();

// middleware 
app.use(cors({
    origin: process.env.FRONTEND_URL,
    credentials: true
}));

app.use(express.json());

const PORT = process.env.PORT || 5000;
const MONGO_URI = process.env.MONGO_URI;
const OPENAI_API_KEY = process.env.OPENAI_API_KEY;
const UNSPLASH_ACCESS_KEY = process.env.UNSPLASH_ACCESS_KEY;

// starting the server
const startServer = async () => {
    try {
        await mongoose.connect(MONGO_URI);
        console.log("MongoDB connected 🍃");

        app.listen(PORT, () => {
            console.log(`Server running on port ${PORT}`);
        });

    } catch (err) {
        console.error("Failed to connect MongoDB:", err.message);
    }
};

startServer();




const SYSTEM_PROMPT = `
You are an assistant that receives a list of ingredients that a user has and suggests a recipe they could make with some or all of those ingredients.
You don't need to use every ingredient they mention in your recipe.
The recipe can include additional ingredients they didn't mention, but try not to include too many extra ingredients.
Your response should be a valid JSON object with the following structure: {"name" : string, "ingredients" : string[], "instructions": string[], "prepTime": number}

The ingredients array should be descriptive eg. 2 bell peppers, 1 lemon (juice and zest), 3 cloves garlic, minced. It should include all the ingredients that will be used in the recipe.

Do not add numbering to either the ingredients or the instructions list.

The prep time should be in minutes.
`;

app.post("/api/generate", async (req, res) => {

    console.log(req.body); //{ ingredients: [ 'cumin', 'lentil', 'flour', 'red beans' ] }

    try {
        const { ingredients } = req.body;
        const ingredientsString = ingredients.join(", ");

        const response1 = await fetch("https://api.openai.com/v1/chat/completions", {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                "Authorization": `Bearer ${OPENAI_API_KEY}`,
            },
            body: JSON.stringify({
                model: "gpt-4.1-mini",
                response_format: { type: "json_object" },
                
                messages: [
                    { role: "system", content: SYSTEM_PROMPT },
                    { role: "user", content: `I have ${ingredientsString}. Please give me a recipe you'd recommend I make!` },
                ]
              
            }),
        });

        const data = await response1.json();
        console.log(data.choices[0].message.content); // recipe object

        const raw = data.choices[0].message.content;
        let recipeObj = JSON.parse(raw)
      
        // Fetch the image
        const response2 = await fetch(
            `https://api.unsplash.com/search/photos?query=${recipeObj.name}&per_page=1&client_id=${UNSPLASH_ACCESS_KEY}`
        );

        const data2 = await response2.json();

        // const imageUrl = data2.results[0]?.urls?.regular;
        const imageUrl = data2.results?.[0]?.urls?.regular || "https://images.unsplash.com/photo-1546069901-ba9599a7e63c";

        recipeObj = {...recipeObj, "imageUrl" : imageUrl}
        res.json({ recipe: recipeObj })
    }
    catch (err) {
        console.error(err);
        res.status(500).json({ error: "Failed to generate recipe" });
    }

})

// Post a new recipe
app.post("/api/recipes", async (req, res) => {
    try {
        const { name, ingredients, instructions, prepTime, imageUrl} = req.body;
        // console.log(req.body);

        if (!name) {
            return res.status(400).json({ error: "Recipe content required" });
        }

        const savedRecipe = await Recipe.create({
            name,
            ingredients,
            instructions,
            prepTime,
            imageUrl
        });

        res.json(savedRecipe);

    } catch (err) {
        console.error(err);
        res.status(500).json({ error: "Failed to save recipe" });
    }
});


// Fetch 4 most recent recipes from MongoDB
app.get("/api/recipes", async (req, res) => {
    try {
        const recipes = await Recipe
            .find()
            .sort({ createdAt: -1 }) // newest first
            .limit(4);

        res.json(recipes);

    } catch (err) {
        console.error(err);
        res.status(500).json({ error: "Failed to fetch recipes" });
    }
});

// Fetch all the recipes from MongoDB
app.get("/api/allrecipes", async (req, res) => {
    try {
        const recipes = await Recipe
            .find()
            .sort({ createdAt: -1 }) // newest first
            ;

        res.json(recipes);

    } catch (err) {
        console.error(err);
        res.status(500).json({ error: "Failed to fetch recipes" });
    }
});

// Fetch a single recipe by id
app.get("/api/recipes/:id", async (req, res) => {
    try {
        const recipe = await Recipe.findById(req.params.id);

        if (!recipe) {
            return res.status(404).json({ error: "Recipe not found" });
        }

        res.json(recipe);

    } catch (err) {
        res.status(500).json({ error: "Invalid recipe id" });
    }
});

