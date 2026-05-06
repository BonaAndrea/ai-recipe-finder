import { useState } from 'react';

export default function IngredientInput({ ingredients, setIngredients }) {
    const [input, setInput] = useState('');

    const add = () => {
        const trimmed = input.trim();
        if (trimmed && !ingredients.includes(trimmed)) {
            setIngredients([...ingredients, trimmed]);
        }
        setInput('');
    };

    const remove = (item) => {
        setIngredients(ingredients.filter(i => i !== item));
    };

    return (
        <div style={{ marginBottom: '1.5rem' }}>
            <div style={{ display: 'flex', gap: '8px', marginBottom: '12px' }}>
                <input
                    type="text"
                    value={input}
                    onChange={e => setInput(e.target.value)}
                    onKeyDown={e => e.key === 'Enter' && add()}
                    placeholder="Add an ingredient..."
                    style={{
                        flex: 1, padding: '10px 14px', borderRadius: '8px',
                        border: '1px solid #ddd', fontSize: '15px'
                    }}
                />
                <button onClick={add} style={{
                    padding: '10px 18px', borderRadius: '8px', border: 'none',
                    background: '#2563eb', color: 'white', fontSize: '15px', cursor: 'pointer'
                }}>
                    Add
                </button>
            </div>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                {ingredients.map(item => (
                    <span key={item} onClick={() => remove(item)} style={{
                        background: '#e0f2fe', color: '#0369a1', padding: '4px 12px',
                        borderRadius: '999px', fontSize: '14px', cursor: 'pointer'
                    }}>
            {item} ✕
          </span>
                ))}
            </div>
        </div>
    );
}