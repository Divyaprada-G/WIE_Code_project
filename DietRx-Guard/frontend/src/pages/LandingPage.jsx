import React from 'react';
import { Link } from 'react-router-dom';

const LandingPage = () => {
    return (
        <div className="relative min-h-screen w-full font-display bg-background-light dark:bg-background-dark text-slate-800 dark:text-slate-200 antialiased overflow-x-hidden">
            <div className="absolute inset-0 z-0 overflow-hidden">
                <div className="absolute top-0 -left-1/4 w-1/2 h-1/2 bg-cyan-400/20 dark:bg-cyan-500/10 rounded-full blur-3xl opacity-50"></div>
                <div className="absolute bottom-0 -right-1/4 w-1/2 h-1/2 bg-primary/20 dark:bg-primary/10 rounded-full blur-3xl opacity-50"></div>
            </div>
            <div className="absolute inset-0 z-0 opacity-50 dark:opacity-30">
                <img alt="Palak Paneer icon" className="absolute top-1/4 left-[10%] w-20 h-20 animate-float-delay-0" src="https://lh3.googleusercontent.com/aida-public/AB6AXuA7day8-4jLD3G6qonZtUm9xifJm66ivIAEkj3Wq-VW5PxzeAJqx7-6aTlOx2bftToHq6jACXgQDUO1IBYtUsqCf9tYO12iSwxqSh9uVxZ4KPG_YOaMFOzj0GSs3Yq9fn6Rsd-6TGBDLFQm1uoR3GmRvkEHtwa5r8oEpcHft2DPpq0QLKp13tx8voYvUmEtu3wnwsL7bsSGnv8LvhKlPSFAFR6LGmREwplnDvkg6dQBW0Ebc2z0vCIrwU-H0eezJf2U9Fcqe-SdgArk" />
                <img alt="Idli icon" className="absolute top-1/2 right-[15%] w-16 h-16 animate-float-delay-2" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCh5XU8HWrs40OOxQtzNI7A9aMrEPtL7jwlC8p04FaueULuPnRJZUUlcPEn7QXXZRy0kgWYCce3yTThDZCMvP1r2oghybp_LULCXv_oQhHg62D7ue-M_Z7-Yr1vgOQ_9pmqEqTEdcIJZhU2pX41pT5efgkqlZgfr75DSx-44WCHjskvkgNEBOCCYEw2gMb0Jz0nFVCOoDYOim2z66ilDlbxKMvvWzhuceyP3vYOrT_O1k1PLHcY5x111heIkmQS9LXSCk1hT0u0wAos" />
                <img alt="Biryani icon" className="absolute bottom-[20%] left-[25%] w-24 h-24 animate-float-delay-4" src="https://lh3.googleusercontent.com/aida-public/AB6AXuB0MHAfig3yv0JhIlBDUDDfUzAvXc-DJWjEhCMMC66pECRiRdnjZK5pzEaXnYkxS1TLRx0CeDcVNlBoCNNvXx0_Ztssdvb9Jd3tdPNEyZp4HPjy-qJ0cdd1OEw_zsfaCMWnj7Fb9i1tZHCs0C-0KvnWDODQOw1oZ5vSa9bTMje3CkFJDyFQLMKm6XECaDSSYFJ005PcQapDV7-bQ1nEzG6AK_QyWtLA7LdtUD-Nq1I90vFW5cgaal2WytcNJ110PxNJVNkXSQ6xfKFN" />
                <img alt="Butter Chicken icon" className="absolute top-[60%] right-[5%] w-20 h-20 animate-float-delay-1" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBan3b9QnSB7KPdygnYhQmScxPW8klhbA0AYboJP7IFQoxxtFL6MKluPv8I1gN9bFgB9W9lKIvayS1bjNyqiISWuxG-jrethV1dFDCjZ0sUF9npZOqrfFcOHdADxhLSmfKdhqs0MdaMEbHe2kWbFnadoyIxdctpvfb0KxqxK6jaBcAXuneEOEg5i-qo9HQQ6K1ql66x6AeTpJ-nBsxChHK7RCJYewpn4Z6w7rg0bYyyxcSsEL9MfNZUsL27-8oeGGHfF70rvJtRO_Lx" />
                <img alt="Samosa icon" className="absolute bottom-[10%] right-[30%] w-16 h-16 animate-float-delay-3" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCqpveMciR8YOemtAbcn4rvUH3KFysCT9eqWYKaoTYKSeEOUKv7dYjhKSQj9L-M9Z_VFq18M0EL0V00_8PM_ROohXkNDCuP_nZ7r35952_DotR21ugSEe0V2bfE5TyjiZMSICBQylrMRUyn4RwVgq04kaTpiKsw9lqmqW1bEPyejttLmzLcolnCbY-KrKo22LVQVjWLZPjyF9mkWpG1b7ZVx97iWKQiwjCTIeqDMT9VGVOjkrRufTLOy4gtaWaEJrj07nhlUeXTHjxa" />
            </div>
            <div className="relative z-10 isolate">
                <header className="py-6 px-8">
                    <div className="container mx-auto flex justify-between items-center">
                        <div className="flex items-center gap-3">
                            <div className="w-10 h-10 bg-primary/20 dark:bg-primary/30 rounded-lg flex items-center justify-center">
                                <span className="material-icons text-primary text-2xl">shield</span>
                            </div>
                            <span className="text-2xl font-bold text-slate-800 dark:text-white">DietRx Guard</span>
                        </div>
                        <nav className="flex items-center gap-4">
                            <a className="px-4 py-2 text-slate-600 dark:text-slate-300 hover:text-primary transition-colors" href="#">Features</a>
                            <a className="px-4 py-2 text-slate-600 dark:text-slate-300 hover:text-primary transition-colors" href="#">About</a>
                            <a className="px-4 py-2 text-slate-600 dark:text-slate-300 hover:text-primary transition-colors" href="#">Contact</a>
                            <button className="ml-4 px-5 py-2.5 rounded-lg border border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors">Login</button>
                            <button className="px-5 py-2.5 rounded-lg bg-primary text-black font-semibold hover:bg-opacity-90 transition-all">Sign Up</button>
                        </nav>
                    </div>
                </header>
                <main className="container mx-auto pt-16 pb-24 px-8 text-center">
                    <div className="max-w-4xl mx-auto flex flex-col items-center">
                        <h1 className="text-5xl md:text-7xl font-bold bg-clip-text text-transparent bg-gradient-to-br from-slate-900 to-slate-600 dark:from-white dark:to-slate-400 mb-6">
                            DietRx Guard
                        </h1>
                        <p className="text-xl md:text-2xl text-slate-600 dark:text-slate-300 mb-12 max-w-2xl">
                            AI-Powered Indian Food–Medicine Interaction Checker
                        </p>
                        <Link to="/analyze">
                            <button className="px-10 py-4 rounded-lg bg-primary text-black font-bold text-lg shadow-glow-primary hover:scale-105 transition-transform duration-300">
                                Analyze Your Dish Now
                            </button>
                        </Link>
                        <div className="mt-20 w-full max-w-3xl">
                            <div className="relative p-1 rounded-xl bg-white/10 backdrop-blur-xl border border-white/20 shadow-2xl">
                                <div className="absolute inset-0 rounded-xl border-2 border-primary opacity-0 animate-pulse" style={{ animationDuration: '3s' }}></div>
                                <img alt="An artistic illustration of an AI scanning a plate of Indian food, with data points and connections visualized around it." className="rounded-lg w-full h-auto" src="https://lh3.googleusercontent.com/aida-public/AB6AXuAyg029A8B3I1hYXPu63LeJBrVJkbMxLhI9uJadUmwkFhA046MEwIyNnl8UzAw1IuylCzXRht7IILTx1ArD7VAkw1o_BM6ZkYdMoCU2wns1fW5JO3Asxj09aQfdT-jGCGgDVhoIIuue8OpX-wU8isNqAW8xP90BZWKElDvhKE58TdDDWJ9JsA31Wylk1rnPv5r20ZIybv5DFQpxh4cDwEdixpwOd2RnMozjO8P9SpcXqEaRm2ftgx-E9XfMw27A-ehIK2Ti87IKP57p" />
                            </div>
                        </div>
                    </div>
                </main>
            </div>
        </div>
    );
};

export default LandingPage;
