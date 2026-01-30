export interface Product {
  id: string;
  name: string;
  category: string;
  price: number;
  image: string;
  description: string;
  isBundle?: boolean;
  isNew?: boolean;
  isBestSeller?: boolean;
  isOnSale?: boolean;
  originalPrice?: number;
}

export interface CartItem extends Product {
  quantity: number;
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  content: string;
  avatar: string;
}

export interface ToastMessage {
  id: number;
  message: string;
  type: 'success' | 'info';
}

export type Theme = 'dark' | 'light';

export type View = 'home' | 'shop' | 'cart' | 'about' | 'community' | 'book-club' | 'profile' | 'wishlist' | 'product-detail';