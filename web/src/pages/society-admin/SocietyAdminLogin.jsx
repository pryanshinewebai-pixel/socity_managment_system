
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Building2, Mail, Lock, Eye, EyeOff } from 'lucide-react';

import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';

function SocietyAdminLogin() {
    const navigate = useNavigate();

    const [showPassword, setShowPassword] = useState(false);
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');

    const handleLogin = (e) => {
        e.preventDefault();

        // Temporary frontend navigation.
        // Real authentication will be connected to the backend later.
        navigate('/admin/dashboard');
    };

    return (
        <div className="flex min-h-screen items-center justify-center bg-lotus-50 p-4">
            <Card className="w-full max-w-md border-lotus-100 shadow-lg">
                <CardContent className="p-8">
                    <div className="mb-8 text-center">
                        <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-lotus-100 text-lotus-700">
                            <Building2 size={30} />
                        </div>

                        <h1 className="text-2xl font-bold text-gray-900">
                            SocietyHub
                        </h1>

                        <p className="mt-2 text-sm text-gray-500">
                            Society Admin Portal
                        </p>
                    </div>

                    <div className="mb-6">
                        <h2 className="text-xl font-semibold text-gray-900">
                            Welcome Back!
                        </h2>
                        <p className="mt-1 text-sm text-gray-500">
                            Sign in to manage your society.
                        </p>
                    </div>

                    <form onSubmit={handleLogin} className="space-y-5">
                        <div>
                            <label className="mb-2 block text-sm font-medium text-gray-700">
                                Email Address
                            </label>

                            <div className="relative">
                                <Mail
                                    size={18}
                                    className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
                                />
                                <input
                                    type="email"
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    placeholder="admin@society.com"
                                    className="w-full rounded-lg border border-gray-200 py-3 pl-10 pr-3 text-sm outline-none focus:border-lotus-500 focus:ring-2 focus:ring-lotus-100"
                                    required
                                />
                            </div>
                        </div>

                        <div>
                            <label className="mb-2 block text-sm font-medium text-gray-700">
                                Password
                            </label>

                            <div className="relative">
                                <Lock
                                    size={18}
                                    className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
                                />

                                <input
                                    type={showPassword ? 'text' : 'password'}
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                    placeholder="Enter your password"
                                    className="w-full rounded-lg border border-gray-200 py-3 pl-10 pr-11 text-sm outline-none focus:border-lotus-500 focus:ring-2 focus:ring-lotus-100"
                                    required
                                />

                                <button
                                    type="button"
                                    onClick={() => setShowPassword(!showPassword)}
                                    className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400"
                                    aria-label={showPassword ? 'Hide password' : 'Show password'}
                                >
                                    {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                                </button>
                            </div>
                        </div>

                        <Button
                            type="submit"
                            className="w-full bg-lotus-700 py-3 text-white hover:bg-lotus-800"
                        >
                            Sign In
                        </Button>
                    </form>

                    <p className="mt-6 text-center text-xs text-gray-400">
                        SocietyHub · Society Administration
                    </p>
                </CardContent>
            </Card>
        </div>
    );
}

export default SocietyAdminLogin;
