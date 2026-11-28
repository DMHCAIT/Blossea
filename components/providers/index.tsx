'use client';

import { ShopProvider } from './shop-context';
import { AuthProvider } from './auth-context';
import { PageTransition } from '@/components/ui/page-transition';
import { Navbar } from '@/components/layout/navbar';
import { Footer } from '@/components/layout/footer';
import { CartDrawer } from '@/components/layout/cart-drawer';

export function Providers({ children }: { children: React.ReactNode }) {
  return (
    <ShopProvider>
      <AuthProvider>
        <Navbar />
        <PageTransition>
          <main className="min-h-screen">{children}</main>
        </PageTransition>
        <Footer />
        <CartDrawer />
      </AuthProvider>
    </ShopProvider>
  );
}
