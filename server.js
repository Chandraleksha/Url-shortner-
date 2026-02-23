const express = require('express');
const path = require('path');
const app = express();

app.use(express.json());

app.use(express.static(path.join(__dirname, 'publicc')));

app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'publicc', 'index.html'));
});

app.listen(5000, () => {
    console.log("Server running on http://localhost:5000");
});