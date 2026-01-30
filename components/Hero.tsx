import React, { useRef, useEffect } from 'react';
import { ArrowRight } from 'lucide-react';
import { products } from '../services/productService';
import { View } from '../types';

interface HeroProps {
  onNavigate: (view: View) => void;
}

export const Hero: React.FC<HeroProps> = ({ onNavigate }) => {
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const scrollContainer = scrollRef.current;
    if (!scrollContainer) return;

    let animationFrameId: number;
    // Start slightly scrolled to show movement immediately if desired, or 0.
    let scrollPos = 0; 
    let direction = 0.8; // Speed of scroll. Positive = scrolling right (content moves left).
    let isHovering = false;

    const scroll = () => {
      if (!scrollContainer || isHovering) {
        animationFrameId = requestAnimationFrame(scroll);
        return;
      }

      scrollPos += direction;
      scrollContainer.scrollLeft = scrollPos;

      // Max scrollable width
      const maxScroll = scrollContainer.scrollWidth - scrollContainer.clientWidth;

      // Ping-pong logic
      if (scrollPos >= maxScroll) {
        direction = -0.8; // Reverse: scroll left (content moves right)
        scrollPos = maxScroll; // Clamp
      } else if (scrollPos <= 0) {
        direction = 0.8; // Reverse: scroll right (content moves left)
        scrollPos = 0; // Clamp
      }

      animationFrameId = requestAnimationFrame(scroll);
    };

    // Add hover listeners to pause animation
    const onMouseEnter = () => { isHovering = true; };
    const onMouseLeave = () => { isHovering = false; };

    scrollContainer.addEventListener('mouseenter', onMouseEnter);
    scrollContainer.addEventListener('mouseleave', onMouseLeave);

    animationFrameId = requestAnimationFrame(scroll);

    return () => {
      cancelAnimationFrame(animationFrameId);
      scrollContainer.removeEventListener('mouseenter', onMouseEnter);
      scrollContainer.removeEventListener('mouseleave', onMouseLeave);
    };
  }, []);

  return (
    <div className="relative min-h-screen pt-20 flex flex-col lg:flex-row items-center overflow-hidden bg-zinc-100 dark:bg-zinc-900">
      
      {/* Left Content */}
      <div className="w-full lg:w-1/2 px-6 md:px-12 py-16 lg:py-0 z-10 flex flex-col justify-center h-full">
        <div className="max-w-xl relative">
          {/* Decorative element */}
          <div className="absolute -left-12 -top-12 w-24 h-24 bg-brand-600/10 rounded-full blur-2xl"></div>

          <span className="inline-block py-1 px-3 rounded-full bg-brand-100 dark:bg-brand-900/30 text-brand-700 dark:text-brand-400 text-xs font-semibold tracking-wider uppercase mb-6 animate-in slide-in-from-bottom-4 fade-in duration-700">
            New Collection 2024
          </span>
          <h1 className="text-5xl md:text-7xl font-serif font-bold text-zinc-900 dark:text-white leading-[1.1] mb-6 animate-in slide-in-from-bottom-6 fade-in duration-700 delay-100">
            Tools for Learning & <span className="text-brand-600 italic">Creativity.</span>
          </h1>
          <p className="text-lg text-zinc-600 dark:text-zinc-400 mb-8 leading-relaxed animate-in slide-in-from-bottom-8 fade-in duration-700 delay-200">
            Faith-centered books, journals, and study tools designed for focus, depth, and intentional living. Elevate your quiet time with purpose.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 animate-in slide-in-from-bottom-10 fade-in duration-700 delay-300">
            <button 
              onClick={() => onNavigate('shop')}
              className="px-8 py-4 bg-brand-600 hover:bg-brand-700 text-white font-medium rounded-lg transition-all shadow-lg shadow-brand-600/20 flex items-center justify-center gap-2 group"
            >
              Shop Now
              <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
            </button>
            <button 
              onClick={() => onNavigate('shop')}
              className="px-8 py-4 bg-transparent border border-zinc-300 dark:border-zinc-700 text-zinc-900 dark:text-white font-medium rounded-lg hover:bg-zinc-200 dark:hover:bg-zinc-800 transition-all flex items-center justify-center"
            >
              View Study Kits
            </button>
          </div>
        </div>
      </div>

      {/* Right Content - Product Showcase */}
      <div className="w-full lg:w-1/2 h-full relative lg:absolute lg:right-0 lg:top-0 lg:bottom-0 flex items-center">
        {/* Gradient Overlay for Fade Effect */}
        <div className="absolute inset-y-0 left-0 bg-gradient-to-r from-zinc-100 via-transparent to-transparent dark:from-zinc-900 z-10 pointer-events-none w-24 lg:w-40"></div>
        <div className="absolute inset-y-0 right-0 bg-gradient-to-l from-zinc-100 via-transparent to-transparent dark:from-zinc-900 z-10 pointer-events-none w-24 lg:w-40"></div>

        <div 
          ref={scrollRef}
          className="flex gap-8 overflow-x-auto scrollbar-hide py-12 px-6 lg:px-0 w-full items-center"
          // Removed scrollBehavior to prevent conflict with JS animation
        >
          {/* We duplicate the products array to ensure enough content to scroll */}
          {[...products, ...products].map((product, idx) => (
            <div 
              key={`${product.id}-${idx}`} 
              className="flex-shrink-0 w-72 md:w-80 h-[450px] relative rounded-2xl overflow-hidden shadow-2xl group cursor-pointer transform transition-transform duration-500 hover:-translate-y-2"
              onClick={() => onNavigate('shop')}
            >
              <img 
                src={product.image} 
                alt={product.name} 
                className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-1000" 
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent opacity-80 group-hover:opacity-90 transition-opacity"></div>
              <div className="absolute bottom-0 left-0 p-8 transform translate-y-2 group-hover:translate-y-0 transition-transform duration-300">
                <p className="text-brand-400 text-xs font-bold uppercase tracking-wider mb-2">{product.category}</p>
                <h3 className="text-white font-serif font-bold text-2xl leading-tight">{product.name}</h3>
                <p className="text-zinc-300 text-sm mt-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300 line-clamp-2">
                  {product.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};