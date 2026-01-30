import React from 'react';
import { Product, View } from '../types';
import { ProductCard } from './ProductCard';
import { Heart, ArrowRight } from 'lucide-react';

interface WishlistPageProps {
  wishlistItems: Product[];
  onAddToCart: (product: Product) => void;
  onToggleWishlist: (product: Product) => void;
  onNavigate: (view: View) => void;
  onProductClick: (product: Product) => void;
}

export const WishlistPage: React.FC<WishlistPageProps> = ({ wishlistItems, onAddToCart, onToggleWishlist, onNavigate, onProductClick }) => {
  if (wishlistItems.length === 0) {
    return (
      <div className="min-h-screen pt-24 pb-12 flex flex-col items-center justify-center bg-zinc-50 dark:bg-zinc-950 px-4 animate-in fade-in duration-700">
        <div className="w-24 h-24 bg-zinc-100 dark:bg-zinc-900 rounded-full flex items-center justify-center mb-6 text-brand-600 ring-1 ring-brand-100 dark:ring-brand-900/20">
            <Heart size={40} />
        </div>
        <h1 className="text-3xl font-serif font-bold text-zinc-900 dark:text-white mb-3">Your Wishlist is Empty</h1>
        <p className="text-zinc-500 dark:text-zinc-400 mb-8 text-center max-w-md">
            Save items for later by clicking the heart icon on any product. Build your collection of treasures.
        </p>
        <button 
            onClick={() => onNavigate('shop')}
            className="px-8 py-3 bg-brand-600 hover:bg-brand-700 text-white font-medium rounded-lg transition-all flex items-center gap-2"
        >
            Start Exploring <ArrowRight size={18} />
        </button>
      </div>
    );
  }

  return (
    <div className="min-h-screen pt-24 pb-24 bg-zinc-50 dark:bg-zinc-950">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex items-end justify-between mb-8 pb-6 border-b border-zinc-200 dark:border-zinc-800">
            <div>
                <h1 className="text-3xl md:text-4xl font-serif font-bold text-zinc-900 dark:text-white mb-2">My Wishlist</h1>
                <p className="text-zinc-500 dark:text-zinc-400">
                    {wishlistItems.length} {wishlistItems.length === 1 ? 'item' : 'items'} saved for later
                </p>
            </div>
            <button 
                onClick={() => onNavigate('shop')}
                className="hidden md:flex text-brand-600 font-medium items-center gap-2 hover:underline"
            >
                Continue Shopping <ArrowRight size={18} />
            </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-12">
            {wishlistItems.map((product) => (
                <div key={product.id} className="animate-in fade-in slide-in-from-bottom-4 duration-500">
                    <ProductCard 
                        product={product} 
                        onAddToCart={onAddToCart} 
                        isWishlisted={true}
                        onToggleWishlist={onToggleWishlist}
                        onProductClick={onProductClick}
                    />
                </div>
            ))}
        </div>
      </div>
    </div>
  );
};