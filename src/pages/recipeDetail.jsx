import { useParams } from 'react-router-dom';
import { useEffect, useState } from 'react';

const API_KEY = '6fd4047f1ae7404fbca1e5e23d6a5dd3';

function RecipeDetails() {
  const { id } = useParams();
  const [recipe, setRecipe] = useState(null);

  useEffect(() => {
    const fetchRecipe = async () => {
      const res = await fetch(`https://api.spoonacular.com/recipes/${id}/information?apiKey=${API_KEY}`);
      const data = await res.json();
      setRecipe(data);
    };

    fetchRecipe();
  }, [id]);

  if (!recipe) return <p>Loading...</p>;

  return (
    <div style={{ padding: '2rem' }}>
      <h1>{recipe.title}</h1>
      <img src={recipe.image} alt={recipe.title} style={{ width: '400px' }} />
      <p dangerouslySetInnerHTML={{ __html: recipe.summary }}></p>
    </div>
  );
}

export default RecipeDetails;
