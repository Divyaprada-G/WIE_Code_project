import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

const OCRUpload = () => {
    const [file, setFile] = useState(null);
    const [preview, setPreview] = useState(null);
    const [detectedDishes, setDetectedDishes] = useState([]);
    const [uploading, setUploading] = useState(false);
    const navigate = useNavigate();

    const handleFileChange = (e) => {
        const selectedFile = e.target.files[0];
        if (selectedFile) {
            setFile(selectedFile);
            setPreview(URL.createObjectURL(selectedFile));
        }
    };

    const handleUpload = async () => {
        if (!file) return;
        setUploading(true);
        const formData = new FormData();
        formData.append('file', file);

        try {
            const response = await axios.post('http://localhost:8000/api/ocr/upload', formData, {
                headers: { 'Content-Type': 'multipart/form-data' }
            });
            setDetectedDishes(response.data.detected_dishes);
        } catch (error) {
            console.error("Upload failed:", error);
            alert("Upload failed.");
        } finally {
            setUploading(false);
        }
    };

    const analyzeDish = (dish) => {
        navigate('/analyze', { state: { dishName: dish } }); // Or directly analyze
        // For now, let's just navigate to analyze page with pre-filled dish
        // Ideally we would call the analyze API directly
    };

    return (
        <div className="flex h-screen bg-background-light dark:bg-background-dark text-slate-300">
            <aside className="w-20 flex flex-col items-center justify-between p-4 bg-slate-900 border-r border-slate-800">
                <div className="flex flex-col items-center space-y-8">
                    <a href="/" className="p-2"><span className="material-icons text-primary">home</span></a>
                </div>
            </aside>

            <main className="flex-1 flex flex-col p-8 overflow-y-auto">
                <header className="flex justify-between items-center mb-8">
                    <h1 className="text-2xl font-bold text-white">DietRx Guard OCR</h1>
                </header>

                <div className="flex-1 flex flex-col items-center">
                    <div className="text-center max-w-2xl mx-auto mb-10">
                        <h2 className="text-4xl font-bold text-white mb-3">Upload Your Menu or Food Photo</h2>
                        <p className="text-slate-400">Our AI will scan the image and list the detected food items for an interaction check.</p>
                    </div>

                    <div className="w-full max-w-3xl p-8 mb-12 rounded-2xl border-2 border-dashed border-green-500/50 bg-green-500/5">
                        <div className="flex flex-col items-center justify-center text-center space-y-6">
                            <div className="w-16 h-16 rounded-full bg-green-500/10 flex items-center justify-center">
                                <span className="material-icons text-green-400 text-4xl">cloud_upload</span>
                            </div>
                            <div className="text-white">
                                <p className="font-semibold text-lg">Click to browse your files</p>
                                <input type="file" onChange={handleFileChange} className="mt-4" accept="image/*" />
                            </div>
                            {file && (
                                <button
                                    onClick={handleUpload}
                                    disabled={uploading}
                                    className="px-6 py-3 font-semibold rounded-lg bg-slate-700 text-white hover:bg-slate-600 transition duration-300"
                                >
                                    {uploading ? 'Scanning...' : 'Upload & Scan'}
                                </button>
                            )}
                        </div>
                    </div>

                    <div className="w-full max-w-6xl grid grid-cols-1 lg:grid-cols-2 gap-8">
                        {preview && (
                            <div className="bg-slate-800/50 p-6 rounded-2xl border border-slate-700">
                                <h3 className="text-xl font-semibold text-white mb-4">Preview</h3>
                                <div className="bg-slate-700/50 p-4 rounded-lg">
                                    <img src={preview} alt="Preview" className="rounded-md w-full h-auto object-cover" />
                                </div>
                            </div>
                        )}

                        {detectedDishes.length > 0 && (
                            <div className="bg-slate-800/50 p-6 rounded-2xl border border-slate-700">
                                <h3 className="text-xl font-semibold text-white mb-4">Auto-Detected Dish Names</h3>
                                <div className="space-y-3">
                                    {detectedDishes.map((dish, idx) => (
                                        <div key={idx} className="flex justify-between items-center p-4 rounded-lg bg-slate-900/50 text-slate-300 border border-slate-700">
                                            <span>{dish}</span>
                                            <button
                                                onClick={() => analyzeDish(dish)}
                                                className="text-primary hover:underline text-sm"
                                            >
                                                Analyze
                                            </button>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        )}
                    </div>
                </div>
            </main>
        </div>
    );
};

export default OCRUpload;
