const mongoose = require('mongoose');
require('dotenv').config();

const Crop = require('./models/Crop');

const cropData = [
  {
    name: 'Rice',
    type: 'Cereal',
    season: 'Kharif',
    soilType: 'Clay',
    diseases: [
      {
        name: 'Blast',
        symptoms: ['Leaf spots', 'Neck rot', 'Panicle infection'],
        treatment: 'Apply Tricyclazole fungicide'
      },
      {
        name: 'Brown Spot',
        symptoms: ['Brown lesions on leaves', 'Reduced grain quality'],
        treatment: 'Use Mancozeb or Copper Oxychloride'
      }
    ],
    fertilizers: [
      {
        name: 'Urea',
        dosage: '50kg per acre',
        timing: 'Split application - 3 times',
        organicAlternative: 'Vermicompost 500kg per acre'
      },
      {
        name: 'DAP',
        dosage: '25kg per acre',
        timing: 'At transplanting',
        organicAlternative: 'Bone meal 30kg per acre'
      }
    ],
    pesticides: [
      {
        name: 'Chlorpyrifos',
        dosage: '2ml per liter',
        targetPest: 'Stem borer, Leaf folder'
      }
    ]
  },
  {
    name: 'Wheat',
    type: 'Cereal',
    season: 'Rabi',
    soilType: 'Loamy',
    diseases: [
      {
        name: 'Rust',
        symptoms: ['Orange pustules on leaves', 'Reduced yield'],
        treatment: 'Apply Propiconazole fungicide'
      }
    ],
    fertilizers: [
      {
        name: 'Urea',
        dosage: '60kg per acre',
        timing: 'At sowing and tillering',
        organicAlternative: 'Compost 1 ton per acre'
      }
    ],
    pesticides: [
      {
        name: 'Mancozeb',
        dosage: '2g per liter',
        targetPest: 'Aphids, Termites'
      }
    ]
  },
  {
    name: 'Maize (Corn)',
    type: 'Cereal',
    season: 'Kharif',
    soilType: 'Loamy',
    diseases: [
      {
        name: 'Blight',
        symptoms: ['Leaf lesions', 'Stalk rot'],
        treatment: 'Apply Carbendazim fungicide'
      }
    ],
    fertilizers: [
      {
        name: 'NPK 20-20-0',
        dosage: '50kg per acre',
        timing: 'At sowing and knee-high stage',
        organicAlternative: 'FYM 4 tons per acre'
      }
    ],
    pesticides: [
      {
        name: 'Cypermethrin',
        dosage: '1ml per liter',
        targetPest: 'Stem borer, Fall armyworm'
      }
    ]
  },
  {
    name: 'Cotton',
    type: 'Fiber',
    season: 'Kharif',
    soilType: 'Black',
    diseases: [
      {
        name: 'Wilt',
        symptoms: ['Yellowing of leaves', 'Wilting', 'Plant death'],
        treatment: 'Use resistant varieties, soil treatment'
      }
    ],
    fertilizers: [
      {
        name: 'NPK 12-32-16',
        dosage: '60kg per acre',
        timing: 'At sowing and flowering',
        organicAlternative: 'FYM 5 tons per acre'
      }
    ],
    pesticides: [
      {
        name: 'Acetamiprid',
        dosage: '0.5g per liter',
        targetPest: 'Aphids, Whitefly, Jassids'
      }
    ]
  },
  {
    name: 'Sugarcane',
    type: 'Cash Crop',
    season: 'All seasons',
    soilType: 'Loamy',
    diseases: [
      {
        name: 'Red Rot',
        symptoms: ['Red discoloration', 'Hollow stems'],
        treatment: 'Use disease-free setts, apply Carbendazim'
      }
    ],
    fertilizers: [
      {
        name: 'Urea',
        dosage: '100kg per acre',
        timing: 'Split in 3 doses',
        organicAlternative: 'Press mud 2 tons per acre'
      }
    ],
    pesticides: [
      {
        name: 'Chlorpyrifos',
        dosage: '2.5ml per liter',
        targetPest: 'Borers, Termites'
      }
    ]
  },
  {
    name: 'Tomato',
    type: 'Vegetable',
    season: 'All seasons',
    soilType: 'Loamy',
    diseases: [
      {
        name: 'Early Blight',
        symptoms: ['Dark spots on leaves', 'Target-like patterns'],
        treatment: 'Apply Chlorothalonil fungicide'
      },
      {
        name: 'Late Blight',
        symptoms: ['Water-soaked lesions', 'White mold'],
        treatment: 'Use Metalaxyl + Mancozeb'
      }
    ],
    fertilizers: [
      {
        name: 'NPK 19-19-19',
        dosage: '40kg per acre',
        timing: 'Weekly application',
        organicAlternative: 'Vermicompost + Neem cake'
      }
    ],
    pesticides: [
      {
        name: 'Chlorothalonil',
        dosage: '2g per liter',
        targetPest: 'Fruit borer, Whitefly'
      }
    ]
  },
  {
    name: 'Potato',
    type: 'Vegetable',
    season: 'Rabi',
    soilType: 'Sandy',
    diseases: [
      {
        name: 'Late Blight',
        symptoms: ['Brown lesions', 'Tuber rot'],
        treatment: 'Apply Metalaxyl fungicide'
      }
    ],
    fertilizers: [
      {
        name: 'NPK 12-32-16',
        dosage: '50kg per acre',
        timing: 'At planting',
        organicAlternative: 'FYM 3 tons per acre'
      }
    ],
    pesticides: [
      {
        name: 'Metalaxyl',
        dosage: '2.5g per liter',
        targetPest: 'Aphids, Tuber moth'
      }
    ]
  },
  {
    name: 'Onion',
    type: 'Vegetable',
    season: 'Rabi',
    soilType: 'Loamy',
    diseases: [
      {
        name: 'Purple Blotch',
        symptoms: ['Purple spots on leaves', 'Leaf blight'],
        treatment: 'Apply Mancozeb fungicide'
      }
    ],
    fertilizers: [
      {
        name: 'NPK 10-26-26',
        dosage: '40kg per acre',
        timing: 'At planting and bulb formation',
        organicAlternative: 'Vermicompost 1 ton per acre'
      }
    ],
    pesticides: [
      {
        name: 'Carbendazim',
        dosage: '1g per liter',
        targetPest: 'Thrips, Maggots'
      }
    ]
  },
  {
    name: 'Chili (Pepper)',
    type: 'Vegetable',
    season: 'Kharif',
    soilType: 'Loamy',
    diseases: [
      {
        name: 'Leaf Curl',
        symptoms: ['Upward curling', 'Yellowing', 'Stunted growth'],
        treatment: 'Control whiteflies, apply Imidacloprid'
      }
    ],
    fertilizers: [
      {
        name: 'NPK 19-19-19',
        dosage: '35kg per acre',
        timing: 'Every 15 days',
        organicAlternative: 'Neem cake 200kg per acre'
      }
    ],
    pesticides: [
      {
        name: 'Imidacloprid',
        dosage: '0.5ml per liter',
        targetPest: 'Thrips, Whitefly, Aphids'
      }
    ]
  },
  {
    name: 'Brinjal (Eggplant)',
    type: 'Vegetable',
    season: 'All seasons',
    soilType: 'Loamy',
    diseases: [
      {
        name: 'Wilt',
        symptoms: ['Drooping leaves', 'Plant death'],
        treatment: 'Soil drenching with Carbendazim'
      }
    ],
    fertilizers: [
      {
        name: 'NPK 19-19-19',
        dosage: '40kg per acre',
        timing: 'Weekly foliar spray',
        organicAlternative: 'Vermicompost + Bone meal'
      }
    ],
    pesticides: [
      {
        name: 'Cypermethrin',
        dosage: '1ml per liter',
        targetPest: 'Fruit borer, Shoot borer'
      }
    ]
  },
  {
    name: 'Cabbage',
    type: 'Vegetable',
    season: 'Rabi',
    soilType: 'Loamy',
    diseases: [
      {
        name: 'Black Rot',
        symptoms: ['V-shaped lesions', 'Yellowing'],
        treatment: 'Apply Copper Oxychloride'
      }
    ],
    fertilizers: [
      {
        name: 'NPK 12-32-16',
        dosage: '45kg per acre',
        timing: 'At transplanting and head formation',
        organicAlternative: 'FYM 2 tons per acre'
      }
    ],
    pesticides: [
      {
        name: 'Bacillus thuringiensis',
        dosage: '1g per liter',
        targetPest: 'Caterpillars, Diamond back moth'
      }
    ]
  },
  {
    name: 'Cauliflower',
    type: 'Vegetable',
    season: 'Rabi',
    soilType: 'Loamy',
    diseases: [
      {
        name: 'Downy Mildew',
        symptoms: ['White growth on leaves', 'Yellowing'],
        treatment: 'Apply Metalaxyl fungicide'
      }
    ],
    fertilizers: [
      {
        name: 'NPK 12-32-16',
        dosage: '50kg per acre',
        timing: 'At transplanting and curd formation',
        organicAlternative: 'Compost 2 tons per acre'
      }
    ],
    pesticides: [
      {
        name: 'Chlorpyrifos',
        dosage: '2ml per liter',
        targetPest: 'Aphids, Caterpillars'
      }
    ]
  },
  {
    name: 'Groundnut (Peanut)',
    type: 'Oilseed',
    season: 'Kharif',
    soilType: 'Sandy',
    diseases: [
      {
        name: 'Tikka Disease',
        symptoms: ['Leaf spots', 'Defoliation'],
        treatment: 'Apply Mancozeb or Chlorothalonil'
      }
    ],
    fertilizers: [
      {
        name: 'Gypsum',
        dosage: '200kg per acre',
        timing: 'At flowering',
        organicAlternative: 'Rock phosphate 100kg per acre'
      }
    ],
    pesticides: [
      {
        name: 'Chlorpyrifos',
        dosage: '2ml per liter',
        targetPest: 'Leaf miner, Aphids'
      }
    ]
  },
  {
    name: 'Soybean',
    type: 'Oilseed',
    season: 'Kharif',
    soilType: 'Black',
    diseases: [
      {
        name: 'Rust',
        symptoms: ['Reddish-brown pustules', 'Leaf drop'],
        treatment: 'Apply Hexaconazole fungicide'
      }
    ],
    fertilizers: [
      {
        name: 'DAP',
        dosage: '30kg per acre',
        timing: 'At sowing',
        organicAlternative: 'Rhizobium culture + FYM'
      }
    ],
    pesticides: [
      {
        name: 'Quinalphos',
        dosage: '2ml per liter',
        targetPest: 'Girdle beetle, Stem fly'
      }
    ]
  },
  {
    name: 'Sunflower',
    type: 'Oilseed',
    season: 'Rabi',
    soilType: 'Loamy',
    diseases: [
      {
        name: 'Rust',
        symptoms: ['Orange pustules', 'Premature drying'],
        treatment: 'Apply Mancozeb fungicide'
      }
    ],
    fertilizers: [
      {
        name: 'NPK 10-26-26',
        dosage: '50kg per acre',
        timing: 'At sowing and flowering',
        organicAlternative: 'Vermicompost 800kg per acre'
      }
    ],
    pesticides: [
      {
        name: 'Chlorpyrifos',
        dosage: '2ml per liter',
        targetPest: 'Head borer, Aphids'
      }
    ]
  },
  {
    name: 'Banana',
    type: 'Fruit',
    season: 'All seasons',
    soilType: 'Loamy',
    diseases: [
      {
        name: 'Panama Wilt',
        symptoms: ['Yellowing', 'Wilting', 'Plant death'],
        treatment: 'Use resistant varieties, soil treatment'
      }
    ],
    fertilizers: [
      {
        name: 'NPK 19-19-19',
        dosage: '200g per plant monthly',
        timing: 'Monthly application',
        organicAlternative: 'Vermicompost 5kg per plant'
      }
    ],
    pesticides: [
      {
        name: 'Chlorpyrifos',
        dosage: '2.5ml per liter',
        targetPest: 'Banana weevil, Aphids'
      }
    ]
  },
  {
    name: 'Mango',
    type: 'Fruit',
    season: 'Perennial',
    soilType: 'Loamy',
    diseases: [
      {
        name: 'Anthracnose',
        symptoms: ['Black spots on fruits', 'Fruit rot'],
        treatment: 'Apply Carbendazim fungicide'
      }
    ],
    fertilizers: [
      {
        name: 'NPK 10-10-20',
        dosage: '500g per tree',
        timing: 'Before flowering and fruiting',
        organicAlternative: 'FYM 20kg per tree'
      }
    ],
    pesticides: [
      {
        name: 'Malathion',
        dosage: '2ml per liter',
        targetPest: 'Fruit fly, Hoppers'
      }
    ]
  },
  {
    name: 'Grapes',
    type: 'Fruit',
    season: 'Perennial',
    soilType: 'Sandy',
    diseases: [
      {
        name: 'Downy Mildew',
        symptoms: ['White growth', 'Leaf curling'],
        treatment: 'Apply Metalaxyl + Mancozeb'
      }
    ],
    fertilizers: [
      {
        name: 'NPK 19-19-19',
        dosage: '100g per vine',
        timing: 'Every 15 days',
        organicAlternative: 'Vermicompost 2kg per vine'
      }
    ],
    pesticides: [
      {
        name: 'Sulfur',
        dosage: '3g per liter',
        targetPest: 'Thrips, Mites'
      }
    ]
  },
  {
    name: 'Papaya',
    type: 'Fruit',
    season: 'All seasons',
    soilType: 'Loamy',
    diseases: [
      {
        name: 'Papaya Ring Spot Virus',
        symptoms: ['Ring spots', 'Stunted growth', 'Fruit deformation'],
        treatment: 'Control aphids, remove infected plants'
      }
    ],
    fertilizers: [
      {
        name: 'NPK 19-19-19',
        dosage: '100g per plant monthly',
        timing: 'Monthly application',
        organicAlternative: 'Vermicompost 3kg per plant'
      }
    ],
    pesticides: [
      {
        name: 'Imidacloprid',
        dosage: '0.5ml per liter',
        targetPest: 'Aphids, Whitefly'
      }
    ]
  },
  {
    name: 'Turmeric',
    type: 'Spice',
    season: 'Kharif',
    soilType: 'Loamy',
    diseases: [
      {
        name: 'Rhizome Rot',
        symptoms: ['Yellowing', 'Rotting of rhizomes'],
        treatment: 'Soil drenching with Copper Oxychloride'
      }
    ],
    fertilizers: [
      {
        name: 'NPK 10-26-26',
        dosage: '60kg per acre',
        timing: 'At planting and 45 days after',
        organicAlternative: 'FYM 5 tons per acre'
      }
    ],
    pesticides: [
      {
        name: 'Chlorpyrifos',
        dosage: '2ml per liter',
        targetPest: 'Shoot borer, Thrips'
      }
    ]
  }
];

async function seedDatabase() {
  try {
    // Connect to MongoDB
    await mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/agriculture-db');
    console.log('✅ Connected to MongoDB');

    // Clear existing data
    await Crop.deleteMany({});
    console.log('🗑️  Cleared existing crop data');

    // Insert new data
    await Crop.insertMany(cropData);
    console.log('✅ Successfully seeded database with crop data');
    console.log(`📊 Inserted ${cropData.length} crops`);

    // Display inserted crops
    const crops = await Crop.find();
    console.log('\n🌾 Available crops in database:');
    crops.forEach(crop => {
      console.log(`   - ${crop.name} (${crop.type})`);
    });

    mongoose.connection.close();
    console.log('\n✅ Database seeding completed!');
  } catch (error) {
    console.error('❌ Error seeding database:', error);
    process.exit(1);
  }
}

seedDatabase();
