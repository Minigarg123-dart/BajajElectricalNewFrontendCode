// server.js (Debug Version)
const express = require('express');
const path = require('path');
const fs = require('fs');
const app = express();

const port = process.env.PORT || 3000;

// Log every request to help us find the issue
app.use((req, res, next) => {
  console.log(`Request: ${req.url}`);
  next();
});

// Serve static files from the 'dist' directory
const distPath = path.join(__dirname, 'dist');
if (fs.existsSync(distPath)) {
  app.use(express.static(distPath));
} else {
  console.error("ERROR: 'dist' folder not found!");
}

app.get('*', (req, res) => {
  const indexPath = path.join(__dirname, 'dist', 'index.html');
  if (fs.existsSync(indexPath)) {
    res.sendFile(indexPath);
  } else {
    // If it fails, show a helpful message on the screen
    res.status(500).send(`
      <h1>Node.js is running, but files are missing!</h1>
      <p>I am looking for: <code>${indexPath}</code></p>
      <p>Make sure you uploaded your <b>dist</b> folder to the server.</p>
    `);
  }
});

// Global error handler
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).send('Something broke! Check iisnode logs.');
});

app.listen(port, () => {
  console.log(`Server is running on port ${port}`);
});
