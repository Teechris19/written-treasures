import React, { useState } from 'react';
import { FeatherIcon } from './FeatherIcon';
import { MessageCircle, Mail, Lock, User, ArrowRight, CheckCircle2 } from 'lucide-react';

export const ProfilePage: React.FC = () => {
    const [view, setView] = useState<'login' | 'signup'>('login');
    const [isSubmitted, setIsSubmitted] = useState(false);
    const [isLoading, setIsLoading] = useState(false);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        setIsLoading(true);
        // Simulate API call
        setTimeout(() => {
            setIsLoading(false);
            setIsSubmitted(true);
        }, 1500);
    };

    if (isSubmitted) {
        return (
             <div className="min-h-screen pt-20 pb-12 flex flex-col items-center justify-center bg-zinc-50 dark:bg-zinc-950 px-6 text-center animate-in fade-in slide-in-from-bottom-4 duration-700">
                <div className="max-w-md w-full bg-white dark:bg-zinc-900 p-8 md:p-12 rounded-2xl shadow-2xl border border-zinc-200 dark:border-zinc-800 relative overflow-hidden">
                    {/* Background Pattern */}
                    <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-5 pointer-events-none"></div>
                    
                    <div className="relative z-10 flex flex-col items-center">
                        <div className="w-20 h-20 bg-green-50 dark:bg-green-900/20 rounded-full flex items-center justify-center mb-6 text-[#25D366] ring-8 ring-green-50/50 dark:ring-green-900/10">
                            <CheckCircle2 size={40} />
                        </div>
                        
                        <h1 className="text-3xl font-serif font-bold text-zinc-900 dark:text-white mb-2">Welcome to the Family!</h1>
                        <p className="text-zinc-600 dark:text-zinc-400 mb-8">
                            Your profile has been created successfully. <br/>
                            <span className="font-medium text-brand-600">One final step remains.</span>
                        </p>
                        
                        <div className="w-full bg-zinc-50 dark:bg-zinc-950/50 rounded-xl p-6 mb-8 border border-zinc-100 dark:border-zinc-800">
                            <p className="text-sm text-zinc-600 dark:text-zinc-300 mb-4">
                                Connect with fellow believers, get exclusive updates, and join our daily prayer threads.
                            </p>
                            <a 
                                href="https://chat.whatsapp.com/" // Placeholder link
                                target="_blank"
                                rel="noopener noreferrer"
                                className="w-full py-4 bg-[#25D366] hover:bg-[#20bd5a] text-white font-bold rounded-xl transition-all shadow-lg shadow-green-600/20 flex items-center justify-center gap-2 group"
                            >
                                <MessageCircle size={22} /> 
                                <span>Join WhatsApp Group</span>
                                <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
                            </a>
                        </div>

                        <button 
                            onClick={() => setIsSubmitted(false)}
                            className="text-sm text-zinc-400 hover:text-zinc-600 dark:hover:text-zinc-200 transition-colors"
                        >
                            Return to Profile Settings
                        </button>
                    </div>
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen pt-32 pb-24 bg-zinc-50 dark:bg-zinc-950 flex items-center justify-center px-4 relative">
            <div className="w-full max-w-md">
                <div className="text-center mb-10">
                    <div className="flex justify-center mb-6 text-brand-600 animate-in spin-in-180 duration-1000">
                        <FeatherIcon size={48} />
                    </div>
                    <h1 className="text-4xl font-serif font-bold text-zinc-900 dark:text-white mb-2">Written Treasures</h1>
                    <p className="text-zinc-600 dark:text-zinc-400">Your journey of depth begins here.</p>
                </div>

                <div className="bg-white dark:bg-zinc-900 p-8 rounded-2xl shadow-xl border border-zinc-200 dark:border-zinc-800">
                    {/* Tabs */}
                    <div className="flex p-1 bg-zinc-100 dark:bg-zinc-800 rounded-lg mb-8">
                        <button 
                            onClick={() => setView('login')}
                            className={`flex-1 py-2 text-sm font-medium rounded-md transition-all ${view === 'login' ? 'bg-white dark:bg-zinc-700 text-zinc-900 dark:text-white shadow-sm' : 'text-zinc-500 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-white'}`}
                        >
                            Log In
                        </button>
                        <button 
                            onClick={() => setView('signup')}
                            className={`flex-1 py-2 text-sm font-medium rounded-md transition-all ${view === 'signup' ? 'bg-white dark:bg-zinc-700 text-zinc-900 dark:text-white shadow-sm' : 'text-zinc-500 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-white'}`}
                        >
                            Sign Up
                        </button>
                    </div>

                    <form onSubmit={handleSubmit} className="space-y-5">
                        {view === 'signup' && (
                            <div className="space-y-2">
                                <label className="text-xs font-bold uppercase text-zinc-600 dark:text-zinc-400 tracking-wider">Full Name</label>
                                <div className="relative">
                                    <User size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-zinc-400" />
                                    <input 
                                        type="text" 
                                        required 
                                        className="w-full bg-zinc-50 dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 text-zinc-900 dark:text-white rounded-lg py-3 pl-10 pr-4 outline-none focus:border-brand-600 focus:ring-1 focus:ring-brand-600 transition-all"
                                        placeholder="John Doe"
                                    />
                                </div>
                            </div>
                        )}

                        <div className="space-y-2">
                            <label className="text-xs font-bold uppercase text-zinc-600 dark:text-zinc-400 tracking-wider">Email Address</label>
                            <div className="relative">
                                <Mail size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-zinc-400" />
                                <input 
                                    type="email" 
                                    required 
                                    className="w-full bg-zinc-50 dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 text-zinc-900 dark:text-white rounded-lg py-3 pl-10 pr-4 outline-none focus:border-brand-600 focus:ring-1 focus:ring-brand-600 transition-all"
                                    placeholder="you@example.com"
                                />
                            </div>
                        </div>

                        <div className="space-y-2">
                            <label className="text-xs font-bold uppercase text-zinc-600 dark:text-zinc-400 tracking-wider">Password</label>
                            <div className="relative">
                                <Lock size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-zinc-400" />
                                <input 
                                    type="password" 
                                    required 
                                    className="w-full bg-zinc-50 dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 text-zinc-900 dark:text-white rounded-lg py-3 pl-10 pr-4 outline-none focus:border-brand-600 focus:ring-1 focus:ring-brand-600 transition-all"
                                    placeholder="••••••••"
                                />
                            </div>
                        </div>

                        <button 
                            type="submit" 
                            disabled={isLoading}
                            className="w-full py-3 bg-brand-600 hover:bg-brand-700 text-white font-bold rounded-lg transition-all shadow-lg shadow-brand-600/20 flex items-center justify-center gap-2 disabled:opacity-70 disabled:cursor-not-allowed mt-6"
                        >
                            {isLoading ? (
                                <span className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></span>
                            ) : (
                                <>
                                    {view === 'login' ? 'Sign In' : 'Create Account'}
                                    <ArrowRight size={18} />
                                </>
                            )}
                        </button>
                    </form>

                    <div className="mt-8 text-center">
                        <p className="text-xs text-zinc-500">
                            By continuing, you agree to our <a href="#" className="underline hover:text-brand-600">Terms of Service</a> and <a href="#" className="underline hover:text-brand-600">Privacy Policy</a>.
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
};