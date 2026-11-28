'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useState } from 'react';
import { motion } from 'framer-motion';
import { Heart, Eye, ShoppingBag, Star } from 'lucide-react';
import type { Product } from '@/types';
import { useShop } from '@/components/providers/shop-context';
import { formatPrice } from '@/lib/format';
import { cn } from '@/lib/utils';

export function ProductCard({
  product,
  index = 0,
  className,
  priority = false,
}: {
  product: Product;
  index?: number;
  className?: string;
  priority?: boolean;
}) {
  const { toggleWishlist, isWishlisted, addToCart } = useShop();
  const router = useRouter();
  const wishlisted = isWishlisted(product.id);
  const [hovered, setHovered] = useState(false);

  const handleQuickAdd = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    addToCart(product, product.sizes[Math.floor(product.sizes.length / 2)], product.colors[0].name, 1);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.7, delay: (index % 4) * 0.08, ease: [0.22, 1, 0.36, 1] }}
      className={cn('group relative', className)}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      <Link href={`/product/${product.slug}`} className="block">
        <div className="relative aspect-[3/4] overflow-hidden rounded-sm bg-cream-200 md:rounded-md">
          <Image
            src={product.images[0]}
            alt={product.name}
            fill
            sizes="(max-width: 639px) 50vw, (max-width: 1023px) 33vw, 25vw"
            priority={priority}
            className={cn(
              'object-cover transition-all duration-1000 ease-luxury',
              hovered && product.hoverImage ? 'scale-105 opacity-0' : 'scale-100 opacity-100',
            )}
          />
          {product.hoverImage && (
            <Image
              src={product.hoverImage}
              alt={product.name}
              fill
              sizes="(max-width: 639px) 50vw, (max-width: 1023px) 33vw, 25vw"
              className={cn(
                'absolute inset-0 object-cover transition-all duration-1000 ease-luxury',
                hovered ? 'scale-100 opacity-100' : 'scale-105 opacity-0',
              )}
            />
          )}

          {product.badge && (
            <div className="absolute left-1 right-9 top-1 z-10 max-[239px]:right-1 max-[239px]:top-9 md:left-3 md:right-16 md:top-3">
              <span className="inline-block max-w-full truncate bg-ink-900/90 px-1.5 py-1 text-[7px] uppercase tracking-[0.08em] text-cream-100 backdrop-blur md:px-3 md:text-[9px] md:tracking-ultra-wide">
                {product.badge}
              </span>
            </div>
          )}

          <div className="absolute right-1 top-1 z-10 flex flex-col gap-2 md:right-3 md:top-3">
            <button
              onClick={(e) => {
                e.preventDefault();
                toggleWishlist(product);
              }}
              aria-label="Toggle wishlist"
              className={cn(
                'flex h-7 w-7 items-center justify-center rounded-full transition-all duration-300 md:h-9 md:w-9 md:bg-white/80 md:backdrop-blur md:hover:bg-white',
                wishlisted ? 'text-gold-400' : 'text-ink-900',
              )}
            >
              <Heart className={cn('h-3.5 w-3.5 md:h-4 md:w-4', wishlisted && 'fill-gold-400')} />
            </button>
          </div>

          <div className="invisible absolute inset-x-1.5 bottom-1.5 z-10 flex translate-y-3 gap-1.5 opacity-0 transition-all duration-200 ease-luxury group-hover:visible group-hover:translate-y-0 group-hover:opacity-100 group-focus-within:visible group-focus-within:translate-y-0 group-focus-within:opacity-100 max-[320px]:gap-1 md:inset-x-3 md:bottom-3 md:gap-2">
            <button
              onClick={handleQuickAdd}
              className="flex min-w-0 flex-1 items-center justify-center gap-1.5 bg-ink-900/95 py-2.5 text-[8px] uppercase tracking-[0.12em] text-cream-100 backdrop-blur transition-colors hover:bg-gold-400 max-[320px]:gap-1 max-[320px]:text-[7px] max-[320px]:tracking-[0.08em] md:gap-2 md:py-3 md:text-[10px] md:tracking-ultra-wide"
            >
              <ShoppingBag className="h-3 w-3 shrink-0 max-[320px]:h-2.5 max-[320px]:w-2.5 md:h-3.5 md:w-3.5" />
              <span className="whitespace-nowrap">Quick Add</span>
            </button>
            <button
              onClick={(e) => {
                e.preventDefault();
                e.stopPropagation();
                router.push(`/product/${product.slug}`);
              }}
              className="flex w-8 shrink-0 items-center justify-center bg-white/90 text-ink-900 backdrop-blur transition-colors hover:bg-white max-[320px]:w-7 md:w-12"
              aria-label="View product"
            >
              <Eye className="h-4 w-4" />
            </button>
          </div>
        </div>

        <div className="mt-3 flex items-start justify-between gap-2 md:mt-4 md:gap-3">
          <div className="min-w-0">
            <p className="truncate text-[8px] uppercase tracking-[0.12em] text-warmgray md:text-[10px] md:tracking-widest-2">
              {product.fabric}
            </p>
            <h3 className="mt-1 truncate font-serif text-[13px] font-medium leading-tight text-ink-900 md:text-[15px]">
              {product.name}
            </h3>
            <div className="mt-1.5 flex items-center gap-0.5 md:gap-1">
              <Star className="h-2.5 w-2.5 fill-gold-400 text-gold-400 md:h-3 md:w-3" />
              <span className="text-[10px] text-ink-500 md:text-[11px]">{product.rating}</span>
              <span className="truncate text-[10px] text-warmgray md:text-[11px]">({product.reviewsCount})</span>
            </div>
          </div>
          <div className="shrink-0 text-right">
            <p className="whitespace-nowrap font-sans text-[13px] font-medium tabular-nums text-ink-900 md:text-[15px]">
              {formatPrice(product.price, product.currency)}
            </p>
            {product.compareAt && (
              <p className="whitespace-nowrap font-sans text-[9px] tabular-nums text-warmgray line-through md:text-[11px]">
                {formatPrice(product.compareAt, product.currency)}
              </p>
            )}
          </div>
        </div>

        <div className="mt-2.5 flex gap-1.5">
          {product.colors.slice(0, 5).map((c) => (
            <span
              key={c.name}
              className="h-3 w-3 rounded-full border border-ink-900/10"
              style={{ backgroundColor: c.hex }}
              title={c.name}
            />
          ))}
          {product.colors.length > 5 && (
            <span className="text-[10px] text-warmgray">+{product.colors.length - 5}</span>
          )}
        </div>
      </Link>
    </motion.div>
  );
}
