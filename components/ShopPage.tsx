import React, { useState, useMemo, useEffect } from 'react';
import { ProductCard } from './ProductCard';
import { ProductCardSkeleton } from './Skeletons';
import { products, bundles } from '../services/productService';
import { Product } from '../types';
import { SlidersHorizontal, ChevronDown, Check, Star, TrendingUp, Tag, Sparkles, Award } from 'lucide-react';

interface ShopPageProps {
  onAddToCart: (product: Product) => void;
  wishlistItems: Product[];
  onToggleWishlist: (product: Product) => void;
  onProductClick: (product: Product) => void;
}

export const ShopPage: React.FC<ShopPageProps> = ({ onAddToCart, wishlistItems, onToggleWishlist, onProductClick }) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [sortOption, setSortOption] = useState<string>('featured');
  const [priceRange, setPriceRange] = useState<number>(200);
  
  // Advanced filters state
  const [filters, setFilters] = useState({
      newArrivals: false,
      bestSellers: false,
      onSale: false
  });

  const [isLoading, setIsLoading] = useState(true);

  // Simulate data fetching
  useEffect(() => {
    const timer = setTimeout(() => {
        setIsLoading(false);
    }, 1200); // 1.2s simulated delay
    return () => clearTimeout(timer);
  }, []);

  const allProducts = [...products, ...bundles];
  const categories = ['All', ...new Set(allProducts.map(p => p.category))];

  const filteredProducts = useMemo(() => {
    let filtered = allProducts;
    
    // Category Filter
    if (selectedCategory !== 'All') {
      filtered = filtered.filter(p => p.category === selectedCategory);
    }

    // Price Filter
    filtered = filtered.filter(p => p.price <= priceRange);

    // Advanced Filters
    if (filters.newArrivals) filtered = filtered.filter(p => p.isNew);
    if (filters.bestSellers) filtered = filtered.filter(p => p.isBestSeller);
    if (filters.onSale) filtered = filtered.filter(p => p.isOnSale);

    // Sorting
    if (sortOption === 'price-low') {
      filtered.sort((a, b) => a.price - b.price);
    } else if (sortOption === 'price-high') {
      filtered.sort((a, b) => b.price - a.price);
    } else if (sortOption === 'name') {
      filtered.sort((a, b) => a.name.localeCompare(b.name));
    }
    return filtered;
  }, [selectedCategory, sortOption, priceRange, filters, allProducts]);

  return (
    <div className="min-h-screen bg-zinc-50 dark:bg-zinc-950">
      
      {/* Premium Hero Section */}
      <div className="relative h-[60vh] min-h-[500px] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0">
             <img 
                src="https://images.unsplash.com/photo-1507842217121-9e87bd229e27?q=80&w=2574&auto=format&fit=crop" 
                alt="Library background" 
                className="w-full h-full object-cover transition-transform duration-[20s] hover:scale-110"
             />
             <div className="absolute inset-0 bg-gradient-to-b from-zinc-900/60 via-zinc-900/40 to-zinc-50 dark:to-zinc-950"></div>
        </div>
        <div className="relative z-10 text-center max-w-4xl px-6 animate-in fade-in zoom-in duration-1000">
            <h1 className="text-6xl md:text-8xl font-serif font-bold text-white mb-6 tracking-tight drop-shadow-2xl">
                The <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-300 to-brand-600 italic">Collection</span>
            </h1>
            <p className="text-xl md:text-2xl text-zinc-100 font-light leading-relaxed max-w-2xl mx-auto drop-shadow-md">
                Timeless tools for the modern believer. <br/>
                <span className="text-white/80 text-lg mt-2 block font-serif italic">Curated for depth, devotion, and daily worship.</span>
            </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 -mt-20 relative z-20 pb-24">
        
        {/* Spotlight Section */}
        <div className="bg-white dark:bg-zinc-900 rounded-2xl shadow-2xl border border-zinc-200 dark:border-zinc-800 p-8 md:p-12 mb-16 flex flex-col md:flex-row items-center gap-12">
            <div className="flex-1 space-y-6">
                <div className="flex items-center gap-2 text-brand-600 font-bold uppercase tracking-widest text-xs">
                    <Star size={14} fill="currentColor" /> Editor's Choice
                </div>
                <h2 className="text-4xl font-serif font-bold text-zinc-900 dark:text-white">Olive Branch Study Bible</h2>
                <p className="text-zinc-700 dark:text-zinc-300 text-lg leading-relaxed">
                    Experience scripture like never before with our premium leather-bound ESV Study Bible. Features wide margins for journaling, thick cream paper, and lay-flat binding.
                </p>
                <div className="flex items-center gap-4 pt-2">
                    <button onClick={() => onAddToCart(allProducts.find(p => p.id === '2')!)} className="px-8 py-3 bg-brand-600 text-white font-medium rounded-lg hover:bg-brand-700 transition-colors shadow-lg shadow-brand-600/30">
                        Add to Cart - ₦85.00
                    </button>
                    <span className="text-sm text-zinc-600 dark:text-zinc-400">Free Shipping Included</span>
                </div>
            </div>
            <div className="w-full md:w-1/3 aspect-[3/4] rounded-xl overflow-hidden shadow-2xl rotate-3 hover:rotate-0 transition-transform duration-500 ring-1 ring-black/10">
                <img src="https://picsum.photos/seed/bible1/600/800" className="w-full h-full object-cover" alt="Featured Product" />
            </div>
        </div>

        <div className="flex flex-col lg:flex-row gap-12">
            
            {/* Sidebar Filters */}
            <aside className="w-full lg:w-72 flex-shrink-0 space-y-8">
                <div className="sticky top-24 space-y-8">
                    {/* Filter Collections */}
                     <div className="bg-white dark:bg-zinc-900 p-6 rounded-xl border border-zinc-200 dark:border-zinc-800 shadow-sm">
                        <div className="flex items-center justify-between mb-6">
                             <h3 className="font-serif font-semibold text-lg text-zinc-900 dark:text-white">Filter By</h3>
                             <SlidersHorizontal size={16} className="text-zinc-400" />
                        </div>
                        
                        <div className="space-y-4">
                            <label className="flex items-center justify-between group cursor-pointer">
                                <div className="flex items-center gap-3">
                                    <div className={`w-5 h-5 rounded border flex items-center justify-center transition-colors ${filters.newArrivals ? 'bg-brand-600 border-brand-600 text-white' : 'border-zinc-300 dark:border-zinc-600 bg-transparent'}`}>
                                        {filters.newArrivals && <Check size={12} />}
                                    </div>
                                    <div className="flex items-center gap-2 text-zinc-700 dark:text-zinc-300 group-hover:text-brand-600 transition-colors">
                                        <Sparkles size={16} />
                                        <span className="text-sm font-medium">New Arrivals</span>
                                    </div>
                                </div>
                                <input 
                                    type="checkbox" 
                                    className="hidden"
                                    checked={filters.newArrivals}
                                    onChange={() => setFilters(prev => ({...prev, newArrivals: !prev.newArrivals}))}
                                />
                            </label>

                            <label className="flex items-center justify-between group cursor-pointer">
                                <div className="flex items-center gap-3">
                                    <div className={`w-5 h-5 rounded border flex items-center justify-center transition-colors ${filters.bestSellers ? 'bg-brand-600 border-brand-600 text-white' : 'border-zinc-300 dark:border-zinc-600 bg-transparent'}`}>
                                        {filters.bestSellers && <Check size={12} />}
                                    </div>
                                    <div className="flex items-center gap-2 text-zinc-700 dark:text-zinc-300 group-hover:text-brand-600 transition-colors">
                                        <Award size={16} />
                                        <span className="text-sm font-medium">Best Sellers</span>
                                    </div>
                                </div>
                                <input 
                                    type="checkbox" 
                                    className="hidden"
                                    checked={filters.bestSellers}
                                    onChange={() => setFilters(prev => ({...prev, bestSellers: !prev.bestSellers}))}
                                />
                            </label>

                            <label className="flex items-center justify-between group cursor-pointer">
                                <div className="flex items-center gap-3">
                                    <div className={`w-5 h-5 rounded border flex items-center justify-center transition-colors ${filters.onSale ? 'bg-brand-600 border-brand-600 text-white' : 'border-zinc-300 dark:border-zinc-600 bg-transparent'}`}>
                                        {filters.onSale && <Check size={12} />}
                                    </div>
                                    <div className="flex items-center gap-2 text-zinc-700 dark:text-zinc-300 group-hover:text-brand-600 transition-colors">
                                        <Tag size={16} />
                                        <span className="text-sm font-medium">On Sale</span>
                                    </div>
                                </div>
                                <input 
                                    type="checkbox" 
                                    className="hidden"
                                    checked={filters.onSale}
                                    onChange={() => setFilters(prev => ({...prev, onSale: !prev.onSale}))}
                                />
                            </label>
                        </div>
                     </div>

                    {/* Categories */}
                    <div className="bg-white dark:bg-zinc-900 p-6 rounded-xl border border-zinc-200 dark:border-zinc-800 shadow-sm">
                        <div className="flex items-center justify-between mb-6">
                             <h3 className="font-serif font-semibold text-lg text-zinc-900 dark:text-white">Categories</h3>
                        </div>
                        
                        <div className="space-y-2">
                            {categories.map(cat => (
                                <button
                                    key={cat}
                                    onClick={() => setSelectedCategory(cat)}
                                    className={`w-full flex items-center justify-between px-3 py-2 rounded-lg text-sm transition-all ${
                                        selectedCategory === cat 
                                        ? 'bg-brand-50 dark:bg-brand-900/20 text-brand-700 dark:text-brand-300 font-medium' 
                                        : 'text-zinc-600 dark:text-zinc-400 hover:bg-zinc-50 dark:hover:bg-zinc-800/50 hover:text-zinc-900 dark:hover:text-zinc-200'
                                    }`}
                                >
                                    <span>{cat}</span>
                                    {selectedCategory === cat && <Check size={14} />}
                                </button>
                            ))}
                        </div>

                        <div className="my-6 border-t border-zinc-100 dark:border-zinc-800"></div>

                        {/* Price Range */}
                        <div>
                            <div className="flex justify-between items-center mb-4">
                                 <h4 className="text-xs font-bold text-zinc-500 dark:text-zinc-500 uppercase tracking-widest">Price</h4>
                                 <span className="text-sm font-bold text-zinc-900 dark:text-white">₦{priceRange}</span>
                            </div>
                            <input 
                                type="range" 
                                min="0" 
                                max="200" 
                                value={priceRange} 
                                onChange={(e) => setPriceRange(Number(e.target.value))}
                                className="w-full h-1 bg-zinc-200 dark:bg-zinc-700 rounded-lg appearance-none cursor-pointer accent-brand-600"
                            />
                        </div>
                    </div>
                </div>
            </aside>

            {/* Product Grid Area */}
            <div className="flex-1">
                {/* Top Toolbar */}
                <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-8 pb-4 border-b border-zinc-200 dark:border-zinc-800">
                    <div>
                         <h2 className="text-2xl font-serif font-bold text-zinc-900 dark:text-white">
                            {selectedCategory === 'All' ? 'Full Catalog' : selectedCategory}
                         </h2>
                         <p className="text-sm text-zinc-600 dark:text-zinc-400 mt-1">
                            {isLoading ? 'Searching...' : `${filteredProducts.length} Treasures found`}
                         </p>
                    </div>

                    <div className="flex items-center gap-3">
                        <span className="text-sm font-medium text-zinc-600 dark:text-zinc-400">Sort:</span>
                        <div className="relative group">
                            <select 
                                value={sortOption}
                                onChange={(e) => setSortOption(e.target.value)}
                                className="appearance-none pl-4 pr-10 py-2 bg-transparent border border-zinc-300 dark:border-zinc-700 rounded-full text-sm font-medium text-zinc-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-brand-600 cursor-pointer hover:border-brand-600 transition-colors"
                            >
                                <option value="featured">Featured</option>
                                <option value="price-low">Price: Low to High</option>
                                <option value="price-high">Price: High to Low</option>
                                <option value="name">Name (A-Z)</option>
                            </select>
                            <ChevronDown size={14} className="absolute right-3 top-1/2 -translate-y-1/2 text-zinc-500 pointer-events-none group-hover:text-brand-600" />
                        </div>
                    </div>
                </div>

                {/* Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-12">
                    {isLoading ? (
                         // Render 6 skeletons while loading
                         Array.from({ length: 6 }).map((_, i) => (
                             <ProductCardSkeleton key={i} />
                         ))
                    ) : (
                        filteredProducts.map((product, idx) => (
                            <div key={product.id} className="animate-in fade-in slide-in-from-bottom-8 duration-700" style={{ animationDelay: `${idx * 100}ms`, animationFillMode: 'both' }}>
                                <ProductCard 
                                    product={product} 
                                    onAddToCart={onAddToCart} 
                                    isWishlisted={wishlistItems.some(i => i.id === product.id)}
                                    onToggleWishlist={onToggleWishlist}
                                    onProductClick={onProductClick}
                                />
                            </div>
                        ))
                    )}
                </div>

                {!isLoading && filteredProducts.length === 0 && (
                    <div className="flex flex-col items-center justify-center py-32 text-center bg-white dark:bg-zinc-900 rounded-2xl border border-dashed border-zinc-200 dark:border-zinc-800">
                        <div className="w-16 h-16 bg-zinc-100 dark:bg-zinc-800 rounded-full flex items-center justify-center mb-4 text-zinc-400">
                            <TrendingUp size={24} />
                        </div>
                        <h3 className="text-lg font-bold text-zinc-900 dark:text-white mb-2">No treasures found</h3>
                        <p className="text-zinc-600 dark:text-zinc-400 mb-6">We couldn't find matches for your criteria.</p>
                        <button 
                            onClick={() => {
                                setSelectedCategory('All'); 
                                setPriceRange(200);
                                setFilters({ newArrivals: false, bestSellers: false, onSale: false });
                            }}
                            className="text-brand-600 font-medium hover:underline"
                        >
                            Reset Catalog
                        </button>
                    </div>
                )}
            </div>
        </div>
      </div>
    </div>
  );
};