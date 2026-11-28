'use client';

import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight } from 'lucide-react';
import { collections } from '@/data/products';
import { Reveal } from '@/components/ui/reveal';

export function TrendingCollections() {
  return (
    <section className="section-spacing overflow-hidden bg-ink-900 text-cream-100 noise-overlay">
      <div className="container-luxe relative z-10">
        <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
          <Reveal direction="left">
            <p className="eyebrow text-gold-200">Trending Now</p>
            <h2 className="section-title mt-3">
              Collections in motion
            </h2>
          </Reveal>
        </div>
      </div>

      <div
        aria-label="Trending collections"
        tabIndex={0}
        className="mt-10 flex snap-x snap-mandatory gap-5 overflow-x-auto px-5 pb-4 sm:px-8 lg:gap-7 lg:px-12"
      >
        {collections.map((col, i) => (
          <Link
            key={col.slug}
            href={`/collection/${col.slug}`}
            className="group relative aspect-[4/5] w-[78vw] max-w-[400px] flex-shrink-0 snap-start overflow-hidden rounded-md sm:w-[52vw] md:w-[34vw] lg:w-[26vw]"
          >
            <Image
              src={col.image}
              alt={col.name}
              fill
              sizes="(max-width: 639px) 78vw, (max-width: 767px) 52vw, (max-width: 1023px) 34vw, 26vw"
              className="object-cover transition-transform duration-1000 ease-luxury group-hover:scale-110"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-ink-900/80 via-transparent to-ink-900/10" />
            <div className="absolute inset-0 flex flex-col justify-between p-6">
              <span className="self-end rounded-full bg-cream-100/15 px-3 py-1 text-[10px] uppercase tracking-ultra-wide backdrop-blur">
                0{i + 1}
              </span>
              <div>
                <p className="text-[10px] uppercase tracking-ultra-wide text-gold-200">
                  {col.tagline}
                </p>
                <h3 className="mt-1 font-serif text-xl font-medium sm:text-2xl lg:text-3xl">{col.name}</h3>
                <p className="mt-2 max-w-[14rem] text-xs leading-relaxed text-cream-100/60 line-clamp-2 md:text-sm">
                  {col.description}
                </p>
                <span className="mt-4 inline-flex items-center gap-2 text-[11px] uppercase tracking-ultra-wide text-cream-100/80 transition-colors group-hover:text-gold-200">
                  Discover <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                </span>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}
