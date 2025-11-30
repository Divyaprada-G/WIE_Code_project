import React, { useEffect, useState } from 'react';
import axios from 'axios';

const MealPlanner = () => {
    const [plan, setPlan] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchPlan = async () => {
            try {
                const response = await axios.post('http://localhost:8000/api/meal-plan/generate', {
                    user_id: 1,
                    days: 7
                });
                setPlan(response.data);
            } catch (error) {
                console.error("Failed to fetch meal plan", error);
            } finally {
                setLoading(false);
            }
        };
        fetchPlan();
    }, []);

    if (loading) return <div className="p-8 text-white">Generating your personalized meal plan...</div>;

    return (
        <div className="flex h-screen bg-background-light dark:bg-background-dark text-gray-200">
            <aside className="w-20 bg-slate-900 border-r border-slate-800 flex flex-col items-center py-6">
                <a href="/" className="text-primary mb-8"><span className="material-icons text-4xl">shield</span></a>
            </aside>

            <main className="flex-1 p-8 overflow-y-auto">
                <div className="flex justify-between items-start mb-8">
                    <div>
                        <h1 className="text-4xl font-bold text-white">Your 7-Day Meal Plan</h1>
                        <p className="text-gray-400 mt-2">AI-generated plan to align with your medication schedule</p>
                    </div>
                    <button className="bg-primary text-gray-900 font-bold py-3 px-6 rounded-lg flex items-center gap-2 hover:opacity-90 transition-opacity">
                        <span className="material-icons">download</span>
                        Download PDF
                    </button>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
                    {plan && plan.plan.map((dayPlan, idx) => (
                        <div key={idx} className="bg-slate-800/50 p-4 rounded-xl border border-slate-700">
                            <h2 className="text-xl font-bold text-primary mb-4">{dayPlan.day}</h2>
                            <div className="space-y-4">
                                {dayPlan.meals.map((meal, mIdx) => (
                                    <div key={mIdx} className="bg-slate-900/50 p-3 rounded-lg">
                                        <p className="text-xs text-gray-400 uppercase tracking-wider mb-1">{meal.meal_type}</p>
                                        <h3 className="font-semibold text-white mb-1">{meal.dish_name}</h3>
                                        <p className="text-xs text-yellow-400 flex items-center gap-1">
                                            <span className="material-icons text-xs">schedule</span>
                                            {meal.medication_timing}
                                        </p>
                                    </div>
                                ))}
                            </div>
                        </div>
                    ))}
                </div>
            </main>
        </div>
    );
};

export default MealPlanner;
