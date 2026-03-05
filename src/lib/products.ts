import { PlaceHolderImages } from './placeholder-images';

export type Product = {
  id: string;
  name: string;
  price: number;
  category: string;
  description: string;
  details: string[];
  image: string;
};

export const PRODUCTS: Product[] = [
  {
    id: '1',
    name: 'Chronos Heritage Watch',
    price: 349,
    category: 'Accessories',
    description: 'A timeless timepiece featuring a brushed stainless steel case and genuine Italian leather strap. Engineered for precision and longevity.',
    details: ['Swiss Quartz Movement', 'Water resistant to 50m', '40mm Case Diameter', 'Sapphire Crystal Glass'],
    image: PlaceHolderImages.find(img => img.id === 'watch-classic')?.imageUrl || 'https://picsum.photos/seed/1/800/1000'
  },
  {
    id: '2',
    name: 'Vault Leather Wallet',
    price: 85,
    category: 'Accessories',
    description: 'Slim profile wallet crafted from full-grain vegetable-tanned leather. Designed to age beautifully while maintaining its structural integrity.',
    details: ['RFID Protection', 'Holds 8+ cards', 'Dedicated cash pocket', 'Hand-stitched finish'],
    image: PlaceHolderImages.find(img => img.id === 'wallet-leather')?.imageUrl || 'https://picsum.photos/seed/2/800/1000'
  },
  {
    id: '3',
    name: 'Apex Urban Backpack',
    price: 180,
    category: 'Bags',
    description: 'A minimalist backpack designed for the modern commuter. Water-resistant fabrics meet ergonomic design for ultimate daily functionality.',
    details: ['16" Laptop Sleeve', 'Water-resistant nylon', 'Breathable mesh back panel', 'Internal organization pockets'],
    image: PlaceHolderImages.find(img => img.id === 'bag-backpack')?.imageUrl || 'https://picsum.photos/seed/3/800/1000'
  },
  {
    id: '4',
    name: 'Vanguard Leather Sneakers',
    price: 165,
    category: 'Footwear',
    description: 'Versatile sneakers that bridge the gap between casual and formal. Clean lines and premium materials ensure they work with any outfit.',
    details: ['Full-grain leather upper', 'Rubber cupsole', 'Padded collar', 'Waxed cotton laces'],
    image: PlaceHolderImages.find(img => img.id === 'shoes-sneakers')?.imageUrl || 'https://picsum.photos/seed/4/800/1000'
  },
  {
    id: '5',
    name: 'Precision Grooming Kit',
    price: 120,
    category: 'Grooming',
    description: 'The ultimate collection for the well-groomed man. All natural ingredients designed to revitalize and protect your skin and beard.',
    details: ['Cedarwood Beard Oil', 'Exfoliating Face Wash', 'Hydrating Moisturizer', 'Travel-sized carry case'],
    image: PlaceHolderImages.find(img => img.id === 'grooming-kit')?.imageUrl || 'https://picsum.photos/seed/5/800/1000'
  },
  {
    id: '6',
    name: 'Nomad Field Jacket',
    price: 245,
    category: 'Apparel',
    description: 'A versatile layer built for transitional weather. Tailored for a modern fit with enough utility for the everyday explorer.',
    details: ['Four external pockets', 'Internal drawstring waist', 'Zip and button closure', 'Heavy-duty cotton canvas'],
    image: PlaceHolderImages.find(img => img.id === 'apparel-jacket')?.imageUrl || 'https://picsum.photos/seed/6/800/1000'
  }
];

export const CATEGORIES = ['All', 'Accessories', 'Bags', 'Footwear', 'Grooming', 'Apparel'];