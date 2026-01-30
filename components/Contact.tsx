import React from 'react';
import { Section } from './Section';

export const Contact: React.FC = () => {
  return (
    <Section id="contact">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
        <div>
            <h2 className="text-3xl font-bold text-zinc-900 dark:text-white mb-6">Partner with Us</h2>
            <p className="text-zinc-600 dark:text-zinc-400 mb-8">
                Looking for bulk orders for your church, small group, or conference? We offer custom solutions and partnership pricing.
            </p>
            
            <div className="space-y-4">
                <div className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded bg-zinc-100 dark:bg-zinc-800 flex items-center justify-center flex-shrink-0">
                        <span className="text-xl">📧</span>
                    </div>
                    <div>
                        <h4 className="font-semibold text-zinc-900 dark:text-white">Email Us</h4>
                        <p className="text-zinc-500 text-sm">partnerships@writtentreasures.com</p>
                    </div>
                </div>
                 <div className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded bg-zinc-100 dark:bg-zinc-800 flex items-center justify-center flex-shrink-0">
                        <span className="text-xl">📦</span>
                    </div>
                    <div>
                        <h4 className="font-semibold text-zinc-900 dark:text-white">Bulk Orders</h4>
                        <p className="text-zinc-500 text-sm">Minimum order of 20 units for discount eligibility.</p>
                    </div>
                </div>
            </div>
        </div>

        <form className="bg-white dark:bg-zinc-900 p-8 rounded-2xl border border-zinc-200 dark:border-zinc-800 shadow-sm space-y-4" onSubmit={(e) => e.preventDefault()}>
            <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                    <label className="text-sm font-medium text-zinc-700 dark:text-zinc-300">First Name</label>
                    <input type="text" className="w-full px-4 py-2 rounded-lg bg-zinc-50 dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 focus:ring-2 focus:ring-brand-600 outline-none transition-all dark:text-white" />
                </div>
                <div className="space-y-2">
                    <label className="text-sm font-medium text-zinc-700 dark:text-zinc-300">Last Name</label>
                    <input type="text" className="w-full px-4 py-2 rounded-lg bg-zinc-50 dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 focus:ring-2 focus:ring-brand-600 outline-none transition-all dark:text-white" />
                </div>
            </div>
            <div className="space-y-2">
                <label className="text-sm font-medium text-zinc-700 dark:text-zinc-300">Email Address</label>
                <input type="email" className="w-full px-4 py-2 rounded-lg bg-zinc-50 dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 focus:ring-2 focus:ring-brand-600 outline-none transition-all dark:text-white" />
            </div>
             <div className="space-y-2">
                <label className="text-sm font-medium text-zinc-700 dark:text-zinc-300">Inquiry Type</label>
                <select className="w-full px-4 py-2 rounded-lg bg-zinc-50 dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 focus:ring-2 focus:ring-brand-600 outline-none transition-all dark:text-white">
                    <option>Bulk Order</option>
                    <option>General Inquiry</option>
                    <option>Product Support</option>
                </select>
            </div>
             <div className="space-y-2">
                <label className="text-sm font-medium text-zinc-700 dark:text-zinc-300">Message</label>
                <textarea rows={4} className="w-full px-4 py-2 rounded-lg bg-zinc-50 dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 focus:ring-2 focus:ring-brand-600 outline-none transition-all dark:text-white"></textarea>
            </div>
            <button type="submit" className="w-full py-3 bg-brand-600 hover:bg-brand-700 text-white font-bold rounded-lg transition-colors">
                Send Message
            </button>
        </form>
      </div>
    </Section>
  );
};