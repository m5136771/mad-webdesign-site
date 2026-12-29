import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { languages } from '../src/config.mjs';

const root = join(import.meta.dirname, '..');
const content = Object.fromEntries(await Promise.all(
  languages.map(async (l) => [l.code, (await import(`../src/content/${l.code}.mjs`)).default]),
));
const page = (path) => readFileSync(join(root, 'build', path, 'index.html'), 'utf8');

const shape = (v) => (v && typeof v === 'object'
  ? Object.fromEntries(Object.entries(v).map(([k, x]) => [k, shape(x)]))
  : typeof v);

test('every language has the same content as English, with nothing empty', () => {
  for (const l of languages) assert.deepEqual(shape(content[l.code]), shape(content.en), l.code);
  assert.doesNotMatch(JSON.stringify(content), /""/);
});

test('every link and file on every page exists', () => {
  for (const l of languages) {
    for (const path of [l.path, `${l.path}${content[l.code].thanks.slug}/`, `${l.path}${content[l.code].privacy.slug}/`]) {
      for (const [, url] of page(path).matchAll(/(?:href|src|action)="(\/[^"]*)"/g)) {
        const file = join(root, 'build', url, url.endsWith('/') ? 'index.html' : '');
        assert.ok(existsSync(file), `${path} points to missing ${url}`);
      }
    }
  }
});

test('the contact form reaches Netlify and thanks people in their language', () => {
  for (const l of languages) {
    const html = page(l.path);
    assert.match(html, /name="contact" method="POST"[^>]*data-netlify="true"/);
    assert.ok(html.includes(`action="${l.path}${content[l.code].thanks.slug}/"`));
  }
});

test('no price is published while it is still being tested', () => {
  for (const l of languages) assert.doesNotMatch(page(l.path), /\$\d/);
});
