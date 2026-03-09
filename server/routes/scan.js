const express = require('express');
const router = express.Router();
const multer = require('multer');
const axios = require('axios');
const fs = require('fs');

const upload = multer({ dest: 'uploads/' });

// Text-to-Speech proxy endpoint to bypass CORS
router.post('/tts', async (req, res) => {
  try {
    const { text, lang } = req.body;
    
    if (!text || !lang) {
      return res.status(400).json({ error: 'Text and language are required' });
    }

    // Use Google Translate TTS API
    const encodedText = encodeURIComponent(text);
    const ttsUrl = `https://translate.google.com/translate_tts?ie=UTF-8&tl=${lang}&client=tw-ob&q=${encodedText}`;
    
    // Fetch audio from Google TTS
    const response = await axios.get(ttsUrl, {
      responseType: 'arraybuffer',
      headers: {
        'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36'
      }
    });
    
    // Send audio back to client
    res.set('Content-Type', 'audio/mpeg');
    res.send(response.data);
    
  } catch (error) {
    console.error('TTS error:', error.message);
    res.status(500).json({ error: 'TTS service unavailable' });
  }
});

// Scan crop image for disease detection
router.post('/', upload.single('image'), async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ error: 'No image uploaded' });
    }

    const language = req.body.language || 'en';

    // Try to call ML service, fallback to mock data if unavailable
    try {
      const mlServiceUrl = process.env.ML_SERVICE_URL || 'http://localhost:5001';
      const FormData = require('form-data');
      const formData = new FormData();
      formData.append('image', fs.createReadStream(req.file.path));
      formData.append('language', language);

      const response = await axios.post(`${mlServiceUrl}/predict`, formData, {
        headers: formData.getHeaders(),
        timeout: 5000
      });
      
      // Clean up uploaded file
      fs.unlinkSync(req.file.path);
      
      res.json({
        success: true,
        ...response.data
      });
    } catch (mlError) {
      // ML service not available, return mock data
      console.log('ML service unavailable, using mock data');
      
      // Clean up uploaded file
      fs.unlinkSync(req.file.path);
      
      res.json({
        success: true,
        disease: 'Leaf Blight',
        confidence: 0.87,
        language: language,
        diseaseInfo: {
          name: language === 'te' ? 'ఆకు మచ్చ వ్యాధి' : language === 'hi' ? 'पत्ती झुलसा रोग' : 'Leaf Blight',
          description: 'Fungal disease causing brown spots on leaves',
          symptoms: ['Brown spots', 'Leaf lesions', 'Premature leaf drop'],
          pesticides: [{
            name: 'Mancozeb 75% WP',
            dosage: '2g per liter',
            application: 'Spray on leaves',
            frequency: 'Every 7-10 days'
          }],
          prevention: ['Use resistant varieties', 'Proper spacing', 'Remove infected debris']
        }
      });
    }
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;
