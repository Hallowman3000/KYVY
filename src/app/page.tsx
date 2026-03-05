'use client';

import { useState } from 'react';
import { Navbar } from '@/components/navbar';
import { ProductCard } from '@/components/product-card';
import { PRODUCTS, CATEGORIES } from '@/lib/products';
import { Button } from '@/components/ui/button';
import { Sparkles, ArrowRight } from 'lucide-react';
import Link from 'next/link';

export default function Home() {
  const [selectedCategory, setSelectedCategory] = useState('All');

  const filteredProducts = selectedCategory === 'All' 
    ? PRODUCTS 
    : PRODUCTS.filter(p => p.category === selectedCategory);

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      
      <main className="flex-1">
        {/* Hero Section */}
        <section className="relative h-[80vh] flex items-center overflow-hidden">
          <div className="absolute inset-0 z-0">
            <img 
              src="https://images.unsplash.com/photo-1490367532201-b9bc1dc483f6?q=80&w=2070&auto=format&fit=crop" 
              alt="Kyvy Hero" 
              className="w-full h-full object-cover opacity-60"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-background via-background/40 to-transparent" />
          </div>

          <div className="container mx-auto px-4 relative z-10">
            <div className="max-w-2xl space-y-6">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-accent/20 border border-accent/30 text-accent text-xs font-bold uppercase tracking-widest">
                <Sparkles className="w-3 h-3" />
                Premium Quality
              </div>
              <h1 className="text-5xl md:text-7xl font-headline font-bold leading-tight">
                Modern essentials for the <span className="text-accent">modern man.</span>
              </h1>
              <p className="text-lg md:text-xl text-muted-foreground max-w-lg leading-relaxed">
                Curated collection of high-performance products designed for functionality, longevity, and timeless style.
              </p>
              <div className="flex flex-wrap gap-4 pt-4">
                <Button className="bg-accent hover:bg-accent/90 h-12 px-8 text-md gap-2" asChild>
                  <Link href="#catalog">Shop Collection <ArrowRight className="w-4 h-4" /></Link>
                </Button>
                <Button variant="outline" className="h-12 px-8 text-md" asChild>
                  <Link href="/advisor">AI Style Advisor</Link>
                </Button>
              </div>
            </div>
          </div>
        </section>

        {/* Catalog Section */}
        <section id="catalog" className="py-20 bg-background">
          <div className="container mx-auto px-4">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6 mb-12">
              <div>
                <h2 className="text-3xl font-headline font-bold mb-2">The Collection</h2>
                <p className="text-muted-foreground">Browse our range of meticulously crafted products.</p>
              </div>
              
              <div className="flex flex-wrap gap-2">
                {CATEGORIES.map(cat => (
                  <Button 
                    key={cat} 
                    variant={selectedCategory === cat ? 'default' : 'secondary'}
                    onClick={() => setSelectedCategory(cat)}
                    className={`rounded-full h-9 px-5 text-sm transition-all ${
                      selectedCategory === cat ? 'bg-accent' : ''
                    }`}
                  >
                    {cat}
                  </Button>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-12">
              {filteredProducts.map(product => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>

            {filteredProducts.length === 0 && (
              <div className="py-20 text-center">
                <p className="text-muted-foreground">No products found in this category.</p>
              </div>
            )}
          </div>
        </section>
      </main>

      <footer className="bg-secondary/30 border-t border-border py-12">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
            <div className="space-y-4 col-span-1 md:col-span-1">
              <h3 className="font-headline font-bold text-2xl text-accent">KYVY</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                Empowering the modern man with premium products that define quality and character.
              </p>
            </div>
            <div>
              <h4 className="font-headline font-bold mb-4 text-sm uppercase tracking-widest">Shop</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li><Link href="#" className="hover:text-accent transition-colors">All Products</Link></li>
                <li><Link href="#" className="hover:text-accent transition-colors">New Arrivals</Link></li>
                <li><Link href="#" className="hover:text-accent transition-colors">Best Sellers</Link></li>
                <li><Link href="#" className="hover:text-accent transition-colors">Gift Cards</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="font-headline font-bold mb-4 text-sm uppercase tracking-widest">Support</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li><Link href="#" className="hover:text-accent transition-colors">Shipping Info</Link></li>
                <li><Link href="#" className="hover:text-accent transition-colors">Returns & Exchanges</Link></li>
                <li><Link href="#" className="hover:text-accent transition-colors">Contact Us</Link></li>
                <li><Link href="#" className="hover:text-accent transition-colors">FAQs</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="font-headline font-bold mb-4 text-sm uppercase tracking-widest">Newsletter</h4>
              <p className="text-xs text-muted-foreground mb-4">Join our community and get 10% off your first order.</p>
              <div className="flex gap-2">
                <input 
                  type="email" 
                  placeholder="Email address" 
                  className="bg-secondary border-none rounded-md px-3 text-sm flex-1 outline-none ring-1 ring-border focus:ring-accent transition-all"
                />
                <Button className="bg-accent hover:bg-accent/90 px-4">Join</Button>
              </div>
            </div>
          </div>
          <div className="mt-12 pt-8 border-t border-border flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-xs text-muted-foreground">© 2024 Kyvy. All rights reserved.</p>
            <div className="flex gap-6 text-xs text-muted-foreground">
              <Link href="#" className="hover:text-accent">Privacy Policy</Link>
              <Link href="#" className="hover:text-accent">Terms of Service</Link>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}