import React from 'react';
import { Section } from './Section';
import { testimonials } from '../services/productService';
import { Quote } from 'lucide-react';

export const Testimonials: React.FC = () => {
  return (
    <Section id="testimonials" className="bg-white dark:bg-zinc-950">
      <div className="text-center mb-16">
        <h2 className="text-3xl font-bold text-zinc-900 dark:text-white">Voices of the Community</h2>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {testimonials.map((testimonial) => (
          <div key={testimonial.id} className="flex flex-col items-center text-center p-6 rounded-2xl bg-zinc-50 dark:bg-zinc-900/50 border border-transparent hover:border-zinc-200 dark:hover:border-zinc-800 transition-colors">
            <div className="w-12 h-12 text-brand-600 mb-6 opacity-20">
                <Quote size={48} />
            </div>
            <p className="text-lg text-zinc-700 dark:text-zinc-300 italic mb-8 leading-relaxed">
              "{testimonial.content}"
            </p>
            <div className="mt-auto flex items-center gap-4">
                <img 
                    src={testimonial.avatar} 
                    alt={testimonial.name} 
                    className="w-12 h-12 rounded-full object-cover border-2 border-brand-600/20"
                />
                <div className="text-left">
                    <h4 className="font-bold text-zinc-900 dark:text-white text-sm">{testimonial.name}</h4>
                    <p className="text-xs text-brand-600 uppercase tracking-wide">{testimonial.role}</p>
                </div>
            </div>
          </div>
        ))}
      </div>
    </Section>
  );
};