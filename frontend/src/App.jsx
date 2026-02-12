import { BrowserRouter, Routes, Route } from "react-router-dom";
import MainLayout from './layouts/MainLayout';
import RecipeGenerator from './components/RecipeGenerator'
import RecentRecipes from './components/RecentRecipes'
import RecipeInfo from './components/RecipeInfo'
import Recipes from './components/Recipes'

function RecipeApp() {
  return (
    <>
      <RecipeGenerator />
      <RecentRecipes />
    </>
  )
}

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<MainLayout />}>
          <Route index element={<RecipeApp />} />
          <Route path="recipes" element={<Recipes />} />
          <Route path="recipes/:id" element={<RecipeInfo />} />
        </Route>

      </Routes>
    </BrowserRouter >
  )
}
