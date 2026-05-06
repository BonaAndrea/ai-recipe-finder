import { useState, useEffect } from 'react';
import IngredientInput from './components/IngredientInput';
import RecipeCard from './components/RecipeCard';

export default function App() {
  const [ingredients, setIngredients] = useState([]);
  const [recipes, setRecipes] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [favorites, setFavorites] = useState(() => {
    const saved = localStorage.getItem('favorites');
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    localStorage.setItem('favorites', JSON.stringify(favorites));
  }, [favorites]);

  const handleSave = (recipe) => {
    setFavorites(prev =>
        prev.find(r => r.title === recipe.title)
            ? prev.filter(r => r.title !== recipe.title)
            : [...prev, recipe]
    );
  };

  const handleSubmit = async () => {
    if (ingredients.length === 0) return;
    setLoading(true);
    setError(null);
    setRecipes([]);

    try {
      const res = await fetch('http://localhost:3001/api/recipes', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ingredients })
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error);
      setRecipes(data);
    } catch (err) {
      setError('Something went wrong. Check the server is running.');
    } finally {
      setLoading(false);
    }
  };

  return (
      <div style={{ maxWidth: '680px', margin: '0 auto', padding: '2rem 1rem', fontFamily: 'sans-serif' }}>
        <h1 style={{ fontSize: '26px', fontWeight: '600', marginBottom: '0.25rem' }}>
          AI Recipe Finder
        </h1>
        <p style={{ color: '#64748b', marginBottom: '1.5rem' }}>
          Add ingredients you have at home and get AI-generated recipes.
        </p>

        <IngredientInput ingredients={ingredients} setIngredients={setIngredients} />

        <button
            onClick={handleSubmit}
            disabled={loading || ingredients.length === 0}
            style={{
              width: '100%', padding: '12px', borderRadius: '8px', border: 'none',
              background: ingredients.length === 0 ? '#cbd5e1' : '#2563eb',
              color: 'white', fontSize: '16px', cursor: ingredients.length === 0 ? 'default' : 'pointer',
              marginBottom: '2rem'
            }}>
          {loading ? 'Generating recipes...' : 'Find Recipes'}
        </button>

        {error && <p style={{ color: '#dc2626', marginBottom: '1rem' }}>{error}</p>}

        {recipes.length > 0 && (
            <section>
              <h2 style={{ fontSize: '18px', marginBottom: '1rem' }}>Results</h2>
              {recipes.map((r, i) => (
                  <RecipeCard key={i} recipe={r} onSave={handleSave}
                              isSaved={favorites.some(f => f.title === r.title)} />
              ))}
            </section>
        )}

        {favorites.length > 0 && (
            <section style={{ marginTop: '2rem', borderTop: '1px solid #e2e8f0', paddingTop: '1.5rem' }}>
              <h2 style={{ fontSize: '18px', marginBottom: '1rem' }}>Favorites ❤️</h2>
              {favorites.map((r, i) => (
                  <RecipeCard key={i} recipe={r} onSave={handleSave} isSaved={true} />
              ))}
            </section>
        )}
      </div>
  );
}