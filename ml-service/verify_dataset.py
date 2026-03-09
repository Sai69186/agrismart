"""
Verify PlantVillage dataset structure and count images
"""
import os
from pathlib import Path

DATASET_PATH = "PlantVillage"

def verify_dataset():
    """Verify dataset structure and count images"""
    print("🔍 Verifying PlantVillage Dataset")
    print("=" * 60)
    
    if not os.path.exists(DATASET_PATH):
        print(f"❌ Dataset not found at: {DATASET_PATH}")
        return False
    
    # Get all subdirectories (disease classes)
    classes = [d for d in os.listdir(DATASET_PATH) 
               if os.path.isdir(os.path.join(DATASET_PATH, d))]
    
    if not classes:
        print(f"❌ No class folders found in: {DATASET_PATH}")
        return False
    
    print(f"✅ Found {len(classes)} disease classes:\n")
    
    total_images = 0
    class_info = []
    
    for class_name in sorted(classes):
        class_path = os.path.join(DATASET_PATH, class_name)
        
        # Count images in this class
        image_extensions = {'.jpg', '.jpeg', '.png', '.JPG', '.JPEG', '.PNG'}
        images = [f for f in os.listdir(class_path) 
                 if Path(f).suffix in image_extensions]
        
        image_count = len(images)
        total_images += image_count
        class_info.append((class_name, image_count))
        
        print(f"   {class_name:50s} : {image_count:5d} images")
    
    print("\n" + "=" * 60)
    print(f"📊 Total Images: {total_images}")
    print(f"📊 Total Classes: {len(classes)}")
    print(f"📊 Average Images per Class: {total_images // len(classes)}")
    print("=" * 60)
    
    # Check for imbalanced classes
    counts = [count for _, count in class_info]
    min_count = min(counts)
    max_count = max(counts)
    
    if max_count > min_count * 3:
        print("\n⚠️  Warning: Dataset is imbalanced!")
        print(f"   Min images: {min_count}, Max images: {max_count}")
        print("   Consider data augmentation or class weights during training.")
    else:
        print("\n✅ Dataset is reasonably balanced.")
    
    print("\n✅ Dataset verification complete!")
    print("   Ready to train with: python ml-service/train_model.py")
    
    return True

if __name__ == "__main__":
    verify_dataset()
