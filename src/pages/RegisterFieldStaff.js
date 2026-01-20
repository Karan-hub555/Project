import React, { useState } from 'react';
import Header from '../components/Header';
import Sidebar from '../components/Sidebar';
import Footer from '../components/Footer';

const RegisterFieldStaff = () => {
    const [sidebarOpen, setSidebarOpen] = useState(false);
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [registered, setRegistered] = useState(false);

    const handleRegister = () => {
        setTimeout(() => {
            setRegistered(true);
        }, 1000);
    };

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
                                <span className="text-2xl text-white">☘</span>
                            </div>
                            <h2 className="mt-6 text-3xl font-bold text-government-dark">
                                Register Field Staff
                            </h2>
                            <p className="mt-2 text-sm text-secondary-600">
                                Add new field staff to your NGO
                            </p>
                        </div>

                        <div className="space-y-4">
                            <input
                                type="text"
                                placeholder="Staff Name"
                                value={name}
                                onChange={(e) => setName(e.target.value)}
                                className="w-full p-3 border border-secondary-300 rounded-md"
                            />
                            <input
                                type="email"
                                placeholder="Staff Email"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                className="w-full p-3 border border-secondary-300 rounded-md"
                            />
                            <button
                                onClick={handleRegister}
                                className="w-full gov-button gov-button-primary"
                            >
                                Register Staff
                            </button>
                            {registered && (
                                <p className="text-green-600 text-sm text-center">
                                    Field staff registered successfully!
                                </p>
                            )}
                        </div>
                    </div>
                </main>
            </div>

            <Footer />
        </div>
    );
};

export default RegisterFieldStaff;
