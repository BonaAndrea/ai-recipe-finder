import { useState } from 'react';

export default function RecipeCard({ recipe, onSave, isSaved }) {
    const [expanded, setExpanded] = useState(false);

    return (
        <div style={{
            border: '1px solid #e2e8f0', borderRadius: '12px',
            padding: '1.25rem', marginBottom: '1rem',
            background: 'white', cursor: 'pointer'
        }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}
                 onClick={() => setExpanded(!expanded)}>
                <div>
                    <h3 style={{ margin: '0 0 4px', fontSize: '17px' }}>{recipe.title}</h3>
                    <span style={{ fontSize: '13px', color: '#64748b' }}>⏱ {recipe.time}</span>
                    <p style={{ margin: '8px 0 0', fontSize: '14px', color: '#475569' }}>{recipe.description}</p>
                </div>
                <button onClick={e => { e.stopPropagation(); onSave(recipe); }} style={{
                    background: 'none', border: 'none', fontSize: '22px',
                    cursor: 'pointer', marginLeft: '12px'
                }}>
                    {isSaved ? '❤️' : '🤍'}
                </button>
            </div>

            {expanded && (
                <div style={{ marginTop: '1rem', borderTop: '1px solid #f1f5f9', paddingTop: '1rem' }}>
                    <h4 style={{ margin: '0 0 8px', fontSize: '14px', color: '#64748b' }}>Ingredients</h4>
                    <ul style={{ margin: '0 0 1rem', paddingLeft: '1.2rem' }}>
                        {recipe.ingredients.map((ing, i) => (
                            <li key={i} style={{ fontSize: '14px', marginBottom: '4px' }}>{ing}</li>
                        ))}
                    </ul>
                    <h4 style={{ margin: '0 0 8px', fontSize: '14px', color: '#64748b' }}>Steps</h4>
                    <ol style={{ margin: 0, paddingLeft: '1.2rem' }}>
                        {recipe.steps.map((step, i) => (
                            <li key={i} style={{ fontSize: '14px', marginBottom: '6px' }}>{step}</li>
                        ))}
                    </ol>
                </div>
            )}
        </div>
    );
}