import React, { useState, useEffect } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { CategoriesSection } from './components/CategoriesSection';
import { Bundles } from './components/Bundles';
import { Testimonials } from './components/Testimonials';
import { Newsletter } from './components/Newsletter';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';
import { ShopPage } from './components/ShopPage';
import { CartPage } from './components/CartPage';
import { AboutPage } from './components/AboutPage';
import { CommunityPage } from './components/CommunityPage';
import { BookClubPage } from './components/BookClubPage';
import { ProfilePage } from './components/ProfilePage';
import { WishlistPage } from './components/WishlistPage';
import { ProductDetailPage } from './components/ProductDetailPage';
import { ToastContainer } from './components/Toast';
import { Product, CartItem, Theme, View, ToastMessage } from './types';

function App() {
  // Theme State
  const [theme, setTheme] = useState<Theme>(() => {
    if (typeof window !== 'undefined' && window.matchMedia('(prefers-color-scheme: dark)').matches) {
      return 'dark';
    }
    return 'dark';
  });

  // Routing State
  const [currentView, setCurrentView] = useState<View>('home');
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);

  // Cart State
  const [cartItems, setCartItems] = useState<CartItem[]>([]);

  // Wishlist State
  const [wishlistItems, setWishlistItems] = useState<Product[]>([]);

  // Toast State
  const [toasts, setToasts] = useState<ToastMessage[]>([]);

  // Apply Theme Effect
  useEffect(() => {
    if (theme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [theme]);

  const toggleTheme = () => {
    setTheme(prev => prev === 'dark' ? 'light' : 'dark');
  };

  // Toast Helper
  const addToast = (message: string, type: 'success' | 'info' = 'success') => {
    const id = Date.now();
    setToasts(prev => [...prev, { id, message, type }]);
  };

  const removeToast = (id: number) => {
    setToasts(prev => prev.filter(t => t.id !== id));
  };

  // Navigation Helper
  const navigateToProduct = (product: Product) => {
    setSelectedProduct(product);
    setCurrentView('product-detail');
    window.scrollTo(0, 0);
  };

  // Cart Handlers
  const addToCart = (product: Product) => {
    setCartItems(prev => {
      const existing = prev.find(item => item.id === product.id);
      if (existing) {
        addToast(`Increased quantity of ${product.name}`);
        return prev.map(item => 
          item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      addToast(`${product.name} added to cart`);
      return [...prev, { ...product, quantity: 1 }];
    });
  };

  const updateQuantity = (id: string, qty: number) => {
    setCartItems(prev => prev.map(item => item.id === id ? { ...item, quantity: qty } : item));
  };

  const removeItem = (id: string) => {
    setCartItems(prev => prev.filter(item => item.id !== id));
    addToast('Item removed from cart', 'info');
  };

  // Wishlist Handler
  const toggleWishlist = (product: Product) => {
    setWishlistItems(prev => {
      const exists = prev.some(item => item.id === product.id);
      if (exists) {
        addToast('Removed from Wishlist', 'info');
        return prev.filter(item => item.id !== product.id);
      }
      addToast('Added to Wishlist');
      return [...prev, product];
    });
  };

  const handleSubscribe = (email: string) => {
    addToast(`Successfully subscribed ${email} to updates!`);
  };

  const cartCount = cartItems.reduce((acc, item) => acc + item.quantity, 0);
  const wishlistCount = wishlistItems.length;

  const renderView = () => {
    switch (currentView) {
      case 'product-detail':
        return selectedProduct ? (
          <ProductDetailPage 
            product={selectedProduct}
            onAddToCart={addToCart}
            isWishlisted={wishlistItems.some(i => i.id === selectedProduct.id)}
            onToggleWishlist={toggleWishlist}
            onNavigate={setCurrentView}
            onProductClick={navigateToProduct}
            wishlistItems={wishlistItems}
            onSubscribe={handleSubscribe}
          />
        ) : <ShopPage 
            onAddToCart={addToCart} 
            wishlistItems={wishlistItems}
            onToggleWishlist={toggleWishlist}
            onProductClick={navigateToProduct}
          />;
      case 'shop':
        return (
          <ShopPage 
            onAddToCart={addToCart} 
            wishlistItems={wishlistItems}
            onToggleWishlist={toggleWishlist}
            onProductClick={navigateToProduct}
          />
        );
      case 'cart':
        return (
          <CartPage 
            items={cartItems} 
            onUpdateQuantity={updateQuantity} 
            onRemoveItem={removeItem} 
            onNavigate={setCurrentView}
          />
        );
      case 'wishlist':
        return (
          <WishlistPage 
            wishlistItems={wishlistItems}
            onAddToCart={addToCart}
            onToggleWishlist={toggleWishlist}
            onNavigate={setCurrentView}
            onProductClick={navigateToProduct}
          />
        );
      case 'about':
        return <AboutPage />;
      case 'community':
        return <CommunityPage />;
      case 'book-club':
        return <BookClubPage />;
      case 'profile':
        return <ProfilePage />;
      case 'home':
      default:
        return (
          <>
            <Hero onNavigate={setCurrentView} />
            <CategoriesSection onNavigate={setCurrentView} />
            <Bundles 
              onAddToCart={addToCart}
              wishlistItems={wishlistItems}
              onToggleWishlist={toggleWishlist}
              onProductClick={navigateToProduct}
            />
            <Testimonials />
            <Newsletter />
            <Contact />
          </>
        );
    }
  };

  return (
    <div className="min-h-screen bg-zinc-50 text-zinc-900 dark:bg-zinc-950 dark:text-zinc-100 font-sans selection:bg-brand-600 selection:text-white flex flex-col">
      <Navbar 
        cartItemCount={cartCount} 
        wishlistCount={wishlistCount}
        onNavigate={setCurrentView}
        currentView={currentView}
        theme={theme}
        toggleTheme={toggleTheme}
      />
      
      <main className="flex-1">
        {renderView()}
      </main>

      <Footer />
      <ToastContainer toasts={toasts} removeToast={removeToast} />
    </div>
  );
}

export default App;