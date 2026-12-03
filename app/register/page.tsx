"use client";

import React, { useState } from "react";
import Link from "next/link";
import { User, Mail, Lock, ArrowRight } from "lucide-react";

export default function RegisterPage() {
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [confirmPassword, setConfirmPassword] = useState("");
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false)

    const handleRegister = async (e: React.FormEvent) => {
        e.preventDefault();
        setError("");
        setLoading(true)

        if (password !== confirmPassword) {
            setError("Passwords do not match!");
            return;
        }
       

        try {
            const response = await fetch("/api/register", {
                method: "POST",
                headers: {
                  "Content-Type": "application/json",
                },
                body: JSON.stringify({
                  name,
                  email,
                  password,
                }),
              });

              const data = await response.json();
              if (!response.ok) {
                setError(data.message || "Registration failed");
                return;
              }

              setName("");
              setEmail("");
              setPassword("");
        
              setTimeout(() => {
                window.location.href = "/login";
              }, 1000);
        
        } catch (error) {
            setError("Something went wrong. Please try again.");
        }finally{
            setLoading(false)
        }

        

       
    };

    return (
        <div className="relative isolate pt-24 pb-20 md:pt-32 md:pb-32 font-open min-h-screen bg-[#0b0f19] px-4 sm:px-6 lg:px-8 flex items-center justify-center overflow-hidden">
            {loading && <p>loading...</p> }
            {/* Background Glowing Gradient */}
            <div
                aria-hidden="true"
                className="absolute inset-x-0 -top-40 -z-10 transform-gpu overflow-hidden blur-3xl sm:-top-80 pointer-events-none"
            >
                <div
                    style={{
                        clipPath:
                            'polygon(74.1% 44.1%, 100% 61.6%, 97.5% 26.9%, 85.5% 0.1%, 80.7% 2%, 72.5% 32.5%, 60.2% 62.4%, 52.4% 68.1%, 47.5% 58.3%, 45.2% 34.5%, 27.5% 76.7%, 0.1% 64.9%, 17.9% 100%, 27.6% 76.8%, 76.1% 97.7%, 74.1% 44.1%)',
                    }}
                    className="relative left-[calc(50%-11rem)] aspect-1155/678 w-144.5 -translate-x-1/2 rotate-30 bg-linear-to-tr from-[#7775D6] to-[#E935C1] opacity-30 sm:left-[calc(50%-30rem)] sm:w-288.75"
                />
            </div>
 
            <div className="max-w-md w-full relative bg-gray-900/50 backdrop-blur-xl border border-gray-800 p-8 sm:p-10 shadow-2xl shadow-fuchsia-800/10 rounded-2xl sm:rounded-3xl z-10">

                {/* Header */}
                <div className="text-center mb-8">
                    <Link href="/" className="inline-flex items-center gap-2 mb-6">
                        <svg className="w-10 h-10 text-[#7775D6]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                        </svg>
                    </Link>
                    <h2 className="text-2xl sm:text-3xl font-bold text-white tracking-tight mb-2">
                        Create an Account
                    </h2>
                    <p className="text-sm text-gray-400">
                        Start your AI-guided tech career journey
                    </p>
                </div>

                {/* Social Signups */}
                <div className="space-y-3 mb-8">
                    <button
                        type="button"
                        className="cursor-pointer w-full flex items-center justify-center gap-3 bg-gray-800/50 hover:bg-gray-700/50 border border-gray-700 text-white rounded-lg px-4 py-3 text-sm font-medium transition-colors"
                    >
                        <svg
                            xmlns="http://www.w3.org/2000/svg"
                            className="w-5 h-5 fill-current"
                            viewBox="0 0 438.549 438.549"
                            aria-hidden="true"
                        >
                            <path d="M409.132 114.573q-29.41-50.392-79.798-79.8C295.736 15.166 259.057 5.365 219.271 5.365c-39.781 0-76.472 9.804-110.063 29.408-33.596 19.605-60.192 46.204-79.8 79.8Q0 164.966 0 224.63c0 47.78 13.94 90.745 41.827 128.906q41.827 57.245 108.063 79.227c5.14.954 8.945.283 11.419-1.996 2.475-2.282 3.711-5.14 3.711-8.562q0-.855-.144-15.417a2550 2550 0 0 1-.144-25.406l-6.567 1.136c-4.187.767-9.469 1.092-15.846 1-6.374-.089-12.991-.757-19.842-1.999q-10.28-1.848-19.13-8.559c-5.898-4.473-10.085-10.328-12.56-17.556l-2.855-6.57c-1.903-4.374-4.899-9.233-8.992-14.559q-6.139-7.995-12.419-10.848l-1.999-1.431c-1.332-.951-2.568-2.098-3.711-3.429q-1.712-1.996-2.568-3.997-.86-2.002 1.427-3.289c1.525-.859 4.281-1.276 8.28-1.276l5.708.853c3.807.763 8.516 3.042 14.133 6.851q8.42 5.71 13.846 14.842c4.38 7.806 9.657 13.754 15.846 17.847q9.277 6.138 18.699 6.136 9.42-.001 16.274-1.423 6.848-1.43 12.847-4.285 2.57-19.135 13.988-29.41c-10.848-1.14-20.601-2.857-29.264-5.14-8.658-2.286-17.605-5.996-26.835-11.14-9.235-5.137-16.896-11.516-22.985-19.126-6.09-7.614-11.088-17.61-14.987-29.979q-5.852-18.56-5.852-42.826c0-23.035 7.52-42.637 22.557-58.817q-10.566-25.977 1.997-58.24c5.52-1.715 13.706-.428 24.554 3.853 10.85 4.283 18.794 7.952 23.84 10.994s9.089 5.618 12.135 7.708q26.556-7.42 54.818-7.421c28.262-.001 37.117 2.474 54.823 7.421l10.849-6.849c7.419-4.57 16.18-8.758 26.262-12.565 10.088-3.805 17.802-4.853 23.134-3.138 8.562 21.509 9.325 40.922 2.279 58.24 15.036 16.18 22.559 35.787 22.559 58.817 0 16.178-1.958 30.497-5.853 42.966-3.9 12.471-8.941 22.457-15.125 29.979q-9.286 11.282-23.131 18.986c-9.232 5.14-18.182 8.85-26.84 11.136-8.662 2.286-18.415 4.004-29.263 5.146q14.841 12.845 14.842 40.539v60.237c0 3.422 1.19 6.279 3.572 8.562 2.379 2.279 6.136 2.95 11.276 1.995q66.244-21.98 108.068-79.226c27.88-38.161 41.825-81.126 41.825-128.906-.01-39.771-9.818-76.454-29.414-110.049" />
                        </svg>
                        Sign up with GitHub
                    </button>
                    <button
                        type="button"
                        className="cursor-pointer w-full flex items-center justify-center gap-3 bg-gray-800/50 hover:bg-gray-700/50 border border-gray-700 text-white rounded-lg px-4 py-3 text-sm font-medium transition-colors"
                    >
                        <svg className="w-5 h-5 text-gray-300" viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
                            <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4" />
                            <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853" />
                            <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05" />
                            <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335" />
                        </svg>
                        Sign up with Google
                    </button>
                </div>

                <div className="relative flex items-center py-2 mb-8">
                    <div className="grow border-t border-gray-700"></div>
                    <span className="shrink-0 px-4 text-xs text-gray-500 uppercase tracking-wider">Or register with email</span>
                    <div className="grow border-t border-gray-700"></div>
                </div>

                {/* Error Message */}
                {error && (
                    <div className="mb-4 p-3 rounded-lg bg-red-500/10 border border-red-500/50 text-red-400 text-xs text-center">
                        {error}
                    </div>
                )}

                {/* Form */}
                <form onSubmit={handleRegister} className="space-y-4">
                    <div>
                        <label className="block text-sm font-medium text-gray-300 mb-1.5">Full Name</label>
                        <div className="relative">
                            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                <User className="h-5 w-5 text-gray-500" />
                            </div>
                            <input
                                type="text"
                                required
                                value={name}
                                onChange={(e) => setName(e.target.value)}
                                className="block w-full pl-10 pr-3 py-3 bg-[#0b0f19] border border-gray-700 text-white rounded-lg focus:ring-2 focus:ring-[#7775D6] focus:border-transparent outline-none transition-all placeholder-gray-500 text-sm"
                                placeholder="Enter your full name"
                            />
                        </div>
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-gray-300 mb-1.5">Email Address</label>
                        <div className="relative">
                            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                <Mail className="h-5 w-5 text-gray-500" />
                            </div>
                            <input
                                type="email"
                                required
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                className="block w-full pl-10 pr-3 py-3 bg-[#0b0f19] border border-gray-700 text-white rounded-lg focus:ring-2 focus:ring-[#7775D6] focus:border-transparent outline-none transition-all placeholder-gray-500 text-sm"
                                placeholder="Enter your email address"
                            />
                        </div>
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-gray-300 mb-1.5">Password</label>
                        <div className="relative">
                            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                <Lock className="h-5 w-5 text-gray-500" />
                            </div>
                            <input
                                type="password"
                                required
                                minLength={6}
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                className="block w-full pl-10 pr-3 py-3 bg-[#0b0f19] border border-gray-700 text-white rounded-lg focus:ring-2 focus:ring-[#7775D6] focus:border-transparent outline-none transition-all placeholder-gray-500 text-sm"
                                placeholder="••••••••"
                            />
                        </div>
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-gray-300 mb-1.5">Confirm Password</label>
                        <div className="relative">
                            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                <Lock className="h-5 w-5 text-gray-500" />
                            </div>
                            <input
                                type="password"
                                required
                                minLength={6}
                                value={confirmPassword}
                                onChange={(e) => setConfirmPassword(e.target.value)}
                                className="block w-full pl-10 pr-3 py-3 bg-[#0b0f19] border border-gray-700 text-white rounded-lg focus:ring-2 focus:ring-[#7775D6] focus:border-transparent outline-none transition-all placeholder-gray-500 text-sm"
                                placeholder="••••••••"
                            />
                        </div>
                    </div>

                    <button
                        type="submit"
                        className="cursor-pointer w-full flex items-center justify-center gap-2 bg-linear-to-r from-[#7775D6] to-[#E935C1] text-white rounded-lg px-4 py-3.5 text-sm font-semibold shadow-lg hover:opacity-90 transition-opacity mt-4"
                    >
                        Create Account <ArrowRight className="w-4 h-4" />
                    </button>
                </form>

                {/* Footer */}
                <p className="mt-8 text-center text-sm text-gray-400">
                    Already have an account?{" "}
                    <Link href="/login" className="font-semibold text-[#7775D6] hover:text-[#E935C1] transition-colors">
                        Sign In Now
                    </Link>
                </p>

            </div>
        </div>
    );
}