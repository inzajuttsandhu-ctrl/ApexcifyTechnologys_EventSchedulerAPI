const express = require('express');
const app = express();
const port = 3000;

// IMPORTANT: Routes import karo
const eventRoutes = require('./routes/eventRoutes');

// Middleware - JSON data read karne ke liye
app.use(express.json());

// Root route
app.get('/', (req, res) => {
  res.send('Event Scheduler API Running');
});

// IMPORTANT: Routes use karo
app.use('/', eventRoutes);

// Server start
app.listen(port, () => {
  console.log(`Server is running on http://localhost:${port}`);
});;