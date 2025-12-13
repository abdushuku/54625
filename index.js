
require("dotenv").config();
const express = require('express');
const bodyParser = require('body-parser');
const app = express();
const studentRoutes = require('./Router/students');
const cors = require('cors');
const PORT = process.env.PORT;

app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));
app.use('/students', studentRoutes);
app.use(cors({ origin: '*' , methods: ['GET', 'POST', 'PUT', 'DELETE'] }));

app.get('/', (req, res) => {
    res.send('Hello World!');
});

app.listen(PORT, () => {
    console.log(`http://localhost:${PORT}`);
});