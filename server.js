
const express = require('express');

const app = express();

// Serve static files from the current directory
app.use(express.static('.'));

// Get host from environment variable or default to localhost
const host = process.env.HOST || 'localhost';
const port = process.env.PORT || 3000;

app.listen(port, '0.0.0.0', () => {
    console.log(`HTTP server running on port ${port}`);
    console.log(`Access on PC: http://localhost:${port}/?dev=true`);
    console.log(`Access on mobile: http://${host}:${port}/?dev=true`);
    console.log(`Using HOST=${host}`);
});
