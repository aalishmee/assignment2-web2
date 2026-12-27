const express = require('express');
const requestId = require('./middleware/requestId');
const logger = require('./middleware/logger');
const notFound = require('./middleware/notFound');
const errorHandler = require('./middleware/errorHandler');
const songsRoutes = require('./routes/songs.routes');
const { getInfo } = require('./controllers/songs.controller');

const app = express();

app.use(requestId);
app.use(logger);
app.use(express.json());

app.get('/', getInfo);
app.use('/api/songs', songsRoutes);

app.use(notFound);
app.use(errorHandler);

module.exports = app;