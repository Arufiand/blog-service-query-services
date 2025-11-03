const express = require('express');
const bodyParser = require('body-parser');
const cors = require('cors');

const app = express();
const PORT = 4003;

app.use(cors());
app.use(bodyParser.json());

app.get('/posts', (req, res) => {});

app.post('/events', (req, res) => {});

app.listen(PORT, () => {
    console.log(`Query Service listening on port ${PORT}`);
});