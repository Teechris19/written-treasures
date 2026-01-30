import React from 'react';
import { Plus, Heart, Eye } from 'lucide-react';
import { Product } from '../types';

interface ProductCardProps {
  product: Product;
  onAddToCart: (product: Product) => void;
  isWishlisted: boolean;
  onToggleWishlist: (product: Product) => void;
  onProductClick?: (product: Product) => void;
}

export const ProductCard: React.FC<ProductCardProps> = ({ 
  product, 
  onAddToCart, 
  isWishlisted, 
  onToggleWishlist,
  onProductClick 
}) => {
  return (
    <div 
      onClick={() => onProductClick && onProductClick(product)}
      className="group flex flex-col h-full cursor-pointer relative"
    >
      {/* Image Container */}
      <div className="relative aspect-[3/4] overflow-hidden bg-zinc-100 dark:bg-zinc-800 rounded-xl mb-4 shadow-sm group-hover:shadow-xl transition-all duration-500">
        <img 
          src={product.image} 
          alt={product.name} 
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
        />
        
        {/* Overlay on hover */}
        <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
        
        {/* Category Badge - Top Left */}
        <div className="absolute top-4 left-4">
          <span className="px-3 py-1 bg-white/95 dark:bg-zinc-950/95 backdrop-blur text-brand-600 text-[10px] font-bold uppercase tracking-widest rounded-full shadow-sm">
            {product.category}
          </span>
        </div>

        {/* Wishlist Button - Top Right */}
        <button
          onClick={(e) => {
            e.stopPropagation();
            onToggleWishlist(product);
          }}
          className={`absolute top-4 right-4 p-2 rounded-full backdrop-blur-md shadow-sm transition-all z-20 ${
            isWishlisted 
              ? 'bg-brand-50 text-brand-600 opacity-100' 
              : 'bg-white/80 dark:bg-zinc-950/80 text-zinc-400 hover:text-brand-600 opacity-0 group-hover:opacity-100 translate-y-2 group-hover:translate-y-0'
          } duration-300`}
        >
          <Heart size={18} fill={isWishlisted ? "currentColor" : "none"} />
        </button>

        {/* Quick Actions - Bottom */}
        <div className="absolute inset-x-4 bottom-4 translate-y-full group-hover:translate-y-0 transition-transform duration-300 ease-out z-10 flex gap-2">
          <button 
            onClick={(e) => {
              e.stopPropagation();
              onAddToCart(product);
            }}
            className="flex-1 py-3 bg-white dark:bg-zinc-900 text-zinc-900 dark:text-white font-semibold rounded-lg shadow-lg flex items-center justify-center gap-2 hover:bg-brand-600 hover:text-white dark:hover:bg-brand-600 transition-all"
          >
            <Plus size={18} /> Add
          </button>
           <button 
            className="w-12 py-3 bg-white/90 dark:bg-zinc-900/90 backdrop-blur text-zinc-900 dark:text-white font-semibold rounded-lg shadow-lg flex items-center justify-center hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-all"
            title="View Details"
          >
            <Eye size={18} />
          </button>
        </div>
      </div>

      {/* Details */}
      <div className="flex-1 flex flex-col">
        <h3 className="text-lg font-serif font-semibold text-zinc-900 dark:text-white mb-1 group-hover:text-brand-600 transition-colors leading-tight">
          {product.name}
        </h3>
        <p className="text-sm text-zinc-600 dark:text-zinc-400 line-clamp-2 mb-3 leading-relaxed">
            {product.description}
        </p>
        <div className="mt-auto flex items-center justify-between border-t border-dashed border-zinc-200 dark:border-zinc-800 pt-3">
             <span className="text-brand-600 font-bold text-lg">₦{product.price.toLocaleString(undefined, {minimumFractionDigits: 2, maximumFractionDigits: 2})}</span>
             <span className="text-xs text-zinc-500 dark:text-zinc-500 font-medium uppercase tracking-wider group-hover:translate-x-1 transition-transform">View Details</span>
        </div>
      </div>
    </div>
  );
};