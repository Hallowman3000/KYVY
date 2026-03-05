'use client';

import { use, useState } from 'react';
import { PRODUCTS } from '@/lib/products';
import { Navbar } from '@/components/navbar';
import { useCart } from '@/lib/cart-context';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { Check, ShoppingBag, ArrowLeft, Truck, ShieldCheck, RotateCcw } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import { toast } from '@/hooks/use-toast';
import { notFound } from 'next/navigation';

export default function ProductPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const product = PRODUCTS.find(p => p.id === id);
  const { addToCart } = useCart();
  const [quantity, setQuantity] = useState(1);

  if (!product) {
    return notFound();
  }

  const handleAddToCart = () => {
    for (let i = 0; i < quantity; i++) {
      addToCart(product);
    }
    toast({
      title: "Success",
      description: `${quantity} ${product.name} added to your cart.`,
    });
  };

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Navbar />
      
      <main className="flex-1 py-12 container mx-auto px-4">
        <Link href="/" className="inline-flex items-center gap-2 text-muted-foreground hover:text-accent mb-8 transition-colors">
          <ArrowLeft className="w-4 h-4" /> Back to Collection
        </Link>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 xl:gap-20">
          <div className="space-y-4">
            <div className="relative aspect-[4/5] bg-secondary rounded-xl overflow-hidden">
              <Image 
                src={product.image} 
                alt={product.name} 
                fill 
                className="object-cover"
                priority
              />
            </div>
            <div className="grid grid-cols-4 gap-4">
              {[1, 2, 3, 4].map((i) => (
                <div key={i} className="relative aspect-square bg-secondary rounded-lg overflow-hidden cursor-pointer hover:opacity-80 transition-opacity">
                  <Image 
                    src={product.image} 
                    alt={`${product.name} view ${i}`} 
                    fill 
                    className="object-cover" 
                  />
                </div>
              ))}
            </div>
          </div>

          <div className="flex flex-col">
            <Badge className="w-fit mb-4 bg-primary text-white border-none">{product.category}</Badge>
            <h1 className="text-4xl md:text-5xl font-headline font-bold mb-4">{product.name}</h1>
            <p className="text-2xl font-bold text-accent mb-6">${product.price}</p>
            
            <p className="text-muted-foreground leading-relaxed mb-8">
              {product.description}
            </p>

            <div className="space-y-6 mb-8">
              <h3 className="font-headline font-semibold text-lg">Key Features</h3>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-y-3 gap-x-6">
                {product.details.map((detail, idx) => (
                  <li key={idx} className="flex items-center gap-3 text-sm text-muted-foreground">
                    <Check className="w-4 h-4 text-accent flex-shrink-0" />
                    {detail}
                  </li>
                ))}
              </ul>
            </div>

            <Separator className="mb-8" />

            <div className="flex flex-col sm:flex-row gap-4 mb-8">
              <div className="flex items-center justify-between bg-secondary rounded-lg px-4 h-14 w-full sm:w-32 border border-border">
                <button 
                  onClick={() => setQuantity(q => Math.max(1, q - 1))}
                  className="text-lg font-bold w-8 h-8 flex items-center justify-center"
                >-</button>
                <span className="font-semibold">{quantity}</span>
                <button 
                  onClick={() => setQuantity(q => q + 1)}
                  className="text-lg font-bold w-8 h-8 flex items-center justify-center"
                >+</button>
              </div>
              <Button 
                onClick={handleAddToCart}
                className="flex-1 bg-accent hover:bg-accent/90 text-white font-bold h-14 text-lg gap-3"
              >
                <ShoppingBag className="w-5 h-5" />
                Add to Cart
              </Button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-6 border-t border-border">
              <div className="flex items-center gap-3">
                <Truck className="w-5 h-5 text-muted-foreground" />
                <div className="text-[10px] leading-tight text-muted-foreground uppercase tracking-wider font-bold">
                  Free Express<br/>Shipping
                </div>
              </div>
              <div className="flex items-center gap-3">
                <ShieldCheck className="w-5 h-5 text-muted-foreground" />
                <div className="text-[10px] leading-tight text-muted-foreground uppercase tracking-wider font-bold">
                  Lifetime<br/>Warranty
                </div>
              </div>
              <div className="flex items-center gap-3">
                <RotateCcw className="w-5 h-5 text-muted-foreground" />
                <div className="text-[10px] leading-tight text-muted-foreground uppercase tracking-wider font-bold">
                  30-Day Hassle<br/>Free Returns
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}