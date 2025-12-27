const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const dotenv = require('dotenv');
const path = require('path');

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

// Database Connection
mongoose.connect(process.env.MONGO_URI)
    .then(() => console.log('MongoDB Connected'))
    .catch(err => console.error('MongoDB Connection Error:', err));

// Routes Placeholder
app.get('/', (req, res) => {
    res.send('Bus Pass API is running');
});

// Import Routes (will be created later)
const authRoutes = require('./routes/auth');
const planRoutes = require('./routes/plans');
app.use('/api/auth', authRoutes);
app.use('/api/plans', planRoutes);

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
