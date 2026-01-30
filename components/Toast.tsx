import React, { useEffect } from 'react';
import { X, CheckCircle, Info } from 'lucide-react';
import { ToastMessage } from '../types';

interface ToastProps {
  toasts: ToastMessage[];
  removeToast: (id: number) => void;
}

export const ToastContainer: React.FC<ToastProps> = ({ toasts, removeToast }) => {
  return (
    <div className="fixed bottom-6 right-6 z-[100] flex flex-col gap-3 pointer-events-none">
      {toasts.map((toast) => (
        <ToastItem key={toast.id} toast={toast} removeToast={removeToast} />
      ))}
    </div>
  );
};

const ToastItem: React.FC<{ toast: ToastMessage; removeToast: (id: number) => void }> = ({ toast, removeToast }) => {
  useEffect(() => {
    const timer = setTimeout(() => {
      removeToast(toast.id);
    }, 3000);
    return () => clearTimeout(timer);
  }, [toast.id, removeToast]);

  return (
    <div className="pointer-events-auto flex items-center gap-3 min-w-[300px] bg-white dark:bg-zinc-900 text-zinc-900 dark:text-white px-4 py-4 rounded-lg shadow-xl border-l-4 border-brand-600 animate-in slide-in-from-right-full fade-in duration-300">
      {toast.type === 'success' ? (
        <CheckCircle size={20} className="text-green-500 flex-shrink-0" />
      ) : (
        <Info size={20} className="text-blue-500 flex-shrink-0" />
      )}
      
      <p className="text-sm font-medium flex-1">{toast.message}</p>
      
      <button 
        onClick={() => removeToast(toast.id)}
        className="text-zinc-400 hover:text-zinc-600 dark:hover:text-zinc-200"
      >
        <X size={16} />
      </button>
    </div>
  );
};