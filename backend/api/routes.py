from fastapi import APIRouter, UploadFile, File, BackgroundTasks
from fastapi.responses import JSONResponse, FileResponse
import shutil
import os
import uuid

from services import image_processing
from services.ai_model import AIModelWrapper

router = APIRouter()
ai_model = AIModelWrapper() # Uses singleton pattern or module-level instance ideally, here we just instantiate for structure

@router.post("/upload")
async def upload_image(file: UploadFile = File(...)):
    """
    Endpoint to upload a satellite image and perform AI analysis.
    Returns the analysis metrics and URLs to the generated images.
    """
    file_extension = file.filename.split(".")[-1]
    unique_id = str(uuid.uuid4())
    filename = f"{unique_id}.{file_extension}"
    file_path = f"uploads/{filename}"

    # Save uploaded file
    with open(file_path, "wb") as buffer:
        shutil.copyfileobj(file.file, buffer)
        
    # Process image with AI model
    # Note: In a real production app, this should be an async background task or celery job
    try:
        results = ai_model.analyze_image(file_path, unique_id)
        
        return JSONResponse(content={
            "message": "Analysis complete",
            "imageId": unique_id,
            "originalUrl": f"/uploads/{filename}",
            "visualizedUrl": f"/uploads/{results['visualized_image_name']}",
            "metrics": results["metrics"]
        })
    except Exception as e:
        return JSONResponse(status_code=500, content={"message": f"Error analyzing image: {str(e)}"})

@router.get("/report/{image_id}")
async def generate_report(image_id: str):
    """
    Endpoint to generate and download a report for a specific image analysis.
    """
    # Placeholder for report generation logic (e.g. CSV or PDF generation)
    # For now, just a stub
    return {"message": f"Report for {image_id} requested"}
