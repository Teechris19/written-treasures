import { Product, Testimonial } from '../types';

export const products: Product[] = [
  {
    id: '1',
    name: 'The Daily Grace Journal',
    category: 'Journals',
    price: 35.00,
    image: 'https://picsum.photos/seed/journal1/600/800',
    description: 'A premium linen-bound journal designed for daily reflection and prayer.',
    isBestSeller: true,
  },
  {
    id: '2',
    name: 'Olive Branch Study Bible',
    category: 'Bibles',
    price: 85.00,
    image: 'https://picsum.photos/seed/bible1/600/800',
    description: 'Leather-bound ESV Study Bible with wide margins for notes.',
    isBestSeller: true,
    isNew: true,
  },
  {
    id: '3',
    name: 'Sermon Notes Vol. 2',
    category: 'Stationery',
    price: 24.00,
    image: 'https://picsum.photos/seed/stationery1/600/800',
    description: 'Structured layouts to capture key takeaways from weekly sermons.',
    isOnSale: true,
    originalPrice: 30.00,
  },
  {
    id: '4',
    name: 'Quiet Time Candle',
    category: 'Lifestyle',
    price: 28.00,
    image: 'https://picsum.photos/seed/candle1/600/800',
    description: 'Sandalwood and frankincense soy candle for your sanctuary.',
    isNew: true,
  },
  {
    id: '5',
    name: 'Scripture Memory Cards',
    category: 'Tools',
    price: 18.00,
    image: 'https://picsum.photos/seed/cards1/600/800',
    description: '52 beautifully designed cards for weekly scripture memorization.',
  },
  {
    id: '6',
    name: 'Faith & Work Guidebook',
    category: 'Books',
    price: 32.00,
    image: 'https://picsum.photos/seed/book1/600/800',
    description: 'Integrating your faith into your professional life with purpose.',
    isOnSale: true,
    originalPrice: 40.00,
  }
];

export const bundles: Product[] = [
  {
    id: 'b1',
    name: 'Complete Study Kit',
    category: 'Bundles',
    price: 120.00,
    image: 'https://picsum.photos/seed/bundle1/800/600',
    description: 'Includes the Study Bible, Journal, and Highlighters.',
    isBundle: true,
    isBestSeller: true,
    isOnSale: true,
    originalPrice: 145.00,
  },
  {
    id: 'b2',
    name: 'Morning Devotion Set',
    category: 'Bundles',
    price: 65.00,
    image: 'https://picsum.photos/seed/bundle2/800/600',
    description: 'Quiet Time Candle + Daily Grace Journal.',
    isBundle: true,
  },
  {
    id: 'b3',
    name: 'Student Leader Pack',
    category: 'Bundles',
    price: 95.00,
    image: 'https://picsum.photos/seed/bundle3/800/600',
    description: 'Equipping the next generation with essential study tools.',
    isBundle: true,
    isNew: true,
  }
];

export const testimonials: Testimonial[] = [
  {
    id: 't1',
    name: 'Sarah Jenkins',
    role: 'Worship Leader',
    content: 'The quality of the Study Bible is unmatched. It has transformed my daily quiet time into a moment of true focus.',
    avatar: 'https://picsum.photos/seed/user1/100/100',
  },
  {
    id: 't2',
    name: 'David Okafor',
    role: 'Theology Student',
    content: 'Finally, a brand that understands the balance between modern aesthetics and deep spiritual reverence. Highly recommended.',
    avatar: 'https://picsum.photos/seed/user2/100/100',
  },
  {
    id: 't3',
    name: 'Elena Rodriguez',
    role: 'Small Group Host',
    content: 'The study kits are perfect gifts for my group. Beautiful packaging and even better content.',
    avatar: 'https://picsum.photos/seed/user3/100/100',
  }
];