const express = require('express');
const taskRoutes = require('./routes/taskRoutes');
const app = express();

app.use(express.json());

app.use('/tasks', taskRoutes);

app.use((err, req, res, next) => {
  res.status(err.status || 500).json({ error: err.message || 'Internal Server Error' });
});

module.exports = app;
