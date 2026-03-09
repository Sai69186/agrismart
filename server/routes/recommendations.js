const express = require('express');
const router = express.Router();
const Crop = require('../models/Crop');

// Get recommendation based on crop and conditions
router.post('/', async (req, res) => {
  try {
    const { cropType, soilType, season, growthStage } = req.body;
    
    // Growth stage specific recommendations
    const getGrowthStageRecommendation = (growthStage, cropFertilizers, cropPesticides) => {
      let recommendation = {};
      
      switch(growthStage) {
        case 'Sowing':
          recommendation = {
            fertilizer: 'DAP (డీఏపీ / डीएपी) - Phosphorus for strong roots',
            dosage: '25-30 kg per acre (ఎకరానికి 25-30 కిలోలు / प्रति एकड़ 25-30 किलो)',
            timing: 'Apply at the time of sowing/planting (విత్తే సమయంలో / बुवाई के समय)',
            pesticide: 'Seed treatment with Thiram or Carbendazim',
            advice: '🌱 At sowing stage, focus on root development. Use phosphorus-rich fertilizers. Prepare soil well by plowing 2-3 times.',
            whatToDo: 'Mix fertilizer with soil before planting. Water immediately after sowing.'
          };
          break;
          
        case 'Vegetative':
          recommendation = {
            fertilizer: 'Urea (యూరియా / यूरिया) - Nitrogen for leaf growth',
            dosage: '40-50 kg per acre in 2 splits (ఎకరానికి 40-50 కిలోలు రెండు సార్లు / प्रति एकड़ 40-50 किलो दो बार में)',
            timing: 'First dose at 20-25 days, second at 40-45 days (మొదటిది 20-25 రోజులలో, రెండవది 40-45 రోజులలో)',
            pesticide: cropPesticides && cropPesticides.length > 0 ? cropPesticides[0].name : 'Chlorpyrifos for insects',
            advice: '🌿 Vegetative stage needs nitrogen for leaves and stems. Apply urea after watering. Keep weeds away.',
            whatToDo: 'Spray urea solution (10g per liter water) on leaves every 15 days. Ensure regular watering.'
          };
          break;
          
        case 'Flowering':
          recommendation = {
            fertilizer: 'Potash/MOP (పొటాష్ / पोटाश) - For flowers and fruits',
            dosage: '20-25 kg per acre (ఎకరానికి 20-25 కిలోలు / प्रति एकड़ 20-25 किलो)',
            timing: 'Apply when first flowers appear (మొదటి పువ్వులు వచ్చినప్పుడు / पहले फूल आने पर)',
            pesticide: 'Spray for flower pests - Imidacloprid or Acetamiprid',
            advice: '🌸 Flowering stage is critical! Potassium helps in flower formation and fruit setting. Avoid excess nitrogen.',
            whatToDo: 'Apply potash around plant base. Spray micronutrients (Zinc, Boron) for better flowering. Protect from pests.'
          };
          break;
          
        case 'Maturity':
          recommendation = {
            fertilizer: 'NO FERTILIZER NEEDED (ఎరువు అవసరం లేదు / खाद की जरूरत नहीं)',
            dosage: 'Stop all fertilizers 2-3 weeks before harvest',
            timing: 'Focus on harvesting preparation (కోత తయారీపై దృష్టి / कटाई की तैयारी)',
            pesticide: 'Only if severe pest attack - use organic neem oil',
            advice: '🌾 Maturity stage - Stop fertilizers! Let crop mature naturally. Focus on pest control and proper drying.',
            whatToDo: 'Reduce watering gradually. Check for harvest readiness. Prepare storage area. Avoid chemical sprays near harvest.'
          };
          break;
          
        default:
          recommendation = {
            fertilizer: 'Balanced NPK 19-19-19',
            dosage: '30-40 kg per acre',
            timing: 'As per crop requirement',
            pesticide: 'As needed based on pest observation',
            advice: 'Follow standard crop management practices.',
            whatToDo: 'Consult local agricultural officer for specific guidance.'
          };
      }
      
      return recommendation;
    };
    
    // Soil-specific advice in simple language
    const getSoilAdvice = (soilType) => {
      const soilAdvice = {
        'Red': '🔴 Red soil (ఎర్ర నేల): Add lime 200kg/acre to reduce acidity. Mix cow dung or compost regularly. This soil needs more organic matter.',
        'Black': '⚫ Black soil (నల్ల నేల): Very good for cotton and pulses. Holds water well, so be careful not to overwater. Make drainage channels.',
        'Alluvial': '🟤 Alluvial soil (వరద నేల): Best soil for farming! Very fertile. Good for all crops. Just maintain with regular organic manure.',
        'Sandy': '🟡 Sandy soil (ఇసుక నేల): Water drains very fast. Need to water more frequently. Add cow dung 5 tons/acre to hold water better.',
        'Clay': '🟫 Clay soil (బంకమట్టి): Heavy soil, holds too much water. Add sand and gypsum 200kg/acre. Make good drainage to prevent waterlogging.',
        'Loamy': '🟢 Loamy soil (సారవంతమైన నేల): Perfect soil! Mix of sand, silt, clay. Best for all crops. Just add compost yearly to maintain fertility.'
      };
      return soilAdvice[soilType] || 'Follow standard soil management practices.';
    };
    
    // Try to get data from MongoDB
    const crop = await Crop.findOne({ name: cropType });
    
    let recommendation;
    
    if (crop) {
      // Use growth stage specific recommendations
      recommendation = getGrowthStageRecommendation(growthStage, crop.fertilizers, crop.pesticides);
      recommendation.cropName = crop.name;
      recommendation.source = 'database';
    } else {
      // Fallback recommendations
      recommendation = getGrowthStageRecommendation(growthStage, null, null);
      recommendation.cropName = cropType;
      recommendation.source = 'fallback';
    }
    
    // Add soil advice
    recommendation.soilAdvice = getSoilAdvice(soilType);
    
    // Add season-specific tip
    const seasonTips = {
      'Kharif': '🌧️ Kharif (Monsoon): Ensure good drainage. Watch for fungal diseases due to humidity. Plant before monsoon starts.',
      'Rabi': '❄️ Rabi (Winter): Less water needed. Protect from cold if temperature drops below 10°C. Good season for most crops.',
      'Zaid': '☀️ Zaid (Summer): Need frequent watering. Mulch to retain moisture. Protect from hot winds. Use shade nets if needed.'
    };
    recommendation.seasonTip = seasonTips[season] || 'Follow seasonal best practices.';
    
    res.json({ success: true, recommendation });
  } catch (error) {
    console.error('Recommendation error:', error);
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;
