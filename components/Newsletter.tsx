import React from 'react';
import { Section } from './Section';

export const Newsletter: React.FC = () => {
  return (
    <div className="bg-zinc-900 dark:bg-black py-20 border-y border-zinc-800">
      <Section className="!py-0">
        <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-2xl md:text-3xl font-bold text-white mb-4">Join the Community</h2>
            <p className="text-zinc-400 mb-8 max-w-xl mx-auto">
                Receive weekly devotionals, study tips, and exclusive access to new collection drops. No spam, just substance.
            </p>
            <form className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto" onSubmit={(e) => e.preventDefault()}>
                <input 
                    type="email" 
                    placeholder="Enter your email address" 
                    className="flex-1 px-5 py-3 rounded-lg bg-zinc-800 border border-zinc-700 text-white placeholder-zinc-500 focus:outline-none focus:ring-2 focus:ring-brand-600 transition-all"
                />
                <button type="submit" className="px-6 py-3 bg-brand-600 hover:bg-brand-700 text-white font-medium rounded-lg transition-colors whitespace-nowrap">
                    Subscribe
                </button>
            </form>
            <p className="mt-4 text-xs text-zinc-600">
                By subscribing, you agree to our Terms of Service and Privacy Policy.
            </p>
        </div>
      </Section>
    </div>
  );
};