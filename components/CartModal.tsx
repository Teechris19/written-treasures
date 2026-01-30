import React from 'react';
import { X, Minus, Plus, Trash2 } from 'lucide-react';
import { CartItem } from '../types';

interface CartModalProps {
  isOpen: boolean;
  onClose: () => void;
  items: CartItem[];
  onUpdateQuantity: (id: string, newQuantity: number) => void;
  onRemoveItem: (id: string) => void;
}

export const CartModal: React.FC<CartModalProps> = ({ isOpen, onClose, items, onUpdateQuantity, onRemoveItem }) => {
  if (!isOpen) return null;

  const total = items.reduce((sum, item) => sum + item.price * item.quantity, 0);

  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center p-4">
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-black/60 backdrop-blur-sm transition-opacity" 
        onClick={onClose}
      ></div>

      {/* Modal Content */}
      <div className="relative w-full max-w-lg bg-white dark:bg-zinc-900 rounded-2xl shadow-2xl overflow-hidden flex flex-col max-h-[90vh]">
        {/* Header */}
        <div className="p-6 border-b border-zinc-200 dark:border-zinc-800 flex items-center justify-between">
            <h2 className="text-xl font-bold text-zinc-900 dark:text-white">Your Cart ({items.reduce((a,c) => a + c.quantity, 0)})</h2>
            <button 
                onClick={onClose}
                className="p-2 text-zinc-500 hover:text-zinc-900 dark:hover:text-white transition-colors"
            >
                <X size={24} />
            </button>
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto p-6 space-y-6">
            {items.length === 0 ? (
                <div className="text-center py-12">
                    <div className="w-16 h-16 bg-zinc-100 dark:bg-zinc-800 rounded-full flex items-center justify-center mx-auto mb-4 text-zinc-400">
                        <span className="text-2xl">🛒</span>
                    </div>
                    <p className="text-zinc-500 dark:text-zinc-400">Your cart is currently empty.</p>
                    <button onClick={onClose} className="mt-4 text-brand-600 font-medium hover:underline">Start Shopping</button>
                </div>
            ) : (
                items.map(item => (
                    <div key={item.id} className="flex gap-4">
                        <div className="w-20 h-24 bg-zinc-100 dark:bg-zinc-800 rounded-lg overflow-hidden flex-shrink-0">
                            <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                        </div>
                        <div className="flex-1 flex flex-col justify-between">
                            <div>
                                <h3 className="font-semibold text-zinc-900 dark:text-white line-clamp-1">{item.name}</h3>
                                <p className="text-sm text-zinc-500 dark:text-zinc-400">{item.category}</p>
                            </div>
                            <div className="flex items-center justify-between mt-2">
                                <div className="flex items-center gap-3 bg-zinc-100 dark:bg-zinc-800 rounded-lg p-1">
                                    <button 
                                        onClick={() => onUpdateQuantity(item.id, item.quantity - 1)}
                                        className="p-1 text-zinc-500 hover:text-zinc-900 dark:hover:text-white"
                                        disabled={item.quantity <= 1}
                                    >
                                        <Minus size={14} />
                                    </button>
                                    <span className="text-sm font-medium w-4 text-center dark:text-white">{item.quantity}</span>
                                    <button 
                                        onClick={() => onUpdateQuantity(item.id, item.quantity + 1)}
                                        className="p-1 text-zinc-500 hover:text-zinc-900 dark:hover:text-white"
                                    >
                                        <Plus size={14} />
                                    </button>
                                </div>
                                <div className="flex items-center gap-4">
                                    <span className="font-bold text-zinc-900 dark:text-white">₦{(item.price * item.quantity).toFixed(2)}</span>
                                    <button 
                                        onClick={() => onRemoveItem(item.id)}
                                        className="text-zinc-400 hover:text-red-500 transition-colors"
                                    >
                                        <Trash2 size={18} />
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>
                ))
            )}
        </div>

        {/* Footer */}
        {items.length > 0 && (
            <div className="p-6 border-t border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-950/50">
                <div className="flex justify-between items-center mb-4">
                    <span className="text-zinc-500 dark:text-zinc-400">Subtotal</span>
                    <span className="text-xl font-bold text-zinc-900 dark:text-white">₦{total.toFixed(2)}</span>
                </div>
                <button className="w-full py-4 bg-brand-600 hover:bg-brand-700 text-white font-bold rounded-xl transition-all shadow-lg shadow-brand-600/20">
                    Proceed to Checkout
                </button>
                <p className="text-center text-xs text-zinc-400 mt-4">
                    Secure checkout powered by Stripe
                </p>
            </div>
        )}
      </div>
    </div>
  );
};