import React from 'react';
import { CartItem, View } from '../types';
import { Trash2, Minus, Plus, ArrowLeft, ShieldCheck } from 'lucide-react';

interface CartPageProps {
  items: CartItem[];
  onUpdateQuantity: (id: string, newQuantity: number) => void;
  onRemoveItem: (id: string) => void;
  onNavigate: (view: View) => void;
}

export const CartPage: React.FC<CartPageProps> = ({ items, onUpdateQuantity, onRemoveItem, onNavigate }) => {
  const subtotal = items.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const shipping = subtotal > 100 ? 0 : 15;
  const total = subtotal + shipping;

  if (items.length === 0) {
    return (
      <div className="min-h-screen pt-24 pb-12 flex flex-col items-center justify-center bg-zinc-50 dark:bg-zinc-950 px-4">
        <div className="w-24 h-24 bg-zinc-200 dark:bg-zinc-800 rounded-full flex items-center justify-center mb-6 text-zinc-400">
            <ShoppingBagIcon size={48} />
        </div>
        <h1 className="text-2xl font-bold text-zinc-900 dark:text-white mb-2">Your Cart is Empty</h1>
        <p className="text-zinc-600 dark:text-zinc-400 mb-8 text-center max-w-md">
            Looks like you haven't added anything to your cart yet. Browse our shop to find the perfect tools for your journey.
        </p>
        <button 
            onClick={() => onNavigate('shop')}
            className="px-8 py-3 bg-brand-600 hover:bg-brand-700 text-white font-medium rounded-lg transition-all"
        >
            Start Shopping
        </button>
      </div>
    );
  }

  return (
    <div className="min-h-screen pt-24 pb-24 bg-zinc-50 dark:bg-zinc-950">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex items-center gap-2 mb-8 text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-white cursor-pointer w-fit" onClick={() => onNavigate('shop')}>
            <ArrowLeft size={18} />
            <span>Continue Shopping</span>
        </div>

        <h1 className="text-3xl font-bold text-zinc-900 dark:text-white mb-8">Shopping Cart</h1>

        <div className="flex flex-col lg:flex-row gap-12">
            
            {/* Cart Items List */}
            <div className="flex-1 bg-white dark:bg-zinc-900 rounded-2xl shadow-sm border border-zinc-200 dark:border-zinc-800 overflow-hidden">
                <div className="hidden md:grid grid-cols-12 gap-4 p-4 border-b border-zinc-100 dark:border-zinc-800 bg-zinc-50/50 dark:bg-zinc-950/30 text-xs font-semibold uppercase tracking-wider text-zinc-500">
                    <div className="col-span-6">Product</div>
                    <div className="col-span-2 text-center">Price</div>
                    <div className="col-span-2 text-center">Quantity</div>
                    <div className="col-span-2 text-right">Total</div>
                </div>

                <div className="divide-y divide-zinc-100 dark:divide-zinc-800">
                    {items.map(item => (
                        <div key={item.id} className="p-6 grid grid-cols-1 md:grid-cols-12 gap-6 md:gap-4 items-center group">
                            
                            {/* Product Info */}
                            <div className="col-span-1 md:col-span-6 flex gap-4">
                                <div className="w-20 h-24 bg-zinc-100 dark:bg-zinc-800 rounded-lg overflow-hidden flex-shrink-0">
                                    <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                                </div>
                                <div>
                                    <h3 className="font-semibold text-zinc-900 dark:text-white text-lg md:text-base">{item.name}</h3>
                                    <p className="text-sm text-zinc-600 dark:text-zinc-400 mb-2">{item.category}</p>
                                    <button 
                                        onClick={() => onRemoveItem(item.id)}
                                        className="text-xs text-red-500 hover:text-red-700 flex items-center gap-1 md:hidden"
                                    >
                                        <Trash2 size={12} /> Remove
                                    </button>
                                </div>
                            </div>

                            {/* Price */}
                            <div className="col-span-1 md:col-span-2 md:text-center text-sm text-zinc-600 dark:text-zinc-400 flex justify-between md:block">
                                <span className="md:hidden font-medium">Price:</span>
                                ₦{item.price.toFixed(2)}
                            </div>

                            {/* Quantity */}
                            <div className="col-span-1 md:col-span-2 flex md:justify-center justify-between items-center">
                                <span className="md:hidden font-medium text-sm text-zinc-600 dark:text-zinc-400">Qty:</span>
                                <div className="flex items-center gap-3 bg-zinc-100 dark:bg-zinc-800 rounded-lg p-1">
                                    <button 
                                        onClick={() => onUpdateQuantity(item.id, item.quantity - 1)}
                                        className="p-1 text-zinc-500 hover:text-zinc-900 dark:hover:text-white transition-colors disabled:opacity-50"
                                        disabled={item.quantity <= 1}
                                    >
                                        <Minus size={14} />
                                    </button>
                                    <span className="text-sm font-medium w-6 text-center dark:text-white">{item.quantity}</span>
                                    <button 
                                        onClick={() => onUpdateQuantity(item.id, item.quantity + 1)}
                                        className="p-1 text-zinc-500 hover:text-zinc-900 dark:hover:text-white transition-colors"
                                    >
                                        <Plus size={14} />
                                    </button>
                                </div>
                            </div>

                            {/* Subtotal & Actions */}
                            <div className="col-span-1 md:col-span-2 flex justify-between md:justify-end items-center gap-4">
                                <span className="md:hidden font-medium text-sm text-zinc-600 dark:text-zinc-400">Total:</span>
                                <span className="font-bold text-zinc-900 dark:text-white">
                                    ₦{(item.price * item.quantity).toFixed(2)}
                                </span>
                                <button 
                                    onClick={() => onRemoveItem(item.id)}
                                    className="text-zinc-400 hover:text-red-500 transition-colors hidden md:block opacity-0 group-hover:opacity-100"
                                    title="Remove Item"
                                >
                                    <Trash2 size={18} />
                                </button>
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            {/* Order Summary */}
            <div className="w-full lg:w-96 flex-shrink-0">
                <div className="bg-white dark:bg-zinc-900 rounded-2xl p-6 shadow-sm border border-zinc-200 dark:border-zinc-800 sticky top-24">
                    <h2 className="text-lg font-bold text-zinc-900 dark:text-white mb-6">Order Summary</h2>
                    
                    <div className="space-y-4 text-sm">
                        <div className="flex justify-between text-zinc-700 dark:text-zinc-300">
                            <span>Subtotal</span>
                            <span>₦{subtotal.toFixed(2)}</span>
                        </div>
                        <div className="flex justify-between text-zinc-700 dark:text-zinc-300">
                            <span>Shipping</span>
                            <span>{shipping === 0 ? 'Free' : `₦${shipping.toFixed(2)}`}</span>
                        </div>
                        {shipping > 0 && (
                            <div className="text-xs text-brand-600 italic">
                                Add ₦{(100 - subtotal).toFixed(2)} more for free shipping
                            </div>
                        )}
                        <div className="pt-4 border-t border-zinc-100 dark:border-zinc-800 flex justify-between items-end">
                            <span className="font-bold text-zinc-900 dark:text-white">Total</span>
                            <span className="text-2xl font-bold text-zinc-900 dark:text-white">₦{total.toFixed(2)}</span>
                        </div>
                    </div>

                    <button className="w-full mt-8 py-4 bg-brand-600 hover:bg-brand-700 text-white font-bold rounded-xl transition-all shadow-lg shadow-brand-600/20">
                        Proceed to Checkout
                    </button>

                    <div className="mt-6 flex items-center justify-center gap-2 text-zinc-400 text-xs">
                        <ShieldCheck size={14} />
                        <span>Secure SSL Encryption</span>
                    </div>
                </div>
            </div>
        </div>
      </div>
    </div>
  );
};

// Helper icon for empty state
const ShoppingBagIcon = ({ size }: { size: number }) => (
    <svg 
        xmlns="http://www.w3.org/2000/svg" 
        width={size} 
        height={size} 
        viewBox="0 0 24 24" 
        fill="none" 
        stroke="currentColor" 
        strokeWidth="2" 
        strokeLinecap="round" 
        strokeLinejoin="round"
    >
        <path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z" />
        <path d="M3 6h18" />
        <path d="M16 10a4 4 0 0 1-8 0" />
    </svg>
);