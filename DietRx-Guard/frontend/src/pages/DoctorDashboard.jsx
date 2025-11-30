import React from 'react';

const DoctorDashboard = () => {
    return (
        <div className="flex h-screen bg-background-light dark:bg-background-dark text-gray-200">
            <aside className="w-20 flex flex-col items-center justify-between p-4 bg-slate-900 border-r border-slate-800">
                <div className="flex flex-col items-center space-y-8">
                    <div className="p-2.5 bg-primary/20 rounded-lg">
                        <span className="material-icons text-primary text-3xl">shield</span>
                    </div>
                    <nav className="flex flex-col items-center space-y-6">
                        <a href="/" className="p-3 rounded-lg text-gray-400 hover:bg-slate-800"><span className="material-icons">home</span></a>
                        <a href="#" className="p-3 rounded-lg bg-primary/20 text-primary"><span className="material-icons">dashboard</span></a>
                    </nav>
                </div>
            </aside>

            <main className="flex-1 p-8 overflow-y-auto">
                <div className="max-w-7xl mx-auto">
                    <header className="flex justify-between items-center mb-8">
                        <div>
                            <h1 className="text-3xl font-bold text-white">Doctor Dashboard</h1>
                            <p className="text-gray-400 mt-1">Welcome back, Dr. Sharma. Here's an overview of patient activity.</p>
                        </div>
                        <button className="bg-primary text-gray-900 font-semibold py-2 px-5 rounded-lg flex items-center gap-2 hover:bg-opacity-90 transition-colors">
                            <span className="material-icons">download</span>
                            Export Report
                        </button>
                    </header>

                    <div className="mb-8 p-6 rounded-lg bg-slate-800/50 border border-slate-700 backdrop-blur-md">
                        <table className="w-full text-left">
                            <thead>
                                <tr className="border-b border-slate-700">
                                    <th className="py-3 px-4 font-semibold text-gray-400">Patient Name</th>
                                    <th className="py-3 px-4 font-semibold text-gray-400">Patient ID</th>
                                    <th className="py-3 px-4 font-semibold text-gray-400">Last Scan</th>
                                    <th className="py-3 px-4 font-semibold text-gray-400">Risk Status</th>
                                    <th className="py-3 px-4 font-semibold text-gray-400">Actions</th>
                                </tr>
                            </thead>
                            <tbody>
                                <tr className="border-b border-slate-700/50">
                                    <td className="py-4 px-4 text-white">Rohan Verma</td>
                                    <td className="py-4 px-4 text-gray-400">PID-84321</td>
                                    <td className="py-4 px-4 text-gray-400">Today, 1:15 PM</td>
                                    <td className="py-4 px-4">
                                        <span className="flex items-center gap-2 text-red-500 bg-red-500/10 px-3 py-1 rounded-full text-sm font-medium">
                                            <span className="h-2 w-2 rounded-full bg-red-500"></span> High
                                        </span>
                                    </td>
                                    <td className="py-4 px-4"><a href="#" className="text-primary hover:underline">View Details</a></td>
                                </tr>
                                <tr className="border-b border-slate-700/50">
                                    <td className="py-4 px-4 text-white">Priya Singh</td>
                                    <td className="py-4 px-4 text-gray-400">PID-76543</td>
                                    <td className="py-4 px-4 text-gray-400">Yesterday, 9:30 AM</td>
                                    <td className="py-4 px-4">
                                        <span className="flex items-center gap-2 text-green-500 bg-green-500/10 px-3 py-1 rounded-full text-sm font-medium">
                                            <span className="h-2 w-2 rounded-full bg-green-500"></span> Low
                                        </span>
                                    </td>
                                    <td className="py-4 px-4"><a href="#" className="text-primary hover:underline">View Details</a></td>
                                </tr>
                            </tbody>
                        </table>
                    </div>
                </div>
            </main>
        </div>
    );
};

export default DoctorDashboard;
