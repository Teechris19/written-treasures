import React, { useState, useEffect } from 'react';
import { Product, View } from '../types';
import { Section } from './Section';
import { ProductCard } from './ProductCard';
import { ProductDetailSkeleton, ProductCardSkeleton } from './Skeletons';
import { products, bundles } from '../services/productService';
import { ArrowLeft, Check, Heart, ShieldCheck, Truck, ShoppingBag, Bell, X } from 'lucide-react';

interface ProductDetailPageProps {
  product: Product;
  onAddToCart: (product: Product) => void;
  isWishlisted: boolean;
  onToggleWishlist: (product: Product) => void;
  onNavigate: (view: View) => void;
  onProductClick: (product: Product) => void;
  wishlistItems: Product[];
  onSubscribe: (email: string) => void;
}

export const ProductDetailPage: React.FC<ProductDetailPageProps> = ({ 
  product, 
  onAddToCart, 
  isWishlisted, 
  onToggleWishlist, 
  onNavigate,
  onProductClick,
  wishlistItems,
  onSubscribe
}) => {
  const [recentProducts, setRecentProducts] = useState<Product[]>([]);
  const [isSubscribeModalOpen, setIsSubscribeModalOpen] = useState(false);
  const [email, setEmail] = useState('');
  const [isLoading, setIsLoading] = useState(true);

  // Simulate data fetching
  useEffect(() => {
    setIsLoading(true);
    const timer = setTimeout(() => {
        setIsLoading(false);
    }, 800); 
    return () => clearTimeout(timer);
  }, [product.id]);

  // Handle Recently Viewed Logic
  useEffect(() => {
    if (isLoading) return;
    
    const stored = localStorage.getItem('written_treasures_recent');
    let history: Product[] = stored ? JSON.parse(stored) : [];
    
    // Set display items (exclude current product)
    setRecentProducts(history.filter(p => p.id !== product.id).slice(0, 3));

    // Update storage
    const newHistory = [product, ...history.filter(p => p.id !== product.id)].slice(0, 10);
    localStorage.setItem('written_treasures_recent', JSON.stringify(newHistory));
  }, [product, isLoading]);

  // Find related products (same category, excluding current)
  const allProducts = [...products, ...bundles];
  const relatedProducts = allProducts
    .filter(p => p.category === product.category && p.id !== product.id)
    .slice(0, 3);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    onSubscribe(email);
    setIsSubscribeModalOpen(false);
    setEmail('');
  };

  return (
    <div className="min-h-screen pt-24 pb-24 bg-zinc-50 dark:bg-zinc-950 relative">
      <div className="max-w-7xl mx-auto px-6">
        
        {/* Breadcrumb / Back */}
        <button 
          onClick={() => onNavigate('shop')}
          className="flex items-center gap-2 text-zinc-600 dark:text-zinc-400 hover:text-brand-600 mb-8 transition-colors group"
        >
          <ArrowLeft size={18} className="group-hover:-translate-x-1 transition-transform" />
          <span className="text-sm font-medium">Back to Shop</span>
        </button>

        {/* Main Content */}
        {isLoading ? (
            <ProductDetailSkeleton />
        ) : (
            <div className="flex flex-col lg:flex-row gap-12 lg:gap-20 mb-24 animate-in fade-in duration-500">
            
            {/* Left: Image Gallery */}
            <div className="w-full lg:w-1/2">
                <div className="aspect-[3/4] bg-zinc-100 dark:bg-zinc-900 rounded-2xl overflow-hidden shadow-sm relative group">
                <img 
                    src={product.image} 
                    alt={product.name} 
                    className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105" 
                />
                <div className="absolute inset-0 ring-1 ring-inset ring-black/5 dark:ring-white/10 rounded-2xl pointer-events-none"></div>
                </div>
            </div>

            {/* Right: Product Info */}
            <div className="w-full lg:w-1/2 flex flex-col justify-center">
                <div className="mb-6">
                <span className="inline-block px-3 py-1 bg-brand-100 dark:bg-brand-900/30 text-brand-700 dark:text-brand-400 text-xs font-bold uppercase tracking-wider rounded-full mb-4">
                    {product.category}
                </span>
                <h1 className="text-4xl md:text-5xl font-serif font-bold text-zinc-900 dark:text-white mb-4 leading-tight">
                    {product.name}
                </h1>
                <div className="flex items-center gap-4 mb-6">
                    <span className="text-3xl font-bold text-brand-600">₦{product.price.toLocaleString(undefined, {minimumFractionDigits: 2, maximumFractionDigits: 2})}</span>
                    {product.price > 50 && (
                    <span className="px-2 py-1 bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400 text-xs font-bold rounded">
                        Free Shipping
                    </span>
                    )}
                </div>
                </div>

                <div className="prose dark:prose-invert mb-8 text-zinc-700 dark:text-zinc-300 leading-relaxed">
                <p>{product.description}</p>
                <p>
                    Designed to aid in your spiritual walk, this {product.name.toLowerCase()} is crafted with premium materials to ensure durability and beauty. Perfect for personal use or as a thoughtful gift.
                </p>
                </div>

                {/* Actions */}
                <div className="flex flex-col gap-4 mb-10 pb-10 border-b border-zinc-200 dark:border-zinc-800">
                <div className="flex flex-col sm:flex-row gap-4">
                    <button 
                    onClick={() => onAddToCart(product)}
                    className="flex-1 py-4 bg-brand-600 hover:bg-brand-700 text-white font-bold rounded-xl shadow-lg shadow-brand-600/20 transition-all flex items-center justify-center gap-3"
                    >
                    <ShoppingBag size={20} /> Add to Cart
                    </button>
                    <button 
                    onClick={() => onToggleWishlist(product)}
                    className={`px-6 py-4 border-2 font-bold rounded-xl transition-all flex items-center justify-center gap-2 ${
                        isWishlisted 
                        ? 'border-brand-600 bg-brand-50 text-brand-600 dark:bg-brand-900/20' 
                        : 'border-zinc-200 dark:border-zinc-700 text-zinc-700 dark:text-zinc-300 hover:border-brand-600 hover:text-brand-600'
                    }`}
                    >
                    <Heart size={20} fill={isWishlisted ? "currentColor" : "none"} />
                    </button>
                </div>
                
                <button 
                    onClick={() => setIsSubscribeModalOpen(true)}
                    className="w-full py-3 bg-zinc-100 dark:bg-zinc-800 text-zinc-900 dark:text-white font-medium rounded-xl hover:bg-zinc-200 dark:hover:bg-zinc-700 transition-colors flex items-center justify-center gap-2"
                >
                    <Bell size={18} /> Notify me about updates
                </button>
                </div>

                {/* Features/Trust */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="flex items-start gap-3">
                    <Truck className="text-brand-600 mt-1" size={20} />
                    <div>
                    <h4 className="font-bold text-zinc-900 dark:text-white text-sm">Fast Delivery</h4>
                    <p className="text-xs text-zinc-600 dark:text-zinc-400">Ships within 24 hours</p>
                    </div>
                </div>
                <div className="flex items-start gap-3">
                    <ShieldCheck className="text-brand-600 mt-1" size={20} />
                    <div>
                    <h4 className="font-bold text-zinc-900 dark:text-white text-sm">Satisfaction Guarantee</h4>
                    <p className="text-xs text-zinc-600 dark:text-zinc-400">30-day return policy</p>
                    </div>
                </div>
                <div className="flex items-start gap-3">
                    <Check className="text-brand-600 mt-1" size={20} />
                    <div>
                    <h4 className="font-bold text-zinc-900 dark:text-white text-sm">Premium Quality</h4>
                    <p className="text-xs text-zinc-600 dark:text-zinc-400">Ethically sourced materials</p>
                    </div>
                </div>
                </div>
            </div>
            </div>
        )}

        {/* Recently Viewed */}
        <div className="border-t border-zinc-200 dark:border-zinc-800 pt-16 mb-16">
            <h2 className="text-2xl font-serif font-bold text-zinc-900 dark:text-white mb-8">Recently Viewed</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
              {isLoading ? (
                   Array.from({ length: 3 }).map((_, i) => <ProductCardSkeleton key={i} />)
              ) : (
                  recentProducts.length > 0 ? recentProducts.map(p => (
                    <ProductCard 
                      key={p.id} 
                      product={p} 
                      onAddToCart={onAddToCart}
                      isWishlisted={wishlistItems.some(item => item.id === p.id)}
                      onToggleWishlist={onToggleWishlist}
                      onProductClick={onProductClick}
                    />
                  )) : (
                      <p className="text-zinc-500 col-span-3">No recently viewed items.</p>
                  )
              )}
            </div>
        </div>

        {/* Related Products */}
        <div className="border-t border-zinc-200 dark:border-zinc-800 pt-16">
            <h2 className="text-2xl font-serif font-bold text-zinc-900 dark:text-white mb-8">You Might Also Like</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
              {isLoading ? (
                   Array.from({ length: 3 }).map((_, i) => <ProductCardSkeleton key={i} />)
              ) : (
                  relatedProducts.map(p => (
                    <ProductCard 
                      key={p.id} 
                      product={p} 
                      onAddToCart={onAddToCart}
                      isWishlisted={wishlistItems.some(item => item.id === p.id)}
                      onToggleWishlist={onToggleWishlist}
                      onProductClick={onProductClick}
                    />
                  ))
              )}
            </div>
        </div>

      </div>

      {/* Subscribe Modal */}
      {isSubscribeModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div 
            className="absolute inset-0 bg-black/60 backdrop-blur-sm" 
            onClick={() => setIsSubscribeModalOpen(false)}
          ></div>
          <div className="relative w-full max-w-md bg-white dark:bg-zinc-900 rounded-2xl p-8 shadow-2xl animate-in zoom-in-95 duration-200">
            <button 
              onClick={() => setIsSubscribeModalOpen(false)}
              className="absolute top-4 right-4 text-zinc-400 hover:text-zinc-600 dark:hover:text-zinc-200"
            >
              <X size={20} />
            </button>
            <div className="text-center mb-6">
              <div className="w-12 h-12 bg-brand-100 dark:bg-brand-900/30 text-brand-600 rounded-full flex items-center justify-center mx-auto mb-4">
                <Bell size={24} />
              </div>
              <h3 className="text-2xl font-serif font-bold text-zinc-900 dark:text-white">Stay Updated</h3>
              <p className="text-zinc-600 dark:text-zinc-400 mt-2">
                Enter your email to receive notifications about {product.name} and other treasures.
              </p>
            </div>
            <form onSubmit={handleSubscribe}>
              <input 
                type="email" 
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="your@email.com"
                className="w-full px-4 py-3 rounded-xl bg-zinc-50 dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 focus:ring-2 focus:ring-brand-600 outline-none mb-4 dark:text-white"
              />
              <button 
                type="submit"
                className="w-full py-3 bg-brand-600 hover:bg-brand-700 text-white font-bold rounded-xl transition-colors"
              >
                Subscribe
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};