import React from 'react';
import { useLocation, Link } from 'react-router-dom';

const ResultsPage = () => {
    const location = useLocation();
    const result = location.state?.result || {
        dish_name: "Palak Paneer",
        risk_score: 0.85,
        risk_level: "High",
        ingredients: ["Spinach", "Paneer", "Spices", "Cream"],
        risks: [
            {
                ingredient: "Spinach",
                risk_level: "High",
                description: "High Vitamin K content interferes with Warfarin anticoagulation.",
                related_medication: "Warfarin"
            }
        ],
        alternatives: [
            { name: "Kadhai Paneer", description: "Lower Vitamin K, similar taste profile." },
            { name: "Paneer Tikka", description: "Grilled option, safe for Warfarin users." }
        ],
        summary: "High risk detected due to Vitamin K interaction with Warfarin."
    };

    const getRiskColor = (level) => {
        switch (level.toLowerCase()) {
            case 'high': return 'text-red-500';
            case 'moderate': return 'text-yellow-500';
            default: return 'text-green-500';
        }
    };

    const getRiskBg = (level) => {
        switch (level.toLowerCase()) {
            case 'high': return 'bg-red-500';
            case 'moderate': return 'bg-yellow-500';
            default: return 'bg-green-500';
        }
    };

    return (
        <div className="flex min-h-screen bg-background-light dark:bg-background-dark text-gray-300">
            <aside className="w-20 bg-slate-900 flex flex-col items-center justify-between p-4 border-r border-slate-800">
                <div className="flex flex-col items-center space-y-8">
                    <Link to="/" className="p-2 rounded-lg bg-green-500/20 text-green-400">
                        <span className="material-icons text-3xl">health_and_safety</span>
                    </Link>
                    <nav className="flex flex-col items-center space-y-6">
                        <Link to="/analyze" className="p-2 rounded-lg text-gray-400 hover:bg-slate-800"><span className="material-icons">arrow_back</span></Link>
                    </nav>
                </div>
            </aside>

            <main className="flex-1 p-8 overflow-y-auto">
                <header className="flex justify-between items-center mb-8">
                    <div>
                        <h1 className="text-3xl font-bold text-gray-800 dark:text-white">Interaction Analysis Results: {result.dish_name}</h1>
                        <p className="text-gray-600 dark:text-gray-400 mt-1">AI-powered breakdown of your meal and medication.</p>
                    </div>
                    <div className="flex items-center space-x-4">
                        <Link to="/meal-plan" className="bg-primary text-gray-900 font-semibold py-2 px-6 rounded-lg shadow-md hover:brightness-110 transition-all">
                            View Meal Plan
                        </Link>
                    </div>
                </header>

                <div className="flex flex-col items-center mb-8">
                    <div className="relative w-48 h-48 flex items-center justify-center">
                        <svg className="absolute inset-0" viewBox="0 0 100 100">
                            <circle className="stroke-current text-slate-700" cx="50" cy="50" fill="transparent" r="45" strokeWidth="8"></circle>
                            <circle
                                className={`stroke-current ${getRiskColor(result.risk_level)}`}
                                cx="50" cy="50" fill="transparent" r="45"
                                strokeDasharray="283"
                                strokeDashoffset={283 - (283 * result.risk_score)}
                                strokeLinecap="round" strokeWidth="8"
                                transform="rotate(-90 50 50)"
                            ></circle>
                        </svg>
                        <div className="absolute flex flex-col items-center">
                            <span className="text-5xl font-bold text-white">{Math.round(result.risk_score * 100)}%</span>
                            <span className="text-sm text-gray-400">Risk Score</span>
                        </div>
                    </div>
                    <div className="mt-4">
                        <span className={`bg-opacity-20 ${getRiskBg(result.risk_level)} ${getRiskColor(result.risk_level)} font-semibold py-1 px-4 rounded-full text-sm`}>
                            {result.risk_level} Risk
                        </span>
                    </div>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                    <div className="space-y-8">
                        <div className="bg-slate-800/50 backdrop-blur-md p-6 rounded-lg border border-slate-700 shadow-lg">
                            <h2 className="text-xl font-semibold mb-6 text-white flex items-center">
                                <span className="material-icons text-green-400 mr-2">highlight</span>
                                Interaction Highlights
                            </h2>
                            <ul className="space-y-5">
                                {result.risks.length > 0 ? result.risks.map((risk, idx) => (
                                    <li key={idx} className="flex items-start">
                                        <span className="material-icons text-yellow-500 mr-4 mt-1">warning</span>
                                        <div>
                                            <h3 className="font-semibold text-white">{risk.ingredient} Interaction</h3>
                                            <p className="text-sm text-gray-400">{risk.description}</p>
                                        </div>
                                    </li>
                                )) : (
                                    <li className="flex items-start">
                                        <span className="material-icons text-green-500 mr-4 mt-1">check_circle</span>
                                        <div>
                                            <h3 className="font-semibold text-white">No Interactions</h3>
                                            <p className="text-sm text-gray-400">This dish appears safe with your current medications.</p>
                                        </div>
                                    </li>
                                )}
                            </ul>
                        </div>
                    </div>

                    <div className="bg-slate-800/50 backdrop-blur-md p-6 rounded-lg border border-slate-700 shadow-lg">
                        <h2 className="text-xl font-semibold mb-4 text-white flex items-center">
                            <span className="material-icons text-green-400 mr-2">auto_awesome</span>
                            AI-Generated Safe Alternatives
                        </h2>
                        <ul className="space-y-4 mb-4">
                            {result.alternatives.map((alt, idx) => (
                                <li key={idx} className="flex items-center space-x-4 p-2 rounded-md hover:bg-slate-700/50 transition-colors">
                                    <div className="w-12 h-12 rounded-full bg-slate-600 flex items-center justify-center text-xl">🍲</div>
                                    <div>
                                        <h3 className="font-medium text-white">{alt.name}</h3>
                                        <p className="text-sm text-gray-400">{alt.description}</p>
                                    </div>
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>
            </main>
        </div>
    );
};

export default ResultsPage;
