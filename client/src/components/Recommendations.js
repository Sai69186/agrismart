import React, { useState } from 'react';
import axios from 'axios';
import './Recommendations.css';

function Recommendations({ setCurrentPage }) {
  const [formData, setFormData] = useState({
    cropType: '',
    soilType: '',
    season: '',
    growthStage: ''
  });
  const [recommendation, setRecommendation] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const response = await axios.post('http://localhost:5000/api/recommendations', formData);
      setRecommendation(response.data.recommendation);
    } catch (error) {
      alert('Error getting recommendations: ' + error.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container">
      <button className="back-button" onClick={() => setCurrentPage('home')}>
        ← Back
      </button>

      <div className="header">
        <h1>🧠 Get Smart Recommendations</h1>
        <p>Personalized fertilizer and pesticide advice</p>
      </div>

      <div className="recommendations-container">
        <form className="recommendation-form" onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Crop Type:</label>
            <select name="cropType" value={formData.cropType} onChange={handleChange} required>
              <option value="">Select Crop</option>
              <optgroup label="Cereals">
                <option value="Rice">Rice</option>
                <option value="Wheat">Wheat</option>
                <option value="Maize (Corn)">Maize (Corn)</option>
              </optgroup>
              <optgroup label="Vegetables">
                <option value="Tomato">Tomato</option>
                <option value="Potato">Potato</option>
                <option value="Onion">Onion</option>
                <option value="Chili (Pepper)">Chili (Pepper)</option>
                <option value="Brinjal (Eggplant)">Brinjal (Eggplant)</option>
                <option value="Cabbage">Cabbage</option>
                <option value="Cauliflower">Cauliflower</option>
              </optgroup>
              <optgroup label="Cash Crops">
                <option value="Cotton">Cotton</option>
                <option value="Sugarcane">Sugarcane</option>
              </optgroup>
              <optgroup label="Oilseeds">
                <option value="Groundnut (Peanut)">Groundnut (Peanut)</option>
                <option value="Soybean">Soybean</option>
                <option value="Sunflower">Sunflower</option>
              </optgroup>
              <optgroup label="Fruits">
                <option value="Banana">Banana</option>
                <option value="Mango">Mango</option>
                <option value="Grapes">Grapes</option>
                <option value="Papaya">Papaya</option>
              </optgroup>
              <optgroup label="Spices">
                <option value="Turmeric">Turmeric</option>
              </optgroup>
            </select>
          </div>

          <div className="form-group">
            <label>Soil Type:</label>
            <select name="soilType" value={formData.soilType} onChange={handleChange} required>
              <option value="">Select Soil</option>
              <option value="Red">Red Soil (ఎర్ర నేల / लाल मिट्टी) - Common in South India</option>
              <option value="Black">Black Soil (నల్ల నేల / काली मिट्टी) - Cotton growing regions</option>
              <option value="Alluvial">Alluvial Soil (వరద నేల / जलोढ़ मिट्टी) - River areas, good for most crops</option>
              <option value="Sandy">Sandy Soil (ఇసుక నేల / रेतीली मिट्टी) - Coastal areas, drains quickly</option>
              <option value="Clay">Clay Soil (బంకమట్టి / चिकनी मिट्टी) - Heavy soil, holds water</option>
              <option value="Loamy">Loamy Soil (సారవంతమైన నేల / दोमट मिट्टी) - Best for farming</option>
            </select>
          </div>

          <div className="form-group">
            <label>Season:</label>
            <select name="season" value={formData.season} onChange={handleChange} required>
              <option value="">Select Season</option>
              <option value="Kharif">Kharif (Monsoon)</option>
              <option value="Rabi">Rabi (Winter)</option>
              <option value="Zaid">Zaid (Summer)</option>
            </select>
          </div>

          <div className="form-group">
            <label>Growth Stage:</label>
            <select name="growthStage" value={formData.growthStage} onChange={handleChange} required>
              <option value="">Select Stage</option>
              <option value="Sowing">Sowing</option>
              <option value="Vegetative">Vegetative</option>
              <option value="Flowering">Flowering</option>
              <option value="Maturity">Maturity</option>
            </select>
          </div>

          <button type="submit" className="submit-button" disabled={loading}>
            {loading ? 'Getting Recommendations...' : 'Get Recommendations'}
          </button>
        </form>

        {recommendation && (
          <div className="recommendation-result">
            <h2>✅ Your Personalized Recommendations</h2>
            <p className="crop-info">For: {recommendation.cropName} at {formData.growthStage} Stage</p>
            
            <div className="recommendation-card">
              <div className="rec-item">
                <span className="rec-icon">🌱</span>
                <div>
                  <h3>Which Fertilizer to Use</h3>
                  <p><strong>{recommendation.fertilizer}</strong></p>
                </div>
              </div>
              
              <div className="rec-item">
                <span className="rec-icon">📏</span>
                <div>
                  <h3>How Much to Apply</h3>
                  <p>{recommendation.dosage}</p>
                </div>
              </div>
              
              <div className="rec-item">
                <span className="rec-icon">⏰</span>
                <div>
                  <h3>When to Apply</h3>
                  <p>{recommendation.timing}</p>
                </div>
              </div>
              
              <div className="rec-item">
                <span className="rec-icon">💊</span>
                <div>
                  <h3>Pesticide for Protection</h3>
                  <p>{recommendation.pesticide}</p>
                </div>
              </div>
              
              {recommendation.whatToDo && (
                <div className="rec-item what-to-do-item">
                  <span className="rec-icon">👨‍🌾</span>
                  <div>
                    <h3>What to Do (Step by Step)</h3>
                    <p>{recommendation.whatToDo}</p>
                  </div>
                </div>
              )}
              
              {recommendation.advice && (
                <div className="rec-item advice-item">
                  <span className="rec-icon">💡</span>
                  <div>
                    <h3>Important Tips for This Stage</h3>
                    <p>{recommendation.advice}</p>
                  </div>
                </div>
              )}
              
              {recommendation.soilAdvice && (
                <div className="rec-item soil-advice-item">
                  <span className="rec-icon">🌾</span>
                  <div>
                    <h3>Your Soil Type Advice</h3>
                    <p>{recommendation.soilAdvice}</p>
                  </div>
                </div>
              )}
              
              {recommendation.seasonTip && (
                <div className="rec-item season-item">
                  <span className="rec-icon">🌦️</span>
                  <div>
                    <h3>Season-Specific Tip</h3>
                    <p>{recommendation.seasonTip}</p>
                  </div>
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default Recommendations;
