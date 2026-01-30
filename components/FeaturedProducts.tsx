import React, { useState, useEffect } from 'react';
import { Section } from './Section';
import { ProductCard } from './ProductCard';
import { ProductCardSkeleton } from './Skeletons';
import { products } from '../services/productService';
import { Product } from '../types';

interface FeaturedProductsProps {
  onAddToCart: (product: Product) => void;
  wishlistItems: Product[];
  onToggleWishlist: (product: Product) => void;
  onProductClick: (product: Product) => void;
}

export const FeaturedProducts: React.FC<FeaturedProductsProps> = ({ onAddToCart, wishlistItems, onToggleWishlist, onProductClick }) => {
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
        setIsLoading(false);
    }, 1000);
    return () => clearTimeout(timer);
  }, []);

  return (
    <Section id="shop">
      <div className="text-center max-w-2xl mx-auto mb-16">
        <h2 className="text-3xl font-bold text-zinc-900 dark:text-white mb-4">Curated Collection</h2>
        <p className="text-zinc-600 dark:text-zinc-400">
          Handpicked resources to deepen your faith and organize your spiritual life with elegance.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
        {isLoading ? (
             Array.from({ length: 6 }).map((_, i) => <ProductCardSkeleton key={i} />)
        ) : (
            products.map((product) => (
            <ProductCard 
                key={product.id} 
                product={product} 
                onAddToCart={onAddToCart}
                isWishlisted={wishlistItems.some(i => i.id === product.id)}
                onToggleWishlist={onToggleWishlist}
                onProductClick={onProductClick}
            />
            ))
        )}
      </div>
    </Section>
  );
};