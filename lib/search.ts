import { categories, collections, products } from '@/data/products';
import type { Product } from '@/types';
import { searchEntries, type SearchEntry } from '@/lib/search-match';

type SearchItem = SearchEntry & (
  | { kind: 'Product'; href: string; product: Product }
  | { kind: 'Category' | 'Collection' | 'Page'; href: string }
);

const pages = [
  { title: 'Home', href: '/', keywords: ['homepage'] },
  { title: 'Shop', href: '/shop', keywords: ['all products', 'clothing'] },
  { title: 'Collections', href: '/collections', keywords: ['collection'] },
  { title: 'About Us', href: '/about', keywords: ['about', 'our story', 'the house'] },
  { title: 'Contact', href: '/contact', keywords: ['contact us', 'support'] },
  { title: 'FAQ', href: '/faq', keywords: ['frequently asked questions', 'help'] },
  { title: 'Shipping', href: '/shipping', keywords: ['delivery', 'shipping information'] },
  { title: 'Returns', href: '/returns', keywords: ['return policy', 'refund'] },
  { title: 'Privacy Policy', href: '/privacy', keywords: ['privacy'] },
  { title: 'Terms & Conditions', href: '/terms', keywords: ['terms', 'conditions'] },
  { title: 'Wishlist', href: '/wishlist', keywords: ['saved items', 'favorites', 'favourites'] },
  { title: 'Cart', href: '/cart', keywords: ['shopping bag', 'basket'] },
  { title: 'Checkout', href: '/checkout', keywords: ['payment'] },
  { title: 'Account', href: '/account', keywords: ['profile', 'orders'] },
  { title: 'Login', href: '/login', keywords: ['sign in'] },
  { title: 'Sign Up', href: '/signup', keywords: ['register', 'create account'] },
  { title: 'Forgot Password', href: '/forgot-password', keywords: ['reset password'] },
  { title: 'Search', href: '/search', keywords: ['search results'] },
];

const searchItems: SearchItem[] = [
  ...collections.map((collection): SearchItem => ({
    kind: 'Collection',
    title: collection.name,
    href: `/collection/${collection.slug}`,
    keywords: [collection.slug, collection.tagline],
    description: collection.description,
  })),
  ...categories.map((category): SearchItem => ({
    kind: 'Category',
    title: category.name,
    href: `/category/${category.slug}`,
    keywords: [category.slug, category.tagline],
  })),
  ...pages.map((page): SearchItem => ({ ...page, kind: 'Page' })),
  ...products.map((product): SearchItem => ({
    kind: 'Product',
    title: product.name,
    href: `/product/${product.slug}`,
    keywords: [product.slug, product.fabric, product.category, ...product.collections],
    description: product.description,
    product,
  })),
];

export function searchSite(query: string) {
  return searchEntries(query, searchItems);
}
