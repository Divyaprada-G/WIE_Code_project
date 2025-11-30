from .. import schemas
import random

def analyze_dish_interaction(dish_name: str, medications: list) -> schemas.AnalysisResult:
    # Mock logic based on dish name
    dish_lower = dish_name.lower()
    
    ingredients = []
    risks = []
    alternatives = []
    risk_score = 0.0
    risk_level = "Low"
    summary = "No significant interactions found."
    
    if "palak" in dish_lower or "spinach" in dish_lower:
        ingredients = ["Spinach", "Paneer", "Spices", "Cream"]
        if any("warfarin" in m.lower() for m in medications):
            risks.append(schemas.IngredientRisk(
                ingredient="Spinach",
                risk_level="High",
                description="High Vitamin K content interferes with Warfarin anticoagulation.",
                related_medication="Warfarin"
            ))
            risk_score = 0.85
            risk_level = "High"
            summary = "High risk detected due to Vitamin K interaction with Warfarin."
            alternatives = [
                schemas.AlternativeDish(name="Kadhai Paneer", description="Lower Vitamin K, similar taste profile."),
                schemas.AlternativeDish(name="Paneer Tikka", description="Grilled option, safe for Warfarin users.")
            ]
            
    elif "curd" in dish_lower or "yogurt" in dish_lower:
        ingredients = ["Curd", "Rice", "Salt"]
        if any("antibiotic" in m.lower() or "cipro" in m.lower() for m in medications):
            risks.append(schemas.IngredientRisk(
                ingredient="Curd (Calcium)",
                risk_level="Moderate",
                description="Calcium binds to antibiotics reducing absorption.",
                related_medication="Antibiotics"
            ))
            risk_score = 0.6
            risk_level = "Moderate"
            summary = "Moderate risk. Separate dairy from antibiotics by 2 hours."
            alternatives = [
                schemas.AlternativeDish(name="Lemon Rice", description="Dairy-free alternative."),
                schemas.AlternativeDish(name="Jeera Rice", description="Safe and easy to digest.")
            ]
    
    else:
        ingredients = ["Rice", "Lentils", "Vegetables", "Spices"]
        risk_level = "Low"
        risk_score = 0.1
        summary = "This dish appears safe with your current medications."
        alternatives = []

    # Default fallback if no specific logic matched but we want to show something
    if not ingredients:
        ingredients = ["Main Ingredient", "Spices", "Oil", "Onion"]
        
    return schemas.AnalysisResult(
        dish_name=dish_name,
        risk_score=risk_score,
        risk_level=risk_level,
        ingredients=ingredients,
        risks=risks,
        alternatives=alternatives,
        summary=summary
    )

def extract_dishes_from_image(image_path: str) -> list:
    # Mock OCR results
    return ["Palak Paneer", "Butter Naan", "Jeera Rice", "Dal Makhani"]

def generate_weekly_plan(user_id: int, medications: list) -> schemas.WeeklyMealPlan:
    days = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"]
    daily_plans = []
    
    for day in days:
        meals = [
            schemas.MealPlanItem(
                meal_type="Breakfast",
                dish_name="Poha",
                medication_timing="Take Metformin 30 mins after meal"
            ),
            schemas.MealPlanItem(
                meal_type="Lunch",
                dish_name="Dal Tadka & Rice",
                medication_timing="Safe to take meds"
            ),
            schemas.MealPlanItem(
                meal_type="Dinner",
                dish_name="Mixed Vegetable Curry",
                medication_timing="Take Statin at bedtime"
            )
        ]
        daily_plans.append(schemas.DailyPlan(day=day, meals=meals))
        
    return schemas.WeeklyMealPlan(user_id=user_id, plan=daily_plans)
