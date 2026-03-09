const mongoose = require('mongoose');

const cropSchema = new mongoose.Schema({
  name: { type: String, required: true },
  type: String,
  season: String,
  growthStage: String,
  soilType: String,
  diseases: [{
    name: String,
    symptoms: [String],
    treatment: String
  }],
  fertilizers: [{
    name: String,
    dosage: String,
    timing: String,
    organicAlternative: String
  }],
  pesticides: [{
    name: String,
    dosage: String,
    targetPest: String
  }]
}, { timestamps: true });

module.exports = mongoose.model('Crop', cropSchema);
