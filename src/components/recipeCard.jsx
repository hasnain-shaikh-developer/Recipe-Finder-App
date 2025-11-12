import { Link } from 'react-router-dom';

function RecipeCard({ recipe }) {
  return (
    <Link to={`/recipe/${recipe.id}`} style={{ textDecoration: 'none', color: 'inherit' }}>
      <div style={{
        border: '1px solid #ddd',
        padding: '1rem',
        borderRadius: '10px',
        boxShadow: '0 2px 5px rgba(0,0,0,0.1)',
        transition: 'transform 0.2s',
        background: '#fff'
      }}>
        <img
          src={recipe.image}
          alt={recipe.title}
          style={{ width: '100%', borderRadius: '8px' }}
        />
        <h3 style={{ marginTop: '0.5rem', fontSize: '1.1rem' }}>{recipe.title}</h3>
      </div>
    </Link>
  );
}

export default RecipeCard;
