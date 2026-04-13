import { useState } from "react";
import { Container } from "react-bootstrap";
import FilterBar from "../components/Filterbar";
import RecipeList from "../components/RecipeList";
import recipes from "../data/recipes";

export default function Home() {
  const [activeCategory, setActiveCategory] = useState("All");

  const filteredRecipes =
    activeCategory === "All"
      ? recipes
      : recipes.filter((recipe) => recipe.category === activeCategory);

  return (
    <Container className="my-4">
      <h2 className="text-center mb-4"> Find Your Recipe</h2>
      <FilterBar
        activeCategory={activeCategory}
        onCategoryChange={setActiveCategory}
      />
      <RecipeList recipes={filteredRecipes} />
    </Container>
  );
}
