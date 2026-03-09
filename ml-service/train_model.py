"""
Train CNN model for plant disease detection using PlantVillage dataset
"""
import tensorflow as tf
from tensorflow import keras
from tensorflow.keras import layers
from tensorflow.keras.preprocessing.image import ImageDataGenerator
import numpy as np
import os
from pathlib import Path
import json
from sklearn.utils import class_weight

# Configuration
IMG_SIZE = 224
BATCH_SIZE = 32
EPOCHS = 15  # Increased for better accuracy
DATASET_PATH = "PlantVillage"  # Updated to use your PlantVillage dataset
VALIDATION_SPLIT = 0.2

def create_model(num_classes):
    """Create CNN model for disease classification"""
    model = keras.Sequential([
        # Input layer
        layers.Input(shape=(IMG_SIZE, IMG_SIZE, 3)),
        
        # Data augmentation
        layers.RandomFlip("horizontal"),
        layers.RandomRotation(0.1),
        layers.RandomZoom(0.1),
        
        # Rescaling
        layers.Rescaling(1./255),
        
        # Convolutional blocks
        layers.Conv2D(32, 3, activation='relu'),
        layers.MaxPooling2D(),
        layers.Conv2D(64, 3, activation='relu'),
        layers.MaxPooling2D(),
        layers.Conv2D(128, 3, activation='relu'),
        layers.MaxPooling2D(),
        layers.Conv2D(256, 3, activation='relu'),
        layers.MaxPooling2D(),
        
        # Dense layers
        layers.Flatten(),
        layers.Dense(512, activation='relu'),
        layers.Dropout(0.5),
        layers.Dense(256, activation='relu'),
        layers.Dropout(0.3),
        layers.Dense(num_classes, activation='softmax')
    ])
    
    return model

def train_model():
    """Train the disease detection model"""
    print("🌾 Training Plant Disease Detection Model")
    print("=" * 60)
    
    # Check if dataset exists
    if not os.path.exists(DATASET_PATH):
        print("❌ Dataset not found!")
        print(f"Expected path: {DATASET_PATH}")
        print("\nPlease run: python ml-service/download_dataset.py")
        return
    
    # Create data generators (no rescaling here, done in model)
    train_datagen = ImageDataGenerator(
        validation_split=VALIDATION_SPLIT
    )
    
    # Load training data
    print("📂 Loading training data...")
    train_generator = train_datagen.flow_from_directory(
        DATASET_PATH,
        target_size=(IMG_SIZE, IMG_SIZE),
        batch_size=BATCH_SIZE,
        class_mode='categorical',
        subset='training'
    )
    
    # Load validation data
    print("📂 Loading validation data...")
    validation_generator = train_datagen.flow_from_directory(
        DATASET_PATH,
        target_size=(IMG_SIZE, IMG_SIZE),
        batch_size=BATCH_SIZE,
        class_mode='categorical',
        subset='validation'
    )
    
    num_classes = len(train_generator.class_indices)
    print(f"\n📊 Dataset Info:")
    print(f"   - Classes: {num_classes}")
    print(f"   - Training samples: {train_generator.samples}")
    print(f"   - Validation samples: {validation_generator.samples}")
    
    # Calculate class weights for imbalanced dataset
    print("\n⚖️  Calculating class weights for imbalanced dataset...")
    class_weights_array = class_weight.compute_class_weight(
        'balanced',
        classes=np.unique(train_generator.classes),
        y=train_generator.classes
    )
    class_weights = dict(enumerate(class_weights_array))
    print(f"   - Applied class weights to handle imbalance")
    
    # Save class indices
    class_indices = train_generator.class_indices
    with open('ml-service/class_indices.json', 'w') as f:
        json.dump(class_indices, f, indent=2)
    print(f"\n✅ Saved class indices to: ml-service/class_indices.json")
    
    # Create model
    print("\n🏗️  Building model...")
    model = create_model(num_classes)
    
    # Compile model
    model.compile(
        optimizer='adam',
        loss='categorical_crossentropy',
        metrics=['accuracy']
    )
    
    print("\n📋 Model Summary:")
    model.summary()
    
    # Callbacks
    callbacks = [
        keras.callbacks.EarlyStopping(
            monitor='val_loss',
            patience=3,
            restore_best_weights=True
        ),
        keras.callbacks.ReduceLROnPlateau(
            monitor='val_loss',
            factor=0.5,
            patience=2,
            min_lr=1e-7
        ),
        keras.callbacks.ModelCheckpoint(
            'ml-service/best_model.h5',
            monitor='val_accuracy',
            save_best_only=True,
            verbose=1
        )
    ]
    
    # Train model
    print(f"\n🚀 Training for {EPOCHS} epochs...")
    print("=" * 60)
    
    history = model.fit(
        train_generator,
        validation_data=validation_generator,
        epochs=EPOCHS,
        callbacks=callbacks,
        class_weight=class_weights,  # Handle imbalanced dataset
        verbose=1
    )
    
    # Save final model
    model.save('ml-service/plant_disease_model.h5')
    print("\n✅ Model saved to: ml-service/plant_disease_model.h5")
    
    # Evaluate model
    print("\n📊 Final Evaluation:")
    val_loss, val_accuracy = model.evaluate(validation_generator)
    print(f"   - Validation Loss: {val_loss:.4f}")
    print(f"   - Validation Accuracy: {val_accuracy:.4f}")
    
    print("\n✅ Training completed!")
    print("=" * 60)
    print("Next steps:")
    print("1. The model is saved as: ml-service/plant_disease_model.h5")
    print("2. Class indices saved as: ml-service/class_indices.json")
    print("3. Update app.py to use the trained model")
    print("=" * 60)

if __name__ == "__main__":
    # Check TensorFlow
    print(f"TensorFlow version: {tf.__version__}")
    print(f"GPU available: {tf.config.list_physical_devices('GPU')}")
    print()
    
    train_model()
