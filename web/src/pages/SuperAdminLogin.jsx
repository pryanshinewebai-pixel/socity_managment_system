
import { useState } from "react";

function SuperAdminLogin() {
    const [showPassword, setShowPassword] = useState(false);

    return (
        <div className="min-h-screen bg-lotus-50 flex items-center justify-center p-4">

            <div className="w-full max-w-md bg-white rounded-2xl shadow-xl border border-lotus-200 p-8">

                {/* Branding */}
                <div className="text-center mb-8">
                    <div className="w-14 h-14 bg-lotus-700 rounded-2xl flex items-center justify-center mx-auto mb-4">
                        <span className="text-white text-2xl font-bold">S</span>
                    </div>

                    <h1 className="text-2xl font-bold text-lotus-950">
                        Society Management
                    </h1>

                    <p className="text-sm text-gray-500 mt-2">
                        Super Admin Portal
                    </p>
                </div>

                {/* Heading */}
                <div className="mb-6">
                    <h2 className="text-xl font-semibold text-lotus-950">
                        Welcome Back
                    </h2>
                    <p className="text-sm text-gray-500 mt-1">
                        Sign in to manage your platform
                    </p>
                </div>

                {/* Login Form */}
                <form onSubmit={(e) => e.preventDefault()}>

                    <div className="mb-5">
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                            Email Address
                        </label>

                        <input
                            type="email"
                            placeholder="admin@example.com"
                            required
                            className="w-full px-4 py-3 border border-lotus-200 rounded-xl outline-none focus:ring-2 focus:ring-lotus-400 focus:border-lotus-500"
                        />
                    </div>

                    <div className="mb-4">
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                            Password
                        </label>

                        <div className="relative">
                            <input
                                type={showPassword ? "text" : "password"}
                                placeholder="Enter your password"
                                required
                                className="w-full px-4 py-3 border border-lotus-200 rounded-xl outline-none focus:ring-2 focus:ring-lotus-400 focus:border-lotus-500"
                            />

                            <button
                                type="button"
                                onClick={() => setShowPassword(!showPassword)}
                                className="absolute right-4 top-3 text-sm text-lotus-700"
                            >
                                {showPassword ? "Hide" : "Show"}
                            </button>
                        </div>
                    </div>

                    <div className="flex items-center justify-between mb-6 text-sm">
                        <label className="flex items-center gap-2 text-gray-600">
                            <input type="checkbox" className="accent-lotus-700" />
                            Remember me
                        </label>

                        <button
                            type="button"
                            className="text-lotus-700 font-medium hover:text-lotus-900"
                        >
                            Forgot password?
                        </button>
                    </div>

                    <button
                        type="submit"
                        className="w-full bg-lotus-700 hover:bg-lotus-900 text-white font-semibold py-3 rounded-xl transition"
                    >
                        Sign In
                    </button>

                </form>

                <p className="text-center text-xs text-gray-400 mt-8">
                    © 2026 Society Management. All rights reserved.
                </p>

            </div>
        </div>
    );
}

export default SuperAdminLogin;
