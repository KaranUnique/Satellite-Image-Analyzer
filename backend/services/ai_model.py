import torch
from torchvision import models
from torchvision.transforms import functional as F
from PIL import Image
import numpy as np

# We'll use a pre-trained DeepLabV3 model for segmentation
class AIModelWrapper:
    def __init__(self):
        self.model = None
        self.device = torch.device("cuda" if torch.cuda.is_available() else "cpu")

    def load_model(self):
        # Load a pre-trained DeepLabV3 ResNet50 model
        self.model = models.segmentation.deeplabv3_resnet50(pretrained=True)
        self.model = self.model.to(self.device)
        self.model.eval()

    def analyze_image(self, image_path: str, unique_id: str):
        # 1. Load image
        input_image = Image.open(image_path).convert("RGB")
        original_width, original_height = input_image.size

        # 2. Preprocess (resize and normalize)
        # DeepLabV3 expects specific normalization
        input_tensor = F.to_tensor(input_image)
        input_tensor = F.normalize(input_tensor, mean=[0.485, 0.456, 0.406], std=[0.229, 0.224, 0.225])
        input_batch = input_tensor.unsqueeze(0).to(self.device)

        # 3. Model inference
        with torch.no_grad():
            output = self.model(input_batch)['out'][0]
        
        # 4. Process output mask
        output_predictions = output.argmax(0)
        
        # Move back to CPU and convert to numpy array
        mask = output_predictions.byte().cpu().numpy()

        # 5. Calculate Metrics and Visualized image
        from services.image_processing import process_segmentation
        metrics, visualized_image_name = process_segmentation(
            image_path=image_path,
            mask=mask,
            unique_id=unique_id,
            original_size=(original_width, original_height)
        )

        return {
            "metrics": metrics,
            "visualized_image_name": visualized_image_name
        }
