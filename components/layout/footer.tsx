'use client';

import Link from 'next/link';
import { Instagram, Twitter, Facebook, Youtube } from 'lucide-react';
import { Reveal } from '@/components/ui/reveal';

const footerLinks = {
  Shop: [
    { label: 'All Products', href: '/shop' },
    { label: 'Shirts', href: '/category/shirts' },
    { label: 'T-Shirts', href: '/category/t-shirts' },
    { label: 'Pants', href: '/category/pants' },
    { label: 'Trousers', href: '/category/trousers' },
  ],
  Collections: [
    { label: 'Daily Wear', href: '/collection/daily-wear' },
    { label: 'Party Wear', href: '/collection/party-wear' },
    { label: 'Luxury Collection', href: '/collection/luxury-collection' },
    { label: 'Summer Collection', href: '/collection/summer-collection' },
    { label: 'Winter Collection', href: '/collection/winter-collection' },
    { label: 'Festive Collection', href: '/collection/festive-collection' },
  ],
  Client: [
    { label: 'About Us', href: '/about' },
    { label: 'Contact', href: '/contact' },
    { label: 'FAQ', href: '/faq' },
    { label: 'Returns', href: '/returns' },
    { label: 'Wishlist', href: '/wishlist' },
  ],
  Legal: [
    { label: 'Terms & Conditions', href: '/terms' },
    { label: 'Privacy Policy', href: '/privacy' },
    { label: 'Return Policy', href: '/returns' },
    { label: 'Shipping Info', href: '/faq' },
  ],
};

export function Footer() {
  return (
    <footer className="relative overflow-hidden bg-ink-900 text-cream-100 noise-overlay">
      <div className="container-luxe relative z-10 pt-10 md:pt-20">
        <div className="grid grid-cols-2 gap-x-6 gap-y-6 pb-8 sm:gap-12 md:pb-16 lg:grid-cols-12">
          <Reveal className="col-span-2 lg:col-span-4" direction="up">
            <Link href="/" className="font-serif text-2xl tracking-[0.3em]">
              BLOSSEA<span className="text-gold-400">·</span>
            </Link>
            <p className="mt-3 max-w-xs text-sm leading-relaxed text-cream-100/60 md:mt-5">
              A house of timeless menswear. Cut from the world's finest natural fibres and
              finished by hand in limited runs.
            </p>
            <div className="mt-5 flex gap-3 md:mt-7">
              {[Instagram, Twitter, Facebook, Youtube].map((Icon, i) => (
                <a
                  key={i}
                  href="#"
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-cream-100/15 transition-colors hover:border-gold-400 hover:text-gold-400"
                  aria-label="Social link"
                >
                  <Icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          </Reveal>

          {Object.entries(footerLinks).map(([title, links], i) => (
            <Reveal key={title} className="lg:col-span-2" direction="up" delay={0.1 + i * 0.05}>
              <p className="eyebrow mb-3 text-gold-200 md:mb-5">{title}</p>
              <ul className="space-y-2 md:space-y-3">
                {links.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="text-sm text-cream-100/70 transition-colors hover:text-gold-400 link-underline"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </Reveal>
          ))}
        </div>

        <div className="flex flex-col items-center justify-between gap-3 border-t border-cream-100/10 py-5 text-[11px] uppercase tracking-widest-2 text-cream-100/40 sm:flex-row md:gap-4 md:py-7">
          <p>© {new Date().getFullYear()} Blossea. All rights reserved.</p>
          <p>Designed in Delhi · Crafted for the world</p>
        </div>
      </div>
      <div
        aria-hidden
        className="pointer-events-none absolute -bottom-32 left-1/2 -translate-x-1/2 select-none whitespace-nowrap font-serif text-[22vw] leading-none text-cream-100/[0.03]"
      >
        BLOSSEA
      </div>
    </footer>
  );
}
