import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { languages, menu } from '../src/config.mjs';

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

test('every extra on the price list has a name, a description and its price in every language', () => {
  for (const l of languages) {
    const html = page(l.path);
    const { items } = content[l.code].builder;
    assert.deepEqual(Object.keys(items), ['base', ...menu.monthly, ...menu.once].map((i) => i.key ?? i));
    for (const { key, price } of [...menu.monthly, ...menu.once]) {
      const row = html.match(new RegExp(`<label class="extra">\\s*<input[^>]*value="${key}"[\\s\\S]*?</label>`))?.[0];
      assert.ok(row?.includes(`$${price}<`), `${l.code} ${key}`);
    }
  }
});

test('no price is typed into the wording, so the list in config is the only place to change one', () => {
  assert.doesNotMatch(JSON.stringify(content), /\$\d/);
});

// Trade words belong in the technical notes (content.tech). The privacy page
// has to name the services it uses, so it is left out too.
test('the page itself stays in plain words', () => {
  const jargon = /\b(html|css|javascript|seo|hosting|hospedagem|alojamiento|dom[aí]ni?o?|domain|dns|https?|cms|cdn|responsive|responsiv[ao]|landing|plugins?|framework|demos?|branding|sitemap|structured data|mobile-first|ux|ui)\b/i;
  for (const l of languages) {
    const { tech, privacy, ...plain } = content[l.code];
    const found = JSON.stringify(plain).match(jargon);
    assert.equal(found, null, `${l.code}: ${found?.[0]}`);
  }
});

test('everything on the price list and every step has a technical note', () => {
  for (const l of languages) {
    const { tech, steps } = content[l.code];
    for (const { key } of [...menu.monthly, ...menu.once]) assert.ok(tech[key], key);
    assert.equal(tech.steps.length, steps.items.length);
  }
});
