'use client';

import { usePathname } from 'next/navigation';
import { motion } from 'framer-motion';

const labelMap: Record<string, string> = {
  '': 'Home',
  shop: 'Shop',
  collections: 'Collections',
  about: 'About',
  contact: 'Contact',
  wishlist: 'Wishlist',
  cart: 'Cart',
  checkout: 'Checkout',
  account: 'Account',
  login: 'Login',
  signup: 'Sign Up',
  'forgot-password': 'Forgot Password',
  search: 'Search',
  terms: 'Terms & Conditions',
  privacy: 'Privacy Policy',
  returns: 'Return Policy',
  faq: 'FAQ',
  category: 'Category',
  collection: 'Collection',
  product: 'Product',
  'order-success': 'Order Confirmed',
};

export function PageHeader({ title, eyebrow }: { title?: string; eyebrow?: string }) {
  const pathname = usePathname();
  const segments = pathname.split('/').filter(Boolean);

  const pageTitle =
    title ||
    (segments.length === 0
      ? 'Home'
      : labelMap[segments[segments.length - 1]] ||
        decodeURIComponent(segments[segments.length - 1]).replace(/-/g, ' '));

  return (
    <section className="bg-cream-200/50 pt-28 pb-10 md:pt-32 md:pb-12">
      <div className="container-luxe">
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="section-title capitalize"
        >
          {pageTitle}
        </motion.h1>
        {eyebrow && <p className="eyebrow mt-2">{eyebrow}</p>}
      </div>
    </section>
  );
}
