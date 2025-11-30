import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';

const DishAnalyzer = () => {
    const [dishName, setDishName] = useState('Palak Paneer');
    const [loading, setLoading] = useState(false);
    const navigate = useNavigate();

    const handleAnalyze = async () => {
        setLoading(true);
        try {
            // In a real app, user_id would come from auth context
            const response = await axios.post('http://localhost:8000/api/analyze-dish', {
                dish_name: dishName,
                user_id: 1
            });

            navigate('/results', { state: { result: response.data } });
        } catch (error) {
            console.error("Analysis failed:", error);
            alert("Analysis failed. Please ensure the backend is running.");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="flex h-screen bg-background-light dark:bg-background-dark text-gray-300">
            {/* Sidebar */}
            <aside className="w-20 bg-surface-light dark:bg-slate-900 flex flex-col items-center justify-between p-4 border-r border-border-light dark:border-slate-800">
                <div className="flex flex-col items-center space-y-8">
                    <div className="p-2.5 rounded-lg bg-primary">
                        <span className="material-icons text-white">shield</span>
                    </div>
                    <nav className="flex flex-col items-center space-y-6">
                        <a href="/" className="p-3 rounded-lg text-gray-400 hover:text-white"><span className="material-icons">home</span></a>
                        <a href="#" className="p-3 rounded-lg bg-primary/20 text-primary"><span className="material-icons">restaurant_menu</span></a>
                    </nav>
                </div>
            </aside>

            <main className="flex-1 p-8 lg:p-12 overflow-y-auto relative">
                <div className="max-w-7xl mx-auto">
                    <header className="mb-12">
                        <h1 className="text-4xl lg:text-5xl font-bold text-gray-800 dark:text-white">Dish Interaction Analyzer</h1>
                        <p className="mt-2 text-lg text-gray-500 dark:text-gray-400">Enter an Indian dish to check for potential interactions with your medication list.</p>
                    </header>

                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                        <div className="lg:col-span-2">
                            <div className="bg-slate-800/50 backdrop-blur-md p-8 rounded-lg shadow-lg space-y-8 border border-slate-700">
                                <div>
                                    <label className="block text-sm font-medium text-gray-400 mb-2" htmlFor="dish-input">Input: Enter any Indian dish</label>
                                    <input
                                        className="w-full bg-slate-900 border border-slate-700 rounded-lg px-4 py-3 text-white placeholder-gray-500 focus:ring-2 focus:ring-primary focus:border-primary transition duration-200"
                                        id="dish-input"
                                        type="text"
                                        value={dishName}
                                        onChange={(e) => setDishName(e.target.value)}
                                    />
                                </div>

                                <div>
                                    <h3 className="text-sm font-medium text-gray-400 mb-3">Detected Ingredients (Preview)</h3>
                                    <div className="flex flex-wrap gap-3">
                                        {['Paneer', 'Spinach', 'Tomato', 'Garam Masala', 'Onion', 'Garlic'].map((item) => (
                                            <span key={item} className="bg-slate-700 text-gray-300 text-sm font-medium px-4 py-2 rounded-full">{item}</span>
                                        ))}
                                    </div>
                                </div>

                                <button
                                    onClick={handleAnalyze}
                                    disabled={loading}
                                    className="w-full bg-primary text-white font-bold py-4 rounded-lg shadow-[0_0_20px_rgba(16,185,129,0.5)] hover:bg-emerald-500 transition-all duration-300 transform hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed"
                                >
                                    {loading ? 'Analyzing...' : 'Analyze Interaction'}
                                </button>
                            </div>
                        </div>

                        <div className="lg:col-span-1">
                            <div className="bg-slate-800/50 backdrop-blur-md p-6 rounded-lg shadow-lg h-full flex flex-col border border-slate-700">
                                <div className="flex items-center mb-6">
                                    <img alt="User avatar" className="w-12 h-12 rounded-full mr-4 border-2 border-gray-500" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBQLIvt_vvXEt1i6SyN75OuPoBjFaiCZlpHl8lARrYN5KfNGG-JeLJNQwpCtDIffxvzu15IMUMQvc4RDX8XZF0KrUFe3C1W1FpICifeS20cEpFa5T2BFaa3m3vmce4dCA9IH8TLWwUTzDZn8myYksYZYIPel3Honu0wvZqN1zGhOk5PRMqR9M1_qvWuoVMgxmwEB69TsxBjA6oF8FtDFBzXxq0nvpLaJ3elS53Au8xYJjnMo7m3bBcUzjmpzgE-B204KeOtqmmdQUAG" />
                                    <div>
                                        <h4 className="font-semibold text-lg text-white">Priya Sharma</h4>
                                        <p className="text-sm text-gray-400">My Medications</p>
                                    </div>
                                </div>
                                <ul className="space-y-4 flex-grow">
                                    {['Metformin', 'Aspirin', 'Lisinopril', 'Atorvastatin', 'Amlodipine'].map((med) => (
                                        <li key={med} className="flex items-center text-gray-300">
                                            <span className="material-icons text-primary text-xl mr-3">medication</span>
                                            {med}
                                        </li>
                                    ))}
                                </ul>
                                <button className="w-full mt-6 bg-slate-700 text-gray-300 font-semibold py-3 px-4 rounded-lg hover:bg-slate-600 transition-colors duration-200 flex items-center justify-center">
                                    <span className="material-icons text-xl mr-2">edit</span>
                                    Manage Medications
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            </main>
        </div>
    );
};

export default DishAnalyzer;
