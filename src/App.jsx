import { Routes, Route } from 'react-router-dom';
import Home from '../src/pages/Home';
import RecipeDetails from '../src/pages/recipeDetail';
import './App.css';

function App() {
  return (
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/recipe/:id" element={<RecipeDetails />} />
      </Routes>
  );
}

export default App;
