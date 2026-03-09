const express = require('express');
const cors = require('cors');
const mongoose = require('mongoose');
require('dotenv').config();

const app = express();

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// MongoDB Connection (Optional)
mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/agriculture-db')
  .then(() => console.log('✅ MongoDB Connected'))
  .catch(err => {
    console.log('⚠️  MongoDB not connected - running in demo mode');
    console.log('   Install MongoDB or use MongoDB Atlas for full functionality');
  });

// Routes
app.use('/api/crops', require('./routes/crops'));
app.use('/api/recommendations', require('./routes/recommendations'));
app.use('/api/scan', require('./routes/scan'));
app.use('/api/voice', require('./routes/voice'));

app.get('/', (req, res) => {
  res.json({ message: '🌾 Smart Agriculture Assistant API' });
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
});
