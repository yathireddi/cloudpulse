const express = require('express');
const cors = require('cors');
const endpointRoutes = require('./routes/endpointRoutes');
const monitoringRoutes = require('./routes/monitoringRoutes');
const errorHandler = require('./middleware/errorHandler');

const app = express();

app.use(cors());
app.use(express.json());

app.get('/api/health', (req, res) => res.json({ status: 'ok' }));
app.use('/api/endpoints', endpointRoutes);
app.use('/api', monitoringRoutes); // /api/incidents and /api/stats

app.use((req, res) => res.status(404).json({ error: 'Route not found' }));
app.use(errorHandler); // must be last

module.exports = app;
