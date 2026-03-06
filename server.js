require('dotenv').config();
const express = require('express');
const connectDB = require('./config/db');
const beneficiaryRoutes = require('./routes/beneficiaryRoutes');
const claimRoutes = require('./routes/claimRoutes');

const app = express();

// Connect to database
connectDB();

// Middleware
app.use(express.json()); // Body parser for JSON data

// Routes
app.use('/api/beneficiaries', beneficiaryRoutes);
app.use('/api/claims', claimRoutes);

// Basic route for testing
app.get('/', (req, res) => {
  res.send('Medicare Cardio API is running...');
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => console.log(`Server running on port ${PORT}`));