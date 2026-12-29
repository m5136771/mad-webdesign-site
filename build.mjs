import { cp, mkdir, rm, writeFile } from 'node:fs/promises';
import { site, languages } from './src/config.mjs';
import { homePage, thanksPage, privacyPage, pathFor } from './src/template.mjs';

const out = new URL('./build/', import.meta.url);
const all = Object.fromEntries(
  await Promise.all(languages.map(async (l) => [l.code, (await import(`./src/content/${l.code}.mjs`)).default])),
);

await rm(out, { recursive: true, force: true });
await cp(new URL('./static/', import.meta.url), out, { recursive: true });
await cp(new URL('./src/styles.css', import.meta.url), new URL('styles.css', out));
await cp(new URL('./src/main.js', import.meta.url), new URL('main.js', out));

const urls = [];
for (const lang of languages) {
  const t = all[lang.code];
  for (const [page, render] of Object.entries({ home: homePage, thanks: thanksPage, privacy: privacyPage })) {
    const path = pathFor(lang, t, page);
    const dir = new URL(`.${path}`, out);
    await mkdir(dir, { recursive: true });
    await writeFile(new URL('index.html', dir), render({ lang, t, all }));
    if (page !== 'thanks') urls.push(site.url + path);
  }
}
await writeFile(new URL('sitemap.xml', out), `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.map((u) => `<url><loc>${u}</loc></url>`).join('\n')}
</urlset>
`);
console.log(`Built ${languages.length * 3} pages into build/`);
