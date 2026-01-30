import React from 'react';
import { FeatherIcon } from './FeatherIcon';
import { Facebook, Instagram } from 'lucide-react';

const TikTokIcon = ({ size = 20, className = "" }: { size?: number, className?: string }) => (
    <svg 
      width={size} 
      height={size} 
      viewBox="0 0 24 24" 
      fill="none" 
      stroke="currentColor" 
      strokeWidth="2" 
      strokeLinecap="round" 
      strokeLinejoin="round" 
      className={className}
    >
      <path d="M9 12a4 4 0 1 0 4 4V4a5 5 0 0 0 5 5" />
    </svg>
);

export const Footer: React.FC = () => {
  return (
    <footer className="bg-white dark:bg-zinc-950 py-16 border-t border-zinc-200 dark:border-zinc-800">
      <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-start gap-12">
        <div className="flex flex-col items-center md:items-start gap-6">
            <div className="flex items-center gap-3">
                <span className="text-brand-600">
                    <FeatherIcon size={28} />
                </span>
                <span className="font-serif font-bold text-xl text-brand-600">Written Treasures</span>
            </div>
            <p className="text-zinc-500 text-sm max-w-xs text-center md:text-left leading-relaxed">
                Equipping the saints with premium tools for study, prayer, and creativity.
            </p>
            <div className="flex items-center gap-4">
                <a href="#" aria-label="Facebook" className="w-10 h-10 flex items-center justify-center rounded-full bg-zinc-100 dark:bg-zinc-900 text-zinc-500 hover:bg-brand-600 hover:text-white transition-all duration-300 shadow-sm hover:shadow-md">
                    <Facebook size={18} />
                </a>
                <a href="#" aria-label="Instagram" className="w-10 h-10 flex items-center justify-center rounded-full bg-zinc-100 dark:bg-zinc-900 text-zinc-500 hover:bg-brand-600 hover:text-white transition-all duration-300 shadow-sm hover:shadow-md">
                    <Instagram size={18} />
                </a>
                <a href="#" aria-label="TikTok" className="w-10 h-10 flex items-center justify-center rounded-full bg-zinc-100 dark:bg-zinc-900 text-zinc-500 hover:bg-brand-600 hover:text-white transition-all duration-300 shadow-sm hover:shadow-md">
                    <TikTokIcon size={18} />
                </a>
            </div>
        </div>
        
        <div className="flex flex-col md:items-end gap-6 w-full md:w-auto">
            <div className="flex flex-wrap justify-center md:justify-end gap-8 text-sm font-medium text-zinc-600 dark:text-zinc-400">
                <a href="#" className="hover:text-brand-600 transition-colors">Privacy</a>
                <a href="#" className="hover:text-brand-600 transition-colors">Terms</a>
                <a href="#" className="hover:text-brand-600 transition-colors">Shipping</a>
                <a href="#" className="hover:text-brand-600 transition-colors">FAQ</a>
            </div>
            
            <div className="text-sm text-zinc-400 text-center md:text-right">
                © {new Date().getFullYear()} Written Treasures. All rights reserved.
            </div>
        </div>
      </div>
    </footer>
  );
};