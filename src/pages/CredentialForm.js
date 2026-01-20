import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const credentials = {
    'field-worker': { email: 'staff@example.com', password: 'field123' },
    'ngo': { email: 'oceanroots@example.com', password: 'ngo123' },
    'nccr-admin': { email: 'admin@example.com', password: 'admin123' }
};

const CredentialForm = () => {
    const { roleId } = useParams();
    const navigate = useNavigate();
    const { login } = useAuth();

    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const [isLoading, setIsLoading] = useState(false);

    const handleSubmit = () => {
        setIsLoading(true);
        setTimeout(() => {
            const valid = credentials[roleId];
            if (valid && email === valid.email && password === valid.password) {
                login({
                    id: '1',
                    name: roleId,
                    role: roleId,
                    email,
                    loginTime: new Date().toISOString()
                });
                navigate('/dashboard');
            } else {
                setError('Invalid credentials');
            }
            setIsLoading(false);
        }, 1000);
    };

    return (
        <div className="min-h-screen bg-government-light flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8">
            <div className="max-w-md w-full space-y-8">
                <div className="text-center">
                    <div className="mx-auto h-16 w-16 bg-government-blue rounded-full flex items-center justify-center">
                        <span className="text-2xl text-white">🔐</span>
                    </div>
                    <h2 className="mt-6 text-3xl font-bold text-government-dark">
                        Login as {roleId.replace('-', ' ')}
                    </h2>
                    <p className="mt-2 text-sm text-secondary-600">
                        Enter your credentials to access the dashboard
                    </p>
                </div>

                <div className="space-y-4">
                    <input
                        type="email"
                        placeholder="Email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className="w-full p-3 border border-secondary-300 rounded-md"
                    />
                    <input
                        type="password"
                        placeholder="Password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        className="w-full p-3 border border-secondary-300 rounded-md"
                    />

                    {error && <p className="text-red-600 text-sm">{error}</p>}

                    <button
                        onClick={handleSubmit}
                        disabled={isLoading}
                        className={`w-full gov-button gov-button-primary ${
                            isLoading ? 'opacity-50 cursor-not-allowed' : ''
                        }`}
                    >
                        {isLoading ? 'Authenticating...' : 'Login'}
                    </button>
                </div>

                {/*<div className="text-center">*/}
                {/*    <p className="text-xs text-secondary-500">*/}
                {/*        Demo credentials only. No real authentication.*/}
                {/*    </p>*/}
                {/*</div>*/}
            </div>
        </div>
    );
};

export default CredentialForm;
