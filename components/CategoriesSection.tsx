import React from 'react';
import { Section } from './Section';
import { View } from '../types';
import { ArrowRight } from 'lucide-react';

interface CategoriesSectionProps {
  onNavigate: (view: View) => void;
}

const categories = [
  { name: 'Bibles', image: 'https://picsum.photos/seed/bible1/800/600', description: 'Premium leather-bound study bibles.' },
  { name: 'Journals', image: 'https://picsum.photos/seed/journal1/800/600', description: 'Linen notebooks for prayer and reflection.' },
  { name: 'Stationery', image: 'https://picsum.photos/seed/stationery1/800/600', description: 'Highlighters, pens, and sticky notes.' },
  { name: 'Lifestyle', image: 'https://picsum.photos/seed/candle1/800/600', description: 'Candles, mugs, and home decor.' },
  { name: 'Bundles', image: 'https://picsum.photos/seed/bundle1/800/600', description: 'Curated sets for gifts and study.' },
  { name: 'Books', image: 'https://picsum.photos/seed/book1/800/600', description: 'Theology and Christian living resources.' },
];

export const CategoriesSection: React.FC<CategoriesSectionProps> = ({ onNavigate }) => {
  return (
    <Section>
      <div className="text-center max-w-2xl mx-auto mb-16">
        <h2 className="text-3xl font-bold text-zinc-900 dark:text-white mb-4">What We Sell</h2>
        <p className="text-zinc-600 dark:text-zinc-400">
          Browse our collection of faith-centered resources by category.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {categories.map((cat) => (
          <div 
            key={cat.name}
            onClick={() => onNavigate('shop')}
            className="group relative h-64 rounded-xl overflow-hidden cursor-pointer shadow-sm hover:shadow-xl transition-all"
          >
            <img 
              src={cat.image} 
              alt={cat.name} 
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
            />
            <div className="absolute inset-0 bg-zinc-900/40 group-hover:bg-zinc-900/50 transition-colors"></div>
            <div className="absolute bottom-0 left-0 p-6 w-full">
              <div className="flex justify-between items-end">
                <div>
                    <h3 className="text-2xl font-bold text-white mb-1">{cat.name}</h3>
                    <p className="text-zinc-200 text-sm line-clamp-1">{cat.description}</p>
                </div>
                <div className="w-10 h-10 rounded-full bg-white/20 backdrop-blur-md flex items-center justify-center text-white opacity-0 group-hover:opacity-100 transform translate-x-4 group-hover:translate-x-0 transition-all duration-300">
                    <ArrowRight size={18} />
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </Section>
  );
};