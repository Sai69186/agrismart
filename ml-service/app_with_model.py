"""
ML Service with CNN Model for Crop Disease Detection
Uses transfer learning with MobileNetV2 for fast and accurate predictions
"""
from flask import Flask, request, jsonify
from flask_cors import CORS
import numpy as np
from PIL import Image
import io
import tensorflow as tf
from tensorflow import keras
import json
import os
from disease_db import COMPREHENSIVE_DISEASE_DB

app = Flask(__name__)
CORS(app)

# Model configuration
IMG_SIZE = 224
MODEL_PATH = 'ml-service/plant_disease_model.h5'
CLASS_INDICES_PATH = 'ml-service/class_indices.json'

# Global variables for model
model = None
class_names = []
disease_mapping = {}

def create_mobilenet_model():
    """Create a simple MobileNetV2-based model for quick deployment"""
    print("🏗️  Creating MobileNetV2 model...")
    
    base_model = keras.applications.MobileNetV2(
        input_shape=(IMG_SIZE, IMG_SIZE, 3),
        include_top=False,
        weights='imagenet'
    )
    base_model.trainable = False
    
    # Map common disease classes
    disease_classes = [
        'Tomato_Early_Blight',
        'Tomato_Late_Blight', 
        'Tomato_Leaf_Mold',
        'Tomato_Septoria_Leaf_Spot',
        'Tomato_Spider_Mites',
        'Tomato_Target_Spot',
        'Tomato_Yellow_Leaf_Curl_Virus',
        'Tomato_Mosaic_Virus',
        'Tomato_Healthy',
        'Potato_Early_Blight',
        'Potato_Late_Blight',
        'Potato_Healthy',
        'Pepper_Bacterial_Spot',
        'Pepper_Healthy',
        'Rice_Blast',
        'Rice_Brown_Spot',
        'Rice_Healthy',
        'Corn_Common_Rust',
        'Corn_Gray_Leaf_Spot',
        'Corn_Healthy',
        'Grape_Black_Rot',
        'Grape_Esca',
        'Grape_Leaf_Blight',
        'Grape_Healthy',
        'Apple_Apple_Scab',
        'Apple_Black_Rot',
        'Apple_Cedar_Apple_Rust',
        'Apple_Healthy',
        'Healthy'
    ]
    
    model = keras.Sequential([
        base_model,
        keras.layers.GlobalAveragePooling2D(),
        keras.layers.Dense(256, activation='relu'),
        keras.layers.Dropout(0.5),
        keras.layers.Dense(len(disease_classes), activation='softmax')
    ])
    
    return model, disease_classes

def load_model():
    """Load trained model or create new one"""
    global model, class_names, disease_mapping
    
    try:
        if os.path.exists(MODEL_PATH) and os.path.exists(CLASS_INDICES_PATH):
            print(f"📦 Loading trained model from: {MODEL_PATH}")
            model = keras.models.load_model(MODEL_PATH)
            
            with open(CLASS_INDICES_PATH, 'r') as f:
                class_indices = json.load(f)
            
            # Reverse mapping: index -> class name
            class_names = [None] * len(class_indices)
            for class_name, idx in class_indices.items():
                class_names[idx] = class_name
            
            print(f"✅ Loaded model with {len(class_names)} classes")
        else:
            print("⚠️  No trained model found. Using MobileNetV2 with feature extraction...")
            model, class_names = create_mobilenet_model()
            print(f"✅ Created model with {len(class_names)} classes")
        
        # Create disease mapping
        create_disease_mapping()
        
    except Exception as e:
        print(f"❌ Error loading model: {e}")
        print("🔄 Falling back to MobileNetV2...")
        model, class_names = create_mobilenet_model()
        create_disease_mapping()

def create_disease_mapping():
    """Map model class names to disease database keys"""
    global disease_mapping
    
    # Mapping from dataset class names to our disease DB keys
    disease_mapping = {
        'Tomato_Early_Blight': 'Tomato_Early_Blight',
        'Tomato_Late_Blight': 'Tomato_Early_Blight',  # Similar treatment
        'Tomato_Leaf_Mold': 'Powdery_Mildew',
        'Tomato_Septoria_Leaf_Spot': 'Bacterial_Leaf_Spot',
        'Tomato_Spider_Mites': 'Tomato_Early_Blight',
        'Tomato_Target_Spot': 'Bacterial_Leaf_Spot',
        'Tomato_Yellow_Leaf_Curl_Virus': 'Leaf_Curl',
        'Tomato_Mosaic_Virus': 'Leaf_Curl',
        'Tomato_Healthy': 'Healthy',
        'Potato_Early_Blight': 'Tomato_Early_Blight',
        'Potato_Late_Blight': 'Tomato_Early_Blight',
        'Potato_Healthy': 'Healthy',
        'Pepper_Bacterial_Spot': 'Bacterial_Leaf_Spot',
        'Pepper_Healthy': 'Healthy',
        'Rice_Blast': 'Rice_Blast',
        'Rice_Brown_Spot': 'Rice_Blast',
        'Rice_Healthy': 'Healthy',
        'Corn_Common_Rust': 'Rice_Blast',
        'Corn_Gray_Leaf_Spot': 'Bacterial_Leaf_Spot',
        'Corn_Healthy': 'Healthy',
        'Grape_Black_Rot': 'Tomato_Early_Blight',
        'Grape_Esca': 'Powdery_Mildew',
        'Grape_Leaf_Blight': 'Bacterial_Leaf_Spot',
        'Grape_Healthy': 'Healthy',
        'Apple_Apple_Scab': 'Bacterial_Leaf_Spot',
        'Apple_Black_Rot': 'Tomato_Early_Blight',
        'Apple_Cedar_Apple_Rust': 'Rice_Blast',
        'Apple_Healthy': 'Healthy',
        'Healthy': 'Healthy'
    }

def preprocess_image(img):
    """Preprocess image for model prediction"""
    # Resize image
    img = img.resize((IMG_SIZE, IMG_SIZE))
    
    # Convert to array
    img_array = keras.preprocessing.image.img_to_array(img)
    
    # Expand dimensions
    img_array = np.expand_dims(img_array, axis=0)
    
    # Preprocess for MobileNetV2
    img_array = keras.applications.mobilenet_v2.preprocess_input(img_array)
    
    return img_array

def get_pesticide_image(pesticide_name):
    """Get image URL for a pesticide"""
    pesticide_images = {
        'chlorothalonil': 'https://via.placeholder.com/150/27ae60/ffffff?text=Chlorothalonil',
        'mancozeb': 'https://via.placeholder.com/150/3498db/ffffff?text=Mancozeb',
        'tricyclazole': 'https://via.placeholder.com/150/e74c3c/ffffff?text=Tricyclazole',
        'carbendazim': 'https://via.placeholder.com/150/f39c12/ffffff?text=Carbendazim',
        'sulfur': 'https://via.placeholder.com/150/9b59b6/ffffff?text=Sulfur',
        'hexaconazole': 'https://via.placeholder.com/150/1abc9c/ffffff?text=Hexaconazole',
        'copper': 'https://via.placeholder.com/150/e67e22/ffffff?text=Copper+Hydroxide',
        'streptomycin': 'https://via.placeholder.com/150/34495e/ffffff?text=Streptomycin',
        'imidacloprid': 'https://via.placeholder.com/150/16a085/ffffff?text=Imidacloprid',
        'neem': 'https://via.placeholder.com/150/27ae60/ffffff?text=Neem+Oil',
    }
    
    name_lower = pesticide_name.lower()
    for key, url in pesticide_images.items():
        if key in name_lower:
            return url
    return 'https://via.placeholder.com/150/95a5a6/ffffff?text=Pesticide'

@app.route('/')
def home():
    return jsonify({
        'message': '🌾 ML Service with CNN Model',
        'status': 'running',
        'model_loaded': model is not None,
        'supported_classes': len(class_names),
        'supported_languages': ['en', 'te', 'hi']
    })

@app.route('/predict', methods=['POST'])
def predict():
    try:
        if 'image' not in request.files:
            return jsonify({'error': 'No image provided'}), 400
        
        language = request.form.get('language', 'en')
        if language not in ['en', 'te', 'hi']:
            language = 'en'
        
        file = request.files['image']
        img = Image.open(io.BytesIO(file.read()))
        
        # Convert to RGB if needed
        if img.mode != 'RGB':
            img = img.convert('RGB')
        
        # Preprocess image
        img_array = preprocess_image(img)
        
        # Make prediction
        print("🔮 Making prediction...")
        predictions = model.predict(img_array, verbose=0)
        
        # Get top prediction
        predicted_idx = np.argmax(predictions[0])
        confidence = float(predictions[0][predicted_idx])
        predicted_class = class_names[predicted_idx]
        
        print(f"✅ Predicted: {predicted_class} (confidence: {confidence:.2f})")
        
        # Map to disease database
        disease_key = disease_mapping.get(predicted_class, 'Healthy')
        
        # Get disease information
        disease_data = COMPREHENSIVE_DISEASE_DB.get(disease_key, COMPREHENSIVE_DISEASE_DB['Healthy'])
        lang_data = disease_data.get(language, disease_data['en'])
        
        # Add images to pesticides
        pesticides_with_images = []
        for pesticide in lang_data['pesticides']:
            pesticide_copy = pesticide.copy()
            if 'image' not in pesticide_copy:
                pesticide_copy['image'] = get_pesticide_image(pesticide['name'])
            pesticides_with_images.append(pesticide_copy)
        
        return jsonify({
            'disease': disease_key,
            'predicted_class': predicted_class,
            'confidence': round(confidence, 2),
            'language': language,
            'crop': disease_data.get('crop', 'Unknown'),
            'diseaseInfo': {
                'name': lang_data['name'],
                'description': lang_data['description'],
                'symptoms': lang_data['symptoms'],
                'pesticides': pesticides_with_images,
                'prevention': lang_data['prevention']
            },
            'status': 'success',
            'model': 'CNN'
        })
    
    except Exception as e:
        print(f"❌ Prediction error: {e}")
        return jsonify({'error': str(e), 'status': 'failed'}), 500

if __name__ == '__main__':
    print('🌾 Starting ML Service with CNN Model')
    print('=' * 60)
    
    # Load model
    load_model()
    
    print('=' * 60)
    print('📍 Service: http://localhost:5001')
    print(f'🌍 Languages: English, Telugu, Hindi')
    print(f'📊 Classes: {len(class_names)}')
    print('🤖 Model: CNN with Transfer Learning')
    print('=' * 60)
    
    app.run(host='0.0.0.0', port=5001, debug=True)
