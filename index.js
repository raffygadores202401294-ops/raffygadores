const express = require('express');
const cors = require('cors');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname, 'raffygadores'))); // Optional for static assets

// Sample data for characters
let gameCharacters = [
  { id: 1, name: 'Pudge', role: 'Tank', difficulty: 'Medium', rating: 4.5 },
  { id: 2, name: 'Skywrath', role: 'Mage', difficulty: 'Easy', rating: 4.2 },
  {
    id: 3,
    name: 'Dragon Knight',
    role: 'Fighter',
    difficulty: 'Medium',
    rating: 4.0,
  },
  { id: 4, name: 'Sniper', role: 'Marksman', difficulty: 'Easy', rating: 4.1 },
];

// API Routes

// Fetch all characters
app.get('/api/characters', (req, res) => {
  res.json(gameCharacters);
});

// Fetch character by ID
app.get('/api/characters/:id', (req, res) => {
  const character = gameCharacters.find((c) => c.id == req.params.id);
  if (!character) {
    return res.status(404).json({ message: 'Character not found' });
  }
  res.json(character);
});

// Add a new character
app.post('/api/characters', (req, res) => {
  const { name, role, difficulty, rating } = req.body;

  // Validate that all fields are present
  if (!name || !role || !difficulty || !rating) {
    return res
      .status(400)
      .json({ message: 'Please provide name, role, difficulty, and rating' });
  }

  // Ensure rating is a number and is between 1 and 5
  if (typeof rating !== 'number' || rating < 1 || rating > 5) {
    return res
      .status(400)
      .json({ message: 'Rating must be a number between 1 and 5' });
  }

  const newCharacter = {
    id: gameCharacters.length
      ? Math.max(...gameCharacters.map((c) => c.id)) + 1
      : 1,
    name: name.trim(),
    role: role.trim(),
    difficulty: difficulty.trim(),
    rating: Number(rating),
  };

  gameCharacters.push(newCharacter);
  res.status(201).json(newCharacter);
});

// Update a character by ID
app.put('/api/characters/:id', (req, res) => {
  const index = gameCharacters.findIndex((c) => c.id == req.params.id);

  if (index === -1) {
    return res.status(404).json({ message: 'Character not found' });
  }

  const { name, role, difficulty, rating } = req.body;

  // Validate the input fields
  if (!name || !role || !difficulty || !rating) {
    return res
      .status(400)
      .json({ message: 'Please provide name, role, difficulty, and rating' });
  }

  // Ensure rating is a number and is between 1 and 5
  if (typeof rating !== 'number' || rating < 1 || rating > 5) {
    return res
      .status(400)
      .json({ message: 'Rating must be a number between 1 and 5' });
  }

  // Update character
  gameCharacters[index] = {
    id: gameCharacters[index].id,
    name: name.trim(),
    role: role.trim(),
    difficulty: difficulty.trim(),
    rating: Number(rating),
  };

  res.json(gameCharacters[index]);
});

// Delete a character by ID
app.delete('/api/characters/:id', (req, res) => {
  const index = gameCharacters.findIndex((c) => c.id == req.params.id);

  if (index === -1) {
    return res.status(404).json({ message: 'Character not found' });
  }

  gameCharacters.splice(index, 1);
  res.json({ message: 'Character successfully deleted' });
});

// Start the server
app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
