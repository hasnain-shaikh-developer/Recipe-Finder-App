import { useState } from 'react';
import RecipeCard from '../../src/components/recipeCard';

const API_KEY = '6fd4047f1ae7404fbca1e5e23d6a5dd3'; // Spoonacular API key
const BASE_URL = 'https://corsproxy.io/?https://api.spoonacular.com/recipes/complexSearch';

function Home() {
  const [query, setQuery] = useState('');
  const [recipes, setRecipes] = useState([]);
  const [loading, setLoading] = useState(false);

  const handleSearch = async () => {
    if (!query.trim()) return;
    setLoading(true);
    try {
      const res = await fetch(`${BASE_URL}?query=${query}&number=12&apiKey=${API_KEY}`);
      const data = await res.json();
      setRecipes(data.results || []);
    } catch (error) {
      console.error('Failed to fetch recipes:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className='h1'style={{ padding: '2rem' }}>
      <h1>🍲 Recipe Finder</h1>

      <div className='search' style={{ marginBottom: '1rem' }}>
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search for recipes..."
          style={{
            padding: '0.5rem',
            fontSize: '1rem',
            width: '250px',
            marginRight: '0.5rem'
          }}
        />
        <button onClick={handleSearch} style={{ padding: '0.5rem 1rem', fontSize: '1rem' }}>
          Search
        </button>
      </div>

      {loading && <p>Loading...</p>}

      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(250px, 1fr))',
          gap: '1rem'
        }}
      >
        {recipes.map((recipe) => (
          <RecipeCard key={recipe.id} recipe={recipe} />
        ))}
      </div>
    </div>
  );
}

export default Home;
