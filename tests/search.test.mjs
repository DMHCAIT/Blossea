import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';
import ts from 'typescript';

const source = readFileSync(new URL('../lib/search-match.ts', import.meta.url), 'utf8');
const javascript = ts.transpile(source, { module: ts.ModuleKind.ESNext, target: ts.ScriptTarget.ES2020 });
const { searchEntries } = await import(`data:text/javascript;base64,${Buffer.from(javascript).toString('base64')}`);

const entries = [
  { title: 'Noir Tailored Oxford Shirt', keywords: ['egyptian cotton', 'daily-wear'] },
  { title: 'Daily Wear', keywords: ['daily-wear'], description: 'Considered basics' },
  { title: 'Contact', keywords: ['contact us'] },
  { title: 'Shirts', keywords: ['shirts'] },
];

test('ranks an exact collection title above products in that collection', () => {
  const results = searchEntries('daily wear', entries);
  assert.equal(results[0].title, 'Daily Wear');
  assert.ok(results.some((entry) => entry.title === 'Noir Tailored Oxford Shirt'));
});

test('matches common typos and transpositions across product and page names', () => {
  assert.equal(searchEntries('daliy waer', entries)[0].title, 'Daily Wear');
  assert.equal(searchEntries('daly wer', entries)[0].title, 'Daily Wear');
  assert.equal(searchEntries('contcat', entries)[0].title, 'Contact');
  assert.equal(searchEntries('noir tailored oxfrd shrit', entries)[0].title, 'Noir Tailored Oxford Shirt');
});

test('ranks a multiword title match above an unordered keyword match', () => {
  const results = searchEntries('alphx bravx charlx deltx echx', [
    { title: 'Keyword match', keywords: ['echx deltx charlx bravx alphx'] },
    { title: 'Alpha Bravo Charlz Delta Echo', keywords: [] },
  ]);
  assert.equal(results[0].title, 'Alpha Bravo Charlz Delta Echo');
});

test('matches partial terms and descriptions without inventing unrelated results', () => {
  assert.equal(searchEntries('shi', entries)[0].title, 'Shirts');
  assert.equal(searchEntries('considered basics', entries)[0].title, 'Daily Wear');
  assert.deepEqual(searchEntries('zzzzzzzz', entries), []);
  assert.deepEqual(searchEntries('  ---  ', entries), []);
});
