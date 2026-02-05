const express = require('express');
const cors = require('cors');

const usersRoutes = require('./routes/users.routes');
const subscriptionsRoutes = require('./routes/subscriptions.routes');

const app = express();

app.use(cors());
app.use(express.json());

app.use('/api/users', usersRoutes);
app.use('/api/subscriptions', subscriptionsRoutes);

module.exports = app;
