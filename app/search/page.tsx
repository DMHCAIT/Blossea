'use client';

import { useSearchParams } from 'next/navigation';
import Link from 'next/link';
import { Search } from 'lucide-react';
import { searchSite } from '@/lib/search';
import { ProductCard } from '@/components/ui/product-card';
import { PageHeader } from '@/components/layout/page-header';
import { Reveal } from '@/components/ui/reveal';

export default function SearchPage() {
  const params = useSearchParams();
  const q = params.get('q') || '';

  const results = searchSite(q);
  const pageResults = results.filter((result) => result.kind !== 'Product');
  const productResults = results.flatMap((result) => result.kind === 'Product' ? [result.product] : []);
  const pageMatches = pageResults.length > 0 && (
    <ul className="mt-8 divide-y divide-ink-900/10 border-y border-ink-900/10">
      {pageResults.map((result) => (
        <li key={result.href}>
          <Link href={result.href} className="flex items-center justify-between gap-3 py-4 transition-colors hover:text-gold-400">
            <span className="font-serif text-lg">{result.title}</span>
            <span className="text-[10px] uppercase tracking-widest-2 text-warmgray">{result.kind}</span>
          </Link>
        </li>
      ))}
    </ul>
  );
  const productMatches = productResults.length > 0 && (
    <div className="mt-8 grid grid-cols-2 gap-x-4 gap-y-10 md:gap-x-6 lg:grid-cols-4">
      {productResults.map((p, i) => (
        <ProductCard key={p.id} product={p} index={i} priority={i < 4} />
      ))}
    </div>
  );

  return (
    <>
      <PageHeader title={`Search: ${q || '—'}`} eyebrow="Results" />
      <section className="container-luxe py-10 md:py-14">
        {results.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-24 text-center">
            <Search className="h-12 w-12 text-warmgray" />
            <p className="mt-6 font-serif text-2xl">
              {q ? `No results for "${q}"` : 'Type something to search'}
            </p>
            <p className="mt-2 text-sm text-warmgray">
              Try a page, collection, category, fabric, or product name.
            </p>
            <Link href="/shop" className="btn-primary mt-8">Browse All Products</Link>
          </div>
        ) : (
          <>
            <Reveal direction="up">
              <p className="text-sm text-warmgray">
                {results.length} result{results.length > 1 ? 's' : ''} for{' '}
                <span className="text-ink-900">&ldquo;{q}&rdquo;</span>
              </p>
            </Reveal>
            {results[0].kind === 'Product' ? <>{productMatches}{pageMatches}</> : <>{pageMatches}{productMatches}</>}
          </>
        )}
      </section>
    </>
  );
}
