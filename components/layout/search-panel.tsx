'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useState } from 'react';
import { MoreHorizontal, Search, X } from 'lucide-react';
import { products, categories, collections } from '@/data/products';
import { searchSite } from '@/lib/search';

export function SearchPanel({ onClose, onDismiss }: { onClose: () => void; onDismiss: () => void }) {
  const [query, setQuery] = useState('');
  const [showSuggestions, setShowSuggestions] = useState(false);
  const router = useRouter();
  const searchTerm = query.trim();
  const results = searchSite(searchTerm).slice(0, 8);
  const trending = products.filter((p) => p.trending).slice(0, 4);

  return (
    <div
      id="header-search"
      className="absolute right-0 top-[calc(50%+2rem)] z-10 mt-2 w-[calc(100vw-2rem)] max-w-[20rem] min-[558px]:right-full min-[558px]:top-1/2 min-[558px]:mr-2 min-[558px]:mt-0 min-[558px]:w-[136px] min-[558px]:-translate-y-1/2 min-[864px]:w-48"
    >
      <form
        role="search"
        onSubmit={(e) => {
          e.preventDefault();
          if (!searchTerm) return;
          onClose();
          router.push(`/search?q=${encodeURIComponent(searchTerm)}`);
        }}
        className="flex h-10 items-center gap-1 rounded-sm border border-ink-900/10 bg-cream-50 px-1.5 shadow-sm"
      >
        <button type="submit" aria-label="Submit search" className="shrink-0 text-warmgray">
          <Search className="h-4 w-4" />
        </button>
        <label htmlFor="header-search-input" className="sr-only">Search products and pages</label>
        <input
          id="header-search-input"
          autoFocus
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search..."
          className="min-w-0 flex-1 bg-transparent text-sm text-ink-900 placeholder:text-warmgray/70 focus:outline-none"
        />
        {!searchTerm && (
          <button
            type="button"
            onClick={() => setShowSuggestions(!showSuggestions)}
            aria-label="Explore suggestions"
            aria-expanded={showSuggestions}
            className="shrink-0 text-warmgray"
          >
            <MoreHorizontal className="h-4 w-4" />
          </button>
        )}
        <button type="button" onClick={onDismiss} aria-label="Close search" className="shrink-0 text-ink-900">
          <X className="h-4 w-4" />
        </button>
      </form>

      {(searchTerm || showSuggestions) && (
        <div className="absolute right-0 top-full mt-2 max-h-[min(60vh,24rem)] w-[calc(100vw-2rem)] max-w-sm overflow-y-auto rounded-sm border border-ink-900/10 bg-cream-50 px-4 shadow-lg">
          {searchTerm ? (
            results.length ? (
              <ul className="divide-y divide-ink-900/10">
                {results.map((result) => (
                  <li key={result.href}>
                    <Link
                      href={result.href}
                      onClick={onClose}
                      className="flex items-center justify-between gap-3 py-3 text-left transition-colors hover:text-gold-400"
                    >
                      <span className="font-serif text-base">{result.title}</span>
                      <span className="shrink-0 text-[10px] uppercase tracking-widest-2 text-warmgray">
                        {result.kind}
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="py-4 text-sm text-warmgray">No matching results. Try a different search.</p>
            )
          ) : (
            <div className="grid grid-cols-2 gap-5 py-4 sm:grid-cols-3">
              <div>
                <p className="eyebrow mb-3">Trending</p>
                <ul className="space-y-2">
                  {trending.map((p) => (
                    <li key={p.id}>
                      <Link href={`/product/${p.slug}`} onClick={onClose} className="text-sm text-ink-700 hover:text-gold-400">
                        {p.name}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <p className="eyebrow mb-3">Categories</p>
                <ul className="space-y-2">
                  {categories.map((c) => (
                    <li key={c.slug}>
                      <Link href={`/category/${c.slug}`} onClick={onClose} className="text-sm text-ink-700 hover:text-gold-400">
                        {c.name}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <p className="eyebrow mb-3">Collections</p>
                <ul className="space-y-2">
                  {collections.slice(0, 4).map((c) => (
                    <li key={c.slug}>
                      <Link href={`/collection/${c.slug}`} onClick={onClose} className="text-sm text-ink-700 hover:text-gold-400">
                        {c.name}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
