from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from fastapi.staticfiles import StaticFiles
import os

from api import routes
from services.ai_model import AIModelWrapper

app = FastAPI(title="Satellite Image Analyzer API")

# Configure CORS for frontend communication
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # In production, specify actual frontend URL e.g., ["http://localhost:5173"]
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Ensure uploads directory exists
os.makedirs("uploads", exist_ok=True)

# Mount static files to serve the processed images back to the frontend
app.mount("/uploads", StaticFiles(directory="uploads"), name="uploads")

# Include API routes
app.include_router(routes.router, prefix="/api")

# Initialize the AI model on startup
ai_model = AIModelWrapper()

@app.on_event("startup")
async def startup_event():
    print("Loading PyTorch Model...")
    ai_model.load_model()
    print("Model Loaded!")

@app.get("/")
def read_root():
    return {"message": "Welcome to the Satellite Image Analyzer API"}
