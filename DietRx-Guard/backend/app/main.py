from fastapi import FastAPI, Depends, HTTPException, UploadFile, File
from fastapi.middleware.cors import CORSMiddleware
from sqlalchemy.orm import Session
from typing import List
import shutil
import os

from . import models, schemas, database
from .services import mock_ai

models.Base.metadata.create_all(bind=database.engine)

app = FastAPI(title="DietRx Guard API")

# CORS configuration
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # For development, allow all. In production, specify frontend URL
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Dependency
def get_db():
    db = database.SessionLocal()
    try:
        yield db
    finally:
        db.close()

@app.get("/")
def read_root():
    return {"message": "Welcome to DietRx Guard API"}

@app.post("/api/users/", response_model=schemas.User)
def create_user(user: schemas.UserCreate, db: Session = Depends(get_db)):
    db_user = models.User(
        username=user.username,
        email=user.email,
        full_name=user.full_name,
        medications=user.medications
    )
    db.add(db_user)
    db.commit()
    db.refresh(db_user)
    return db_user

@app.get("/api/users/{user_id}", response_model=schemas.User)
def read_user(user_id: int, db: Session = Depends(get_db)):
    db_user = db.query(models.User).filter(models.User.id == user_id).first()
    if db_user is None:
        raise HTTPException(status_code=404, detail="User not found")
    return db_user

@app.post("/api/analyze-dish", response_model=schemas.AnalysisResult)
def analyze_dish(request: schemas.DishAnalysisRequest, db: Session = Depends(get_db)):
    user = db.query(models.User).filter(models.User.id == request.user_id).first()
    if not user:
        # Create a temporary user if not found for demo purposes
        user_meds = ["Metformin", "Atorvastatin"]
    else:
        user_meds = user.medications
        
    # Use mock AI service for now
    result = mock_ai.analyze_dish_interaction(request.dish_name, user_meds)
    
    # Log scan
    scan = models.ScanHistory(
        user_id=request.user_id if user else None,
        dish_name=request.dish_name,
        ingredients=result.ingredients,
        risk_level=result.risk_level,
        interaction_score=result.risk_score
    )
    db.add(scan)
    db.commit()
    
    return result

@app.post("/api/ocr/upload")
async def upload_image(file: UploadFile = File(...)):
    # Save file temporarily
    file_location = f"temp_{file.filename}"
    with open(file_location, "wb+") as file_object:
        shutil.copyfileobj(file.file, file_object)
    
    # Process with mock OCR
    detected_dishes = mock_ai.extract_dishes_from_image(file_location)
    
    # Clean up
    os.remove(file_location)
    
    return {"filename": file.filename, "detected_dishes": detected_dishes}

@app.post("/api/meal-plan/generate", response_model=schemas.WeeklyMealPlan)
def generate_meal_plan(request: schemas.MealPlanRequest, db: Session = Depends(get_db)):
    user = db.query(models.User).filter(models.User.id == request.user_id).first()
    user_meds = user.medications if user else ["Metformin"]
    
    return mock_ai.generate_weekly_plan(request.user_id, user_meds)
