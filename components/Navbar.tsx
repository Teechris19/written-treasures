import React, { useState, useEffect } from 'react';
import { ShoppingBag, Moon, Sun, Menu, X, Search, User, Heart } from 'lucide-react';
import { FeatherIcon } from './FeatherIcon';
import { View } from '../types';

interface NavbarProps {
  cartItemCount: number;
  wishlistCount: number;
  onNavigate: (view: View) => void;
  currentView: View;
  theme: 'dark' | 'light';
  toggleTheme: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ cartItemCount, wishlistCount, onNavigate, currentView, theme, toggleTheme }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNav = (view: View) => {
    onNavigate(view);
    setIsMobileMenuOpen(false);
    window.scrollTo(0, 0);
  };

  const navItems: { label: string; view: View }[] = [
    { label: 'Home', view: 'home' },
    { label: 'Shop', view: 'shop' },
    { label: 'Book Club', view: 'book-club' },
    { label: 'Community', view: 'community' },
    { label: 'About', view: 'about' },
  ];

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${isScrolled ? 'bg-white/95 dark:bg-zinc-950/95 backdrop-blur-xl shadow-sm border-b border-zinc-200/50 dark:border-zinc-800/50 py-2' : 'bg-transparent py-4'}`}>
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        
        {/* Brand Logo */}
        <button onClick={() => handleNav('home')} className="group flex items-center gap-3 z-50">
          <div className="text-brand-600 transition-transform duration-500 group-hover:rotate-[360deg] group-hover:scale-110 drop-shadow-sm">
            <FeatherIcon size={32} />
          </div>
          <span className="text-2xl font-serif font-bold tracking-tight text-brand-600 group-hover:text-brand-700 transition-colors">
            Written Treasures
          </span>
        </button>

        {/* Desktop Links */}
        <div className="hidden lg:flex items-center gap-1 bg-zinc-100/80 dark:bg-zinc-900/80 p-1.5 rounded-full border border-white/20 backdrop-blur-md shadow-inner">
          {navItems.map((item) => (
            <button 
              key={item.view}
              onClick={() => handleNav(item.view)}
              className={`px-5 py-2 rounded-full text-sm font-medium transition-all duration-300 relative ${currentView === item.view ? 'bg-white dark:bg-zinc-800 text-brand-600 shadow-sm' : 'text-zinc-600 dark:text-zinc-400 hover:text-brand-600 hover:bg-white/50 dark:hover:bg-zinc-800/50'}`}
            >
              {item.label}
            </button>
          ))}
        </div>

        {/* Actions */}
        <div className="flex items-center gap-2 md:gap-4">
          
          {/* Search Toggle */}
          <div className="relative hidden md:block">
            <div className={`flex items-center transition-all duration-300 ${isSearchOpen ? 'w-64 px-3 bg-zinc-100 dark:bg-zinc-900 ring-1 ring-brand-200' : 'w-10 bg-transparent'} h-10 rounded-full overflow-hidden`}>
              <button 
                onClick={() => setIsSearchOpen(!isSearchOpen)}
                className="text-zinc-600 dark:text-zinc-400 hover:text-brand-600 transition-colors flex-shrink-0 w-10 h-10 flex items-center justify-center"
              >
                <Search size={20} />
              </button>
              <input 
                type="text" 
                placeholder="Search treasures..." 
                className={`bg-transparent border-none outline-none text-sm text-zinc-900 dark:text-zinc-100 placeholder-zinc-500 w-full ${!isSearchOpen && 'opacity-0 pointer-events-none'}`}
              />
            </div>
          </div>

          <button 
            onClick={() => handleNav('wishlist')}
            className={`hidden md:flex relative p-2.5 rounded-full hover:bg-zinc-100 dark:hover:bg-zinc-900 transition-colors ${currentView === 'wishlist' ? 'text-brand-600' : 'text-zinc-600 dark:text-zinc-400'}`}
          >
            <Heart size={20} />
            {wishlistCount > 0 && (
              <span className="absolute top-1 right-1 flex h-2.5 w-2.5 items-center justify-center rounded-full bg-brand-600 ring-2 ring-white dark:ring-zinc-950"></span>
            )}
          </button>

          <button 
            onClick={() => handleNav('profile')}
            className={`hidden md:flex p-2.5 rounded-full hover:bg-zinc-100 dark:hover:bg-zinc-900 transition-colors ${currentView === 'profile' ? 'text-brand-600' : 'text-zinc-600 dark:text-zinc-400'}`}
          >
            <User size={20} />
          </button>

          <div className="h-6 w-px bg-zinc-200 dark:bg-zinc-800 hidden md:block"></div>

          <button 
            onClick={toggleTheme} 
            className="p-2.5 rounded-full hover:bg-zinc-100 dark:hover:bg-zinc-900 text-zinc-600 dark:text-zinc-400 transition-colors"
            aria-label="Toggle Theme"
          >
            {theme === 'dark' ? <Sun size={20} /> : <Moon size={20} />}
          </button>

          <button 
            onClick={() => handleNav('cart')}
            className={`relative p-2.5 rounded-full hover:bg-zinc-100 dark:hover:bg-zinc-900 transition-colors group ${currentView === 'cart' ? 'text-brand-600 bg-brand-50 dark:bg-brand-900/20' : 'text-zinc-600 dark:text-zinc-400'}`}
            aria-label="Open Cart"
          >
            <ShoppingBag size={20} />
            {cartItemCount > 0 && (
              <span className="absolute top-0 right-0 flex h-4 w-4 items-center justify-center rounded-full bg-brand-600 text-[10px] font-bold text-white shadow ring-2 ring-white dark:ring-zinc-950 animate-bounce">
                {cartItemCount}
              </span>
            )}
          </button>

          {/* Mobile Menu Toggle */}
          <button 
            className="lg:hidden p-2 text-zinc-700 dark:text-zinc-300"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="lg:hidden absolute top-20 left-0 right-0 bg-white dark:bg-zinc-950 border-b border-zinc-200 dark:border-zinc-800 p-6 flex flex-col gap-4 shadow-xl animate-in slide-in-from-top-5 duration-200 h-[calc(100vh-80px)] overflow-y-auto">
           {navItems.map((item) => (
             <button 
               key={item.view}
               onClick={() => handleNav(item.view)}
               className={`text-2xl font-serif font-bold text-left transition-colors ${currentView === item.view ? 'text-brand-600 italic' : 'text-zinc-800 dark:text-zinc-200 hover:text-brand-600'}`}
             >
               {item.label}
             </button>
           ))}
          
          <div className="h-px bg-zinc-200 dark:bg-zinc-800 my-4"></div>
          
          <button 
            onClick={() => handleNav('wishlist')}
            className="flex items-center gap-3 text-lg font-medium text-zinc-600 dark:text-zinc-400 hover:text-brand-600"
          >
            <Heart size={20} /> Wishlist ({wishlistCount})
          </button>

          <button 
            onClick={() => handleNav('cart')}
            className="flex items-center gap-3 text-lg font-medium text-zinc-600 dark:text-zinc-400 hover:text-brand-600"
          >
            <ShoppingBag size={20} /> Cart ({cartItemCount})
          </button>
          
          <button 
            onClick={() => handleNav('profile')}
            className="flex items-center gap-3 text-lg font-medium text-zinc-600 dark:text-zinc-400 hover:text-brand-600"
          >
            <User size={20} /> Account
          </button>

          <div className="relative mt-4">
            <Search size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-zinc-400" />
            <input type="text" placeholder="Search products..." className="w-full bg-zinc-100 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-lg py-3 pl-10 pr-4 outline-none focus:border-brand-600 focus:ring-1 focus:ring-brand-600" />
          </div>
        </div>
      )}
    </nav>
  );
};