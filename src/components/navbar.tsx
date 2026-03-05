'use client';

import Link from 'next/link';
import { ShoppingBag, Search, User, Menu, Sparkles } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useCart } from '@/lib/cart-context';
import { 
  Sheet, 
  SheetContent, 
  SheetHeader, 
  SheetTitle, 
  SheetTrigger 
} from '@/components/ui/sheet';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { useState } from 'react';
import { CartDrawer } from './cart-drawer';

export function Navbar() {
  const { totalItems } = useCart();
  const [isSearchOpen, setIsSearchOpen] = useState(false);

  return (
    <nav className="sticky top-0 z-50 glass-morphism w-full">
      <div className="container mx-auto px-4 h-16 flex items-center justify-between">
        <div className="flex items-center gap-8">
          <Link href="/" className="font-headline text-2xl font-bold text-accent tracking-tighter">
            KYVY
          </Link>
          <div className="hidden md:flex items-center gap-6 text-sm font-medium">
            <Link href="/" className="hover:text-accent transition-colors">Catalog</Link>
            <Link href="/advisor" className="flex items-center gap-2 hover:text-accent transition-colors text-primary font-semibold">
              <Sparkles className="w-4 h-4" />
              Style Advisor
            </Link>
          </div>
        </div>

        <div className="flex items-center gap-2 md:gap-4">
          <div className="hidden sm:flex relative items-center">
            <Input 
              placeholder="Search products..." 
              className="w-48 lg:w-64 bg-secondary border-none h-9 text-xs" 
            />
            <Search className="absolute right-3 w-4 h-4 text-muted-foreground" />
          </div>
          
          <Button variant="ghost" size="icon" className="md:hidden">
            <Search className="w-5 h-5" />
          </Button>

          <Link href="/advisor" className="md:hidden">
            <Button variant="ghost" size="icon">
              <Sparkles className="w-5 h-5 text-accent" />
            </Button>
          </Link>

          <Sheet>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon" className="relative">
                <ShoppingBag className="w-5 h-5" />
                {totalItems > 0 && (
                  <Badge className="absolute -top-1 -right-1 h-4 w-4 flex items-center justify-center p-0 text-[10px] bg-accent">
                    {totalItems}
                  </Badge>
                )}
              </Button>
            </SheetTrigger>
            <SheetContent className="w-full sm:max-w-md bg-card border-l border-border">
              <CartDrawer />
            </SheetContent>
          </Sheet>

          <Button variant="ghost" size="icon" className="hidden sm:flex">
            <User className="w-5 h-5" />
          </Button>
          
          <Button variant="ghost" size="icon" className="md:hidden">
            <Menu className="w-5 h-5" />
          </Button>
        </div>
      </div>
    </nav>
  );
}