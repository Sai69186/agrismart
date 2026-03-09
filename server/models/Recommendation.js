const mongoose = require('mongoose');

const recommendationSchema = new mongoose.Schema({
  userId: String,
  cropType: String,
  soilType: String,
  season: String,
  detectedDisease: String,
  recommendations: {
    fertilizer: String,
    pesticide: String,
    dosage: String,
    timing: String
  },
  location: {
    latitude: Number,
    longitude: Number
  }
}, { timestamps: true });

module.exports = mongoose.model('Recommendation', recommendationSchema);
