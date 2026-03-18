require('dotenv').config();
const express = require('express');
const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());

app.use(express.static('public'));

app.use((req, res, next) => {
    console.log(`${req.method} request made to: ${req.url}`);
    next();
})

app.get('/', (req, res) => {
    const {name, email} = req.body;

    if (!name || !email) {
        return res.status(400).send("Error: Name and email are required.");
    }
    res.send(`Hello, ${name}!`);
});

app.get('/user/:id', (req, res) => {
    const userId = req.params.id;
    res.send(`User ${userId} profile`);
});

app.listen(PORT, () => {
    console.log(`Server is running on http://localhost${PORT}`);
});