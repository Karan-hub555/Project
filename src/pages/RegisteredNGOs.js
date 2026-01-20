import React, { useState } from 'react';
import Header from '../components/Header';
import Sidebar from '../components/Sidebar';
import Footer from '../components/Footer';
import { useNGORegistry } from '../context/NGOContext';

const RegisteredNGOs = () => {
    const [sidebarOpen, setSidebarOpen] = useState(false);
    const { ngos } = useNGORegistry();

    return (
        <div className="min-h-screen bg-government-light flex flex-col">
            <Header />
            <div className="flex flex-1">
                <Sidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />
                <main className="flex-1 flex items-center justify-center p-6">
                    <div className="w-full max-w-md space-y-8">
                        <div className="lg:hidden mb-4">
                            <button
                                onClick={() => setSidebarOpen(true)}
                                className="gov-button gov-button-secondary"
                            >
                                ☰ Menu
                            </button>
                        </div>
                        <div className="text-center">
                            <div className="mx-auto h-16 w-16 bg-government-blue rounded-full flex items-center justify-center">
                                <span className="text-2xl text-white">📋</span>
                            </div>
                            <h2 className="mt-6 text-3xl font-bold text-government-dark">
                                Registered NGOs
                            </h2>
                            <p className="mt-2 text-sm text-secondary-600">
                                View all NGOs onboarded to the MRV system
                            </p>
                        </div>
                        <ul className="space-y-4">
                            {ngos.map((ngo, index) => (
                                <li key={index} className="p-4 border border-secondary-300 rounded-md bg-white">
                                    <div className="font-medium text-government-dark">{ngo.name}</div>
                                    <div className="text-sm text-secondary-600">{ngo.email}</div>
                                </li>
                            ))}
                        </ul>
                    </div>
                </main>
            </div>
            <Footer />
        </div>
    );
};

export default RegisteredNGOs;
