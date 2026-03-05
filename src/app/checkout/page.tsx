'use client';

import { useCart } from '@/lib/cart-context';
import { Navbar } from '@/components/navbar';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { 
  Card, 
  CardContent, 
  CardHeader, 
  CardTitle 
} from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import { ArrowLeft, Lock, CheckCircle2 } from 'lucide-react';
import Link from 'next/link';
import { useState } from 'react';
import { toast } from '@/hooks/use-toast';

export default function CheckoutPage() {
  const { cart, totalPrice, clearCart } = useCart();
  const [isOrdered, setIsOrdered] = useState(false);

  const handlePlaceOrder = (e: React.FormEvent) => {
    e.preventDefault();
    setIsOrdered(true);
    clearCart();
    toast({
      title: "Order Placed Successfully",
      description: "Thank you for shopping with Kyvy. A confirmation email has been sent.",
    });
  };

  if (isOrdered) {
    return (
      <div className="min-h-screen flex flex-col bg-background">
        <Navbar />
        <main className="flex-1 flex items-center justify-center p-4">
          <Card className="max-w-md w-full text-center p-8 bg-card border-border shadow-2xl">
            <div className="w-20 h-20 rounded-full bg-accent/20 flex items-center justify-center mx-auto mb-6">
              <CheckCircle2 className="w-10 h-10 text-accent" />
            </div>
            <h1 className="text-3xl font-headline font-bold mb-4">Order Confirmed!</h1>
            <p className="text-muted-foreground mb-8">
              Your order has been placed and is being processed. You will receive an email confirmation shortly with tracking details.
            </p>
            <Link href="/">
              <Button className="w-full bg-accent hover:bg-accent/90">Continue Shopping</Button>
            </Link>
          </Card>
        </main>
      </div>
    );
  }

  if (cart.length === 0) {
    return (
      <div className="min-h-screen flex flex-col bg-background">
        <Navbar />
        <main className="flex-1 flex flex-col items-center justify-center p-4 gap-4">
          <h2 className="text-2xl font-headline font-bold">Your cart is empty</h2>
          <Link href="/">
            <Button variant="outline">Back to Catalog</Button>
          </Link>
        </main>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Navbar />
      
      <main className="flex-1 py-12 container mx-auto px-4">
        <Link href="/" className="inline-flex items-center gap-2 text-muted-foreground hover:text-accent mb-8 transition-colors">
          <ArrowLeft className="w-4 h-4" /> Back to Shopping
        </Link>

        <h1 className="text-3xl md:text-4xl font-headline font-bold mb-10">Checkout</h1>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          {/* Checkout Form */}
          <div className="lg:col-span-7 space-y-8">
            <section>
              <h3 className="text-xl font-headline font-bold mb-6 flex items-center gap-3">
                <span className="w-7 h-7 bg-primary rounded-full flex items-center justify-center text-xs">1</span>
                Shipping Information
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <Input placeholder="First Name" className="bg-secondary border-none h-12" required />
                <Input placeholder="Last Name" className="bg-secondary border-none h-12" required />
                <Input placeholder="Email Address" className="bg-secondary border-none h-12 md:col-span-2" required />
                <Input placeholder="Shipping Address" className="bg-secondary border-none h-12 md:col-span-2" required />
                <Input placeholder="City" className="bg-secondary border-none h-12" required />
                <Input placeholder="Postal Code" className="bg-secondary border-none h-12" required />
              </div>
            </section>

            <Separator />

            <section>
              <h3 className="text-xl font-headline font-bold mb-6 flex items-center gap-3">
                <span className="w-7 h-7 bg-primary rounded-full flex items-center justify-center text-xs">2</span>
                Payment Method
              </h3>
              <div className="bg-secondary/50 p-6 rounded-xl border border-border space-y-6">
                <div className="flex justify-between items-center">
                  <div className="flex items-center gap-3">
                    <Lock className="w-4 h-4 text-accent" />
                    <span className="text-sm font-semibold uppercase tracking-widest">Secure Credit Card</span>
                  </div>
                  <div className="flex gap-2">
                    <div className="w-8 h-5 bg-zinc-800 rounded" />
                    <div className="w-8 h-5 bg-zinc-800 rounded" />
                  </div>
                </div>
                <div className="space-y-4">
                  <Input placeholder="Card Number" className="bg-background border-border h-12" required />
                  <div className="grid grid-cols-2 gap-4">
                    <Input placeholder="MM/YY" className="bg-background border-border h-12" required />
                    <Input placeholder="CVV" className="bg-background border-border h-12" required />
                  </div>
                </div>
              </div>
            </section>

            <Button 
              onClick={handlePlaceOrder}
              className="w-full bg-accent hover:bg-accent/90 h-14 text-lg font-bold mt-8"
            >
              Pay ${totalPrice} & Place Order
            </Button>
            <p className="text-center text-xs text-muted-foreground mt-4 flex items-center justify-center gap-2">
              <Lock className="w-3 h-3" /> Secure SSL Encrypted Checkout
            </p>
          </div>

          {/* Order Summary */}
          <div className="lg:col-span-5">
            <Card className="bg-card border-border sticky top-24">
              <CardHeader>
                <CardTitle className="font-headline">Order Summary</CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="space-y-4 max-h-[300px] overflow-auto pr-2">
                  {cart.map((item) => (
                    <div key={item.id} className="flex justify-between items-center gap-4">
                      <div className="flex items-center gap-4">
                        <div className="relative w-12 h-16 bg-secondary rounded overflow-hidden flex-shrink-0">
                          <img src={item.image} alt={item.name} className="object-cover w-full h-full" />
                        </div>
                        <div>
                          <p className="text-sm font-medium">{item.name}</p>
                          <p className="text-xs text-muted-foreground">Qty: {item.quantity}</p>
                        </div>
                      </div>
                      <span className="text-sm font-semibold">${item.price * item.quantity}</span>
                    </div>
                  ))}
                </div>
                
                <Separator />
                
                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Subtotal</span>
                    <span>${totalPrice}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Shipping</span>
                    <span className="text-accent font-medium">FREE</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Tax</span>
                    <span>$0.00</span>
                  </div>
                </div>

                <Separator />

                <div className="flex justify-between items-center pt-2">
                  <span className="text-lg font-headline font-bold">Total</span>
                  <span className="text-2xl font-bold text-accent">${totalPrice}</span>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </main>
    </div>
  );
}