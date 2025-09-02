// A simple Express.js server to list some favorite things.

const express = require('express');
const path = require('path'); // Required for serving static files

// Constants
const PORT = 3000;
const HOST = '0.0.0.0';

// App
const app = express();

// Sample data for favorite things
const myFavoriteThings = {
  foods: ['Pizza',  'Tacos', 'Chocolate Cake'],
  hobbies: ['Reading',  'Playing Piano'],

};

// Serve the HTML webpage as the main route
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'index.html'));
});

// API route to get favorite things data
app.get('/api/favorites', (req, res) => {
  res.json({
    message: "Welcome to my Favorite Things API!",
    favorites: myFavoriteThings
  });
});

// Health check route
app.get('/health', (req, res) => {
  res.status(200).send('OK');
});

app.listen(PORT, HOST, () => {
  console.log(`Server running on http://${HOST}:${PORT}`);
});

