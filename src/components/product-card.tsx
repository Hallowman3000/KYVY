'use client';

import { Product } from '@/lib/products';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { ShoppingBag, Eye } from 'lucide-react';
import { useCart } from '@/lib/cart-context';
import Link from 'next/link';
import { toast } from '@/hooks/use-toast';

export function ProductCard({ product }: { product: Product }) {
  const { addToCart } = useCart();

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    addToCart(product);
    toast({
      title: "Added to cart",
      description: `${product.name} has been added to your shopping bag.`,
    });
  };

  return (
    <div className="group flex flex-col gap-3">
      <Link href={`/product/${product.id}`} className="block">
        <div className="product-image-container">
          <Image 
            src={product.image} 
            alt={product.name} 
            fill 
            className="object-cover"
            data-ai-hint="men product lifestyle"
          />
          <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center gap-3">
            <Button 
              size="icon" 
              variant="secondary" 
              className="rounded-full w-10 h-10 shadow-lg"
              onClick={handleAddToCart}
            >
              <ShoppingBag className="w-5 h-5" />
            </Button>
            <Button 
              size="icon" 
              variant="secondary" 
              className="rounded-full w-10 h-10 shadow-lg"
            >
              <Eye className="w-5 h-5" />
            </Button>
          </div>
        </div>
      </Link>
      <div className="flex flex-col gap-1">
        <div className="flex justify-between items-start">
          <Link href={`/product/${product.id}`} className="hover:text-accent transition-colors">
            <h3 className="font-headline font-semibold text-base leading-tight">
              {product.name}
            </h3>
          </Link>
          <span className="font-bold text-accent">${product.price}</span>
        </div>
        <p className="text-xs text-muted-foreground uppercase tracking-wider font-medium">
          {product.category}
        </p>
      </div>
    </div>
  );
}