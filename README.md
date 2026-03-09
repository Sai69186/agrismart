# 🌾 Smart Agriculture Assistant for Farmers

A smart application that helps farmers use correct fertilizers and pesticides, detect crop diseases, and increase crop yield.

## 🎯 Features

- 📷 **Crop Disease Detection** - Scan crop leaves to detect diseases using AI
- 🎙 **Voice Assistant** - Ask questions in local languages (Telugu, Hindi, English)
- 🧠 **Smart Recommendations** - Get fertilizer & pesticide suggestions
- 🔊 **Audio Support** - All information read aloud for illiterate farmers
- 🌍 **Multi-language Support** - Telugu, Hindi, English

## 🏗 Tech Stack

- **Frontend**: React
- **Backend**: Node.js + Express
- **ML Service**: Python + Flask + Plant.id API
- **Database**: MongoDB
- **AI**: Plant.id API (free tier), TensorFlow.js, Web Speech API

## 🆓 Free API Integration

### Plant.id API (Plant Disease Detection)
1. Visit: https://web.plant.id/
2. Sign up for free account
3. Get API key (100 requests/month free)
4. Add to `ml-service/app.py`: `PLANT_ID_API_KEY = "your_key_here"`

### Alternative Free APIs:
- **Perenual Plant API**: https://perenual.com/docs/api (300 requests/day)
- **Trefle Plant API**: https://trefle.io/ (Free tier available)

## 🚀 Quick Start

### Prerequisites
```bash
node --version  # v14 or higher
python --version  # 3.8 or higher
mongod --version  # 4.0 or higher
```

### Installation

1. **Clone and install dependencies**
```bash
npm install
cd client && npm install && cd ..
pip install -r ml-service/requirements.txt
```

## 🤖 Train Model

```bash
# Verify dataset
python ml-service/verify_dataset.py

# Train model (20-40 min GPU / 2-4 hours CPU)
python ml-service/train_model.py

# Use trained model
python ml-service/app_with_model.py
```

2. **Create MongoDB data directory**
```bash
mkdir -p data/db
```

3. **Configure API Keys (Optional)**
Edit `ml-service/app.py` and add your Plant.id API key

4. **Start all services** (4 separate terminals)
```bash
# Terminal 1 - MongoDB
mongod --dbpath data/db

# Terminal 2 - Backend
node server/index.js

# Terminal 3 - ML Service
python ml-service/app.py

# Terminal 4 - Frontend
cd client && npm start
```

## 🌐 Access URLs

| Service | URL | Description |
|---------|-----|-------------|
| Frontend | http://localhost:3000 | Main application UI |
| Backend API | http://localhost:5000 | REST API server |
| ML Service | http://localhost:5001 | Disease detection API |
| MongoDB | mongodb://localhost:27017 | Database connection |

## 📱 How Farmers Use It

1. **Take photo** of diseased plant (or upload image)
2. **Select language** (తెలుగు/हिंदी/English)
3. **Click "Get Recommendations"**
4. **Listen** to all information (audio support for illiterate farmers)
5. **Get exact pesticide names, dosage, and usage instructions**

## 🔊 Audio Features

- **Auto-read results** - Automatically reads disease info after detection
- **Individual audio buttons** - Listen to specific details
- **Multi-language speech** - Works in Telugu, Hindi, English
- **Slower speech rate** - For better understanding
- **Replay option** - Listen again to any section

## 🌱 Benefits

- Increases crop yield
- Reduces chemical misuse
- Saves money for farmers
- Supports rural digital transformation
- Helps sustainable agriculture
- Accessible to illiterate farmers

## 📊 Project Structure

```
├── client/          # React frontend
├── server/          # Node.js backend
├── ml-service/      # Python ML service
├── data/            # MongoDB data
└── README.md
```

## 🛠 Development

### Run in development mode
```bash
npm run dev
```

### Build for production
```bash
cd client && npm run build
```

## 🐛 Troubleshooting

See `RUN_COMMANDS.md` for detailed troubleshooting guide.

## 📝 Environment Variables

Create `.env` file:
```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/agriculture-db
ML_SERVICE_URL=http://localhost:5001
PLANT_ID_API_KEY=your_api_key_here
```

## 🤝 Contributing

This project is designed to help farmers. Contributions welcome!

## 📄 License

MIT

---

**Built with ❤️ for farmers** 🌾
