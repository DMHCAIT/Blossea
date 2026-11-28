'use client';

import Link from 'next/link';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { categories } from '@/data/products';
import { Reveal } from '@/components/ui/reveal';

export function FeaturedCategories() {
  return (
    <section className="container-luxe section-spacing">
      <div className="flex flex-col items-center justify-between gap-6 md:flex-row md:items-end">
        <Reveal direction="left">
          <p className="eyebrow">The Wardrobe</p>
          <h2 className="section-title mt-3">
            Four pillars of dressing
          </h2>
        </Reveal>
        <Reveal direction="right" delay={0.15}>
          <Link
            href="/shop"
            className="link-underline text-[11px] uppercase tracking-ultra-wide text-ink-700"
          >
            View all categories
          </Link>
        </Reveal>
      </div>

      <div className="mt-7 grid grid-cols-2 gap-3 md:mt-12 md:gap-6 lg:grid-cols-4">
        {categories.map((cat, i) => (
          <Reveal key={cat.slug} direction="up" delay={i * 0.1}>
            <Link
              href={`/category/${cat.slug}`}
              className="group relative block aspect-[4/5] overflow-hidden rounded-sm bg-cream-200 md:aspect-[3/4] md:rounded-md"
            >
              <Image
                src={cat.image}
                alt={cat.name}
                fill
                sizes="(max-width:768px) 50vw, 25vw"
                className="object-cover transition-transform duration-1000 ease-luxury group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-ink-900/85 via-ink-900/20 to-transparent md:from-ink-900/70 md:via-ink-900/10" />
              <div className="absolute inset-0 flex flex-col justify-end p-3 text-cream-100 md:p-5">
                <p className="max-w-[120px] text-[8px] leading-[1.6] uppercase tracking-[0.16em] text-cream-100/80 md:max-w-none md:text-[10px] md:tracking-ultra-wide">
                  {cat.tagline}
                </p>
                <div className="mt-1.5 flex items-end justify-between gap-1 md:mt-1 md:items-center">
                  <h3 className="font-serif text-base font-medium leading-tight sm:text-xl md:text-2xl">{cat.name}</h3>
                  <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-cream-100/15 backdrop-blur transition-all duration-500 group-hover:bg-gold-400 group-hover:text-ink-900 md:h-9 md:w-9">
                    <ArrowUpRight className="h-3.5 w-3.5 md:h-4 md:w-4" />
                  </span>
                </div>
              </div>
              <motion.div
                className="absolute inset-x-0 bottom-0 h-[2px] origin-left scale-x-0 bg-gold-400 transition-transform duration-700 ease-luxury group-hover:scale-x-100"
              />
            </Link>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
