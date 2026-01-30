import React from 'react';
import { Section } from './Section';

export const About: React.FC = () => {
  return (
    <Section id="about" className="py-24">
        <div className="flex flex-col lg:flex-row gap-16 items-center">
            <div className="w-full lg:w-1/2">
                <div className="aspect-video rounded-2xl overflow-hidden relative shadow-2xl">
                    <img 
                        src="https://picsum.photos/seed/about/1200/800" 
                        alt="Reading bible" 
                        className="w-full h-full object-cover" 
                    />
                    <div className="absolute inset-0 bg-brand-900/20 mix-blend-overlay"></div>
                </div>
            </div>
            <div className="w-full lg:w-1/2">
                <h2 className="text-sm font-bold text-brand-600 uppercase tracking-widest mb-2">Our Mission</h2>
                <h3 className="text-3xl md:text-4xl font-bold text-zinc-900 dark:text-white mb-6">Equipping the Saints for a Life of Purpose</h3>
                <div className="space-y-6 text-zinc-600 dark:text-zinc-400 leading-relaxed">
                    <p>
                        At Written Treasures, we believe that the tools you use to study, worship, and create should reflect the excellence of the Creator. We are not just a bookstore; we are a resource center for those hungry for depth.
                    </p>
                    <p>
                        Every journal is bound with care, every pen is chosen for its smooth flow, and every book is curated to challenge and encourage your walk with God.
                    </p>
                </div>
                
                <div className="mt-8 pt-8 border-t border-zinc-200 dark:border-zinc-800 grid grid-cols-2 gap-8">
                    <div>
                        <span className="block text-3xl font-bold text-zinc-900 dark:text-white mb-1">10k+</span>
                        <span className="text-sm text-zinc-500">Resources Shipped</span>
                    </div>
                    <div>
                        <span className="block text-3xl font-bold text-zinc-900 dark:text-white mb-1">50+</span>
                        <span className="text-sm text-zinc-500">Partner Churches</span>
                    </div>
                </div>
            </div>
        </div>
    </Section>
  );
};