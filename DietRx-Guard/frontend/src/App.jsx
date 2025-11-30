import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import LandingPage from './pages/LandingPage';
import DishAnalyzer from './pages/DishAnalyzer';
import OCRUpload from './pages/OCRUpload';
import ResultsPage from './pages/ResultsPage';
import MealPlanner from './pages/MealPlanner';
import DoctorDashboard from './pages/DoctorDashboard';

function App() {
  return (
    <Router>
      <div className="min-h-screen bg-background-light dark:bg-background-dark text-slate-800 dark:text-slate-200 font-display">
        <Routes>
          <Route path="/" element={<LandingPage />} />
          <Route path="/analyze" element={<DishAnalyzer />} />
          <Route path="/upload" element={<OCRUpload />} />
          <Route path="/results" element={<ResultsPage />} />
          <Route path="/meal-plan" element={<MealPlanner />} />
          <Route path="/doctor" element={<DoctorDashboard />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
