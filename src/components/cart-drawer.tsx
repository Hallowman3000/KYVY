'use client';

import { useCart } from '@/lib/cart-context';
import { Button } from '@/components/ui/button';
import { Separator } from '@/components/ui/separator';
import { Minus, Plus, Trash2, ShoppingBag, ArrowRight } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import { ScrollArea } from '@/components/ui/scroll-area';

export function CartDrawer() {
  const { cart, removeFromCart, updateQuantity, totalPrice, totalItems } = useCart();

  if (cart.length === 0) {
    return (
      <div className="h-full flex flex-col items-center justify-center gap-4 text-center">
        <div className="w-16 h-16 rounded-full bg-secondary flex items-center justify-center">
          <ShoppingBag className="w-8 h-8 text-muted-foreground" />
        </div>
        <div>
          <h3 className="text-lg font-semibold font-headline">Your cart is empty</h3>
          <p className="text-sm text-muted-foreground max-w-[240px] mt-1">
            Browse our collection and find something that suits your style.
          </p>
        </div>
        <Link href="/">
          <Button variant="outline" className="mt-4 border-accent text-accent hover:bg-accent hover:text-white">
            Start Shopping
          </Button>
        </Link>
      </div>
    );
  }

  return (
    <div className="flex flex-col h-full">
      <div className="flex-1 overflow-hidden">
        <div className="py-6 px-1">
          <h2 className="text-xl font-headline font-bold mb-6">Shopping Cart ({totalItems})</h2>
          <ScrollArea className="h-[calc(100vh-280px)] pr-4">
            <div className="space-y-6">
              {cart.map((item) => (
                <div key={item.id} className="flex gap-4">
                  <div className="relative w-24 h-30 bg-secondary rounded-md overflow-hidden flex-shrink-0">
                    <Image 
                      src={item.image} 
                      alt={item.name} 
                      fill 
                      className="object-cover" 
                    />
                  </div>
                  <div className="flex-1 flex flex-col">
                    <div className="flex justify-between items-start">
                      <h4 className="text-sm font-medium font-headline">{item.name}</h4>
                      <button 
                        onClick={() => removeFromCart(item.id)}
                        className="text-muted-foreground hover:text-destructive transition-colors"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                    <p className="text-xs text-muted-foreground mt-1">{item.category}</p>
                    <div className="mt-auto flex justify-between items-center">
                      <div className="flex items-center gap-3 bg-secondary rounded-md px-2 py-1">
                        <button 
                          onClick={() => updateQuantity(item.id, item.quantity - 1)}
                          className="text-muted-foreground hover:text-foreground"
                        >
                          <Minus className="w-3 h-3" />
                        </button>
                        <span className="text-xs font-medium w-4 text-center">{item.quantity}</span>
                        <button 
                          onClick={() => updateQuantity(item.id, item.quantity + 1)}
                          className="text-muted-foreground hover:text-foreground"
                        >
                          <Plus className="w-3 h-3" />
                        </button>
                      </div>
                      <span className="text-sm font-semibold">${item.price * item.quantity}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </ScrollArea>
        </div>
      </div>

      <div className="pt-6 border-t border-border">
        <div className="flex justify-between items-center mb-4">
          <span className="text-muted-foreground">Subtotal</span>
          <span className="text-xl font-bold font-headline">${totalPrice}</span>
        </div>
        <p className="text-xs text-muted-foreground mb-6">
          Taxes and shipping calculated at checkout.
        </p>
        <div className="space-y-3">
          <Link href="/checkout" className="block">
            <Button className="w-full bg-accent hover:bg-accent/90 py-6 text-md font-semibold gap-2">
              Checkout <ArrowRight className="w-4 h-4" />
            </Button>
          </Link>
          <Button variant="outline" className="w-full py-6">
            Continue Shopping
          </Button>
        </div>
      </div>
    </div>
  );
}