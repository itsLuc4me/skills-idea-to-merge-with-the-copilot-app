import test from 'node:test';
import assert from 'node:assert/strict';
import {
  normalizeUrl,
  loadBookmarks,
  formatBookmark,
} from '../src/lib/bookmarks.js';

test('URL with and without https normalizes to the same value', () => {
  assert.equal(normalizeUrl('example.com'), normalizeUrl('https://example.com'));
  assert.equal(normalizeUrl('https://example.com'), 'https://example.com/');
});

test('loading empty storage recovers to an empty list', () => {
  assert.deepEqual(loadBookmarks(''), []);
  assert.deepEqual(loadBookmarks(null), []);
});

test('loading corrupted storage recovers instead of throwing', () => {
  assert.deepEqual(loadBookmarks('{not json'), []);
});

test('loading legacy and non-array storage recovers instead of throwing', () => {
  assert.deepEqual(loadBookmarks('{"url":"https://example.com","slug":"mona-1"}'), []);
  assert.deepEqual(loadBookmarks('[{"url":"legacy"},"not a bookmark"]'), []);
});

test('saved bookmark formats with the exact separator', () => {
  assert.equal(
    formatBookmark({ url: 'https://www.example.com', slug: 'mona-7fk2' }),
    'https://www.example.com :: mona-7fk2',
  );
});
