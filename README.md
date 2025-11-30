# DietRx Guard - AI-Powered Indian Food–Medicine Interaction Checker

## 🎉 Project Status: RUNNING!

**Backend API**: ✅ Running on http://localhost:8000  
**Frontend App**: ✅ Running on http://localhost:5173

## 📋 What's Been Built

### Backend (FastAPI)
- ✅ RESTful API with FastAPI
- ✅ SQLite database with SQLAlchemy ORM
- ✅ Mock AI service for dish analysis (no API keys required)
- ✅ User management endpoints
- ✅ Dish analysis endpoint (`/api/analyze-dish`)
- ✅ OCR upload endpoint (`/api/ocr/upload`)
- ✅ 7-day meal planner endpoint (`/api/meal-plan/generate`)
- ✅ Indian food knowledge base (JSON)
- ✅ Medication interaction database (JSON)
- ✅ CORS enabled for frontend communication

### Frontend (React + Vite + Tailwind CSS)
- ✅ Landing page with animations and floating food icons
- ✅ Dish Analyzer page with input form and medication list
- ✅ OCR Upload page with file upload functionality
- ✅ Results page with risk visualization
- ✅ 7-Day Meal Planner with calendar view
- ✅ Doctor Dashboard with patient table
- ✅ React Router for navigation
- ✅ Axios for API calls
- ✅ Material Icons integration
- ✅ Dark theme with glassmorphism effects

## 🚀 How to Run

### Backend
```bash
cd backend
python -m uvicorn app.main:app --reload --port 8000
```

### Frontend
```bash
cd frontend
npm run dev
```

Then open http://localhost:5173 in your browser.

## 🎯 Features Demonstrated

### 1. **Dish Analysis**
- Enter any Indian dish name (e.g., "Palak Paneer")
- System detects ingredients
- Analyzes interactions with medications
- Provides risk score (Low/Moderate/High)
- Suggests safe alternatives

### 2. **OCR Menu Scanning**
- Upload restaurant menu or food photos
- AI extracts dish names
- Analyze multiple dishes at once

### 3. **7-Day Meal Planner**
- AI-generated weekly meal plan
- Aligned with medication schedule
- Timing recommendations for each meal

### 4. **Doctor Dashboard**
- View patient analysis history
- Risk status tracking
- Export reports

## 📊 Sample Data

### Pre-configured Medications
- Metformin
- Atorvastatin
- Aspirin
- Lisinopril
- Amlodipine

### Sample Dishes in Database
- Palak Paneer (High Vitamin K - interacts with Warfarin)
- Butter Chicken (High fat)
- Curd Rice (Calcium - interacts with antibiotics)
- Dal Tadka (Safe for most medications)
- Chole Bhature (High fat and carbs)

## 🔧 Technical Stack

**Backend:**
- FastAPI 0.109.0
- SQLAlchemy 2.0.25
- Pydantic 2.5.3
- Uvicorn 0.27.0

**Frontend:**
- React 18
- Vite 7.2.4
- Tailwind CSS 4.0
- React Router DOM
- Axios
- Framer Motion

## 🎨 Design Features

- **Dark Mode**: Sleek dark theme throughout
- **Glassmorphism**: Modern frosted glass effects
- **Animations**: Smooth transitions and floating elements
- **Responsive**: Mobile-friendly design
- **Material Icons**: Google Material Design icons
- **Custom Fonts**: Roboto, Poppins, Sora

## 🔍 API Endpoints

```
GET  /                          - Welcome message
POST /api/users/                - Create user
GET  /api/users/{user_id}       - Get user details
POST /api/analyze-dish          - Analyze dish for interactions
POST /api/ocr/upload            - Upload and scan menu image
POST /api/meal-plan/generate    - Generate 7-day meal plan
```

## 📝 Next Steps (Optional Enhancements)

1. **Add OpenAI Integration**: Replace mock AI with real GPT-4 API
2. **Add Tesseract OCR**: Implement real image text extraction
3. **User Authentication**: Add login/signup functionality
4. **Database Migration**: Move from SQLite to PostgreSQL
5. **Expand Food Database**: Add 500+ Indian dishes
6. **PDF Export**: Generate downloadable reports
7. **Email Notifications**: Alert doctors of high-risk interactions
8. **Mobile App**: React Native version

## 🐛 Known Issues

- API calls from frontend may need CORS verification
- OCR currently returns mock data (Tesseract not installed)
- AI analysis uses rule-based logic instead of GPT-4

## 📄 License

This is a demonstration project for educational purposes.

## 👨‍💻 Developer Notes

The application uses a mock AI service to demonstrate functionality without requiring API keys. To integrate real AI:

1. Get OpenAI API key
2. Update `backend/app/services/ai_parser.py`
3. Install `openai` package
4. Configure environment variables

---

**Built with ❤️ for Indian healthcare**
