require('dotenv').config();

const express = require('express');

const logger = require ('./middlewares/logger');
const errorHandler = require('./middlewares/errorHandler');

const courseRoutes = require('./routes/courseRoutes');

const app = express();

app.use(express.json());
app.use(logger);

app.use('/courses', courseRoutes);

app.use((req, res) => {
    res.status(404).json({
        success: false,
        message: 'Route not found',
    });
});

app.use(errorHandler);

const PORT = process.env.PORT;

app.listen(PORT, () => {
    console.log (`Server running on http://localhost:${PORT}`);
});