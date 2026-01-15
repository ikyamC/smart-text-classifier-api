const express = require('express');
const cors = require('cors');

const classifyRoutes = require('./routes/classify.routes');

const app = express();

app.use(cors());
app.use(express.json());

app.use('/api/classify', classifyRoutes);

module.exports = app;
