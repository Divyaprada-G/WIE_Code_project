from pydantic import BaseModel
from typing import List, Optional, Dict, Any
from datetime import datetime

class MedicationBase(BaseModel):
    name: str

class UserBase(BaseModel):
    username: str
    email: str
    full_name: str
    medications: List[str] = []

class UserCreate(UserBase):
    pass

class User(UserBase):
    id: int
    class Config:
        from_attributes = True

class DishAnalysisRequest(BaseModel):
    dish_name: str
    user_id: int

class IngredientRisk(BaseModel):
    ingredient: str
    risk_level: str # Low, Moderate, High
    description: str
    related_medication: Optional[str] = None

class AlternativeDish(BaseModel):
    name: str
    description: str
    image_url: Optional[str] = None

class AnalysisResult(BaseModel):
    dish_name: str
    risk_score: float
    risk_level: str
    ingredients: List[str]
    risks: List[IngredientRisk]
    alternatives: List[AlternativeDish]
    summary: str

class MealPlanRequest(BaseModel):
    user_id: int
    days: int = 7

class MealPlanItem(BaseModel):
    meal_type: str # Breakfast, Lunch, Dinner, Snack
    dish_name: str
    image_url: Optional[str] = None
    medication_timing: str

class DailyPlan(BaseModel):
    day: str
    meals: List[MealPlanItem]

class WeeklyMealPlan(BaseModel):
    user_id: int
    plan: List[DailyPlan]
