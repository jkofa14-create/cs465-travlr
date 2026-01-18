// app.js (root)

const express = require('express');
const path = require('path');
const hbs = require('hbs');

const app = express();
const PORT = 3000;

// Serve static files (CSS, images, old HTML) from /public
app.use(express.static(path.join(__dirname, 'public')));

// Tell Express where the views are and what engine to use
app.set('views', path.join(__dirname, 'app_server', 'views'));
app.set('view engine', 'hbs');

// Import the travel routes
const travelRouter = require('./app_server/routes/travel');

// Use the travel routes for any request starting with /travel
app.use('/travel', travelRouter);

// Optional: send / to /travel
app.get('/', (req, res) => {
  res.redirect('/travel');
});

// Start the server
app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
