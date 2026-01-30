import React from 'react';
import { Section } from './Section';
import { bundles } from '../services/productService';
import { ArrowRight, Check, Heart } from 'lucide-react';
import { Product } from '../types';

interface BundlesProps {
  onAddToCart: (product: Product) => void;
  wishlistItems: Product[];
  onToggleWishlist: (product: Product) => void;
  onProductClick: (product: Product) => void;
}

export const Bundles: React.FC<BundlesProps> = ({ onAddToCart, wishlistItems, onToggleWishlist, onProductClick }) => {
  return (
    <div id="bundles" className="bg-zinc-100 dark:bg-zinc-900 py-20">
      <Section>
        <div className="flex flex-col md:flex-row items-end justify-between mb-12 gap-6">
            <div>
                <h2 className="text-3xl font-bold text-zinc-900 dark:text-white mb-4">Premium Sets & Packages</h2>
                <p className="text-zinc-600 dark:text-zinc-400 max-w-xl">
                    Everything you need for a specific purpose, bundled together for value and completeness.
                </p>
            </div>
            <button className="text-brand-600 font-medium flex items-center gap-2 hover:text-brand-700 transition-colors">
                View all sets <ArrowRight size={18} />
            </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {bundles.map((bundle) => {
                const isWishlisted = wishlistItems.some(i => i.id === bundle.id);
                return (
                <div key={bundle.id} className="group bg-white dark:bg-zinc-950 rounded-2xl overflow-hidden border border-zinc-200 dark:border-zinc-800 hover:border-brand-600/30 transition-all hover:shadow-2xl relative cursor-pointer" onClick={() => onProductClick(bundle)}>
                    <div className="h-64 overflow-hidden relative">
                        <img 
                            src={bundle.image} 
                            alt={bundle.name} 
                            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" 
                        />
                        <div className="absolute inset-0 bg-black/20 group-hover:bg-black/10 transition-colors"></div>
                        <button
                            onClick={(e) => {
                                e.stopPropagation();
                                onToggleWishlist(bundle);
                            }}
                            className={`absolute top-4 right-4 p-2 rounded-full backdrop-blur-md shadow-sm transition-all ${
                                isWishlisted ? 'bg-brand-50 text-brand-600' : 'bg-white/20 text-white hover:bg-white hover:text-brand-600'
                            }`}
                        >
                            <Heart size={18} fill={isWishlisted ? "currentColor" : "none"} />
                        </button>
                    </div>
                    <div className="p-8">
                        <div className="flex justify-between items-start mb-4">
                            <h3 className="text-xl font-bold text-zinc-900 dark:text-white">{bundle.name}</h3>
                            <span className="text-lg font-semibold text-brand-600">₦{bundle.price.toFixed(2)}</span>
                        </div>
                        <p className="text-zinc-600 dark:text-zinc-400 text-sm mb-6 leading-relaxed">
                            {bundle.description}
                        </p>
                        
                        <div className="space-y-3 mb-8">
                            {['Premium Packaging', 'Gift Ready', 'Study Guide Included'].map((feature, i) => (
                                <div key={i} className="flex items-center gap-2 text-xs text-zinc-500 dark:text-zinc-400">
                                    <div className="w-4 h-4 rounded-full bg-brand-100 dark:bg-brand-900/30 text-brand-600 flex items-center justify-center">
                                        <Check size={10} strokeWidth={3} />
                                    </div>
                                    {feature}
                                </div>
                            ))}
                        </div>

                        <button 
                            onClick={(e) => {
                                e.stopPropagation();
                                onAddToCart(bundle);
                            }}
                            className="w-full py-3 bg-zinc-900 dark:bg-zinc-100 text-white dark:text-zinc-900 font-medium rounded-lg hover:bg-brand-600 dark:hover:bg-zinc-200 transition-colors"
                        >
                            Explore Kit
                        </button>
                    </div>
                </div>
            )})}
        </div>
      </Section>
    </div>
  );
};