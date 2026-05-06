require('dotenv').config();
const express = require('express');
const cors = require('cors');

const app = express();
app.use(cors({ origin: 'http://localhost:5173' }));
app.use(express.json());

app.post('/api/recipes', async (req, res) => {
    const { ingredients } = req.body;

    if (!ingredients || ingredients.length === 0) {
        return res.status(400).json({ error: 'No ingredients provided' });
    }

    try {
        const response = await fetch('https://models.inference.ai.azure.com/chat/completions', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${process.env.GITHUB_TOKEN}`
            },
            body: JSON.stringify({
                model: 'gpt-4o-mini',
                messages: [
                    {
                        role: 'system',
                        content: 'You are a helpful chef. Always respond with valid JSON only, no markdown, no extra text.'
                    },
                    {
                        role: 'user',
                        content: `Give me 3 recipes using these ingredients: ${ingredients.join(', ')}.
Return a JSON array of 3 objects, each with:
- title (string)
- description (string)
- ingredients (array of strings)
- steps (array of strings)
- time (string, e.g. "30 minutes")`
                    }
                ]
            })
        });

        const data = await response.json();
        const text = data.choices[0].message.content;
        const recipes = JSON.parse(text);
        res.json(recipes);

    } catch (err) {
        console.error(err);
        res.status(500).json({ error: 'Failed to generate recipes' });
    }
});

app.listen(3001, () => console.log('Server running on port 3001'));