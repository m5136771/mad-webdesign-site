import { site, languages, trades, menu, work } from './config.mjs';
import { art } from './art.mjs';

const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
const fill = (s, values) => s.replace(/\{(\w+)\}/g, (_, k) => values[k]);

export const whatsappUrl = (text) => `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(text)}`;

const whatsappIcon = '<svg class="wa-icon" viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/></svg>';

const whatsappLink = (t, text, className) =>
  `<a class="${className}" data-whatsapp href="${esc(whatsappUrl(t.order.message))}">${whatsappIcon}<span>${esc(text)}</span></a>`;

// Path of a page ('home', 'thanks' or 'privacy') in a given language.
export const pathFor = (lang, t, page) => (page === 'home' ? lang.path : `${lang.path}${t[page].slug}/`);

function layout({ lang, t, all, page, title, description, body, scripts = '' }) {
  const urlFor = (l) => site.url + pathFor(l, all[l.code], page);
  return `<!doctype html>
<html lang="${t.htmlLang}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(title)}</title>
<meta name="description" content="${esc(description)}">
${page === 'thanks' ? '<meta name="robots" content="noindex">' : ''}
<link rel="canonical" href="${urlFor(lang)}">
${languages.map((l) => `<link rel="alternate" hreflang="${l.code}" href="${urlFor(l)}">`).join('\n')}
<link rel="alternate" hreflang="x-default" href="${urlFor(languages[0])}">
<meta property="og:type" content="website">
<meta property="og:site_name" content="${esc(site.name)}">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(description)}">
<meta property="og:url" content="${urlFor(lang)}">
<meta property="og:image" content="${site.url}/img/share-${lang.code}.png">
<meta name="twitter:card" content="summary_large_image">
<meta name="theme-color" content="#0F2742">
<link rel="icon" href="/favicon.png" type="image/png">
<link rel="apple-touch-icon" href="/apple-touch-icon.png">
<link rel="preload" href="/fonts/archivo.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="/styles.css">
</head>
<body class="page-${page}">
<a class="skip" href="#content">${esc(t.skip)}</a>
<header class="top">
  <a class="logo" href="${lang.path}"><img src="/img/mad-signature-white.svg" alt="${esc(site.name)}" width="64" height="64"></a>
  <nav class="langs" aria-label="${esc(t.languageNav)}">
    ${languages.map((l) => `<a href="${pathFor(l, all[l.code], page)}" lang="${l.code}" hreflang="${l.code}"${l.code === lang.code ? ' aria-current="true"' : ''}>${l.label}</a>`).join('\n    ')}
  </nav>
</header>
<main id="content">
${body}
</main>
<footer class="foot">
  <p>${esc(site.name)}, ${esc(t.footer.place)}</p>
  <p><a href="tel:${site.phone}">${site.phoneDisplay}</a> <a href="mailto:${site.email}">${site.email}</a> <a href="${pathFor(lang, t, 'privacy')}">${esc(t.footer.privacy)}</a></p>
</footer>
<script>window.MAD=${JSON.stringify({ analyticsId: site.analyticsId, host: new URL(site.url).hostname })}</script>
${scripts}<script src="/main.js" defer></script>
</body>
</html>
`;
}

function phone(lang, t) {
  const s = t.sample;
  const first = trades[0];
  // Parts marked data-extra appear when that extra is in the order.
  return `<div class="phone" id="sample" role="group" aria-label="${esc(s.label)}" data-trade="${first}" lang="${lang.code}">
      <div class="screen">
        <div class="sample-top">
          <p class="sample-name"><span class="sample-mark" data-extra="brand" data-sample="mark" hidden>${esc(s.defaultName[0])}</span><span data-sample="name">${esc(s.defaultName)}</span></p>
          <div class="sample-langs">${languages.map((l) => `<button type="button" data-sample-lang="${l.code}" aria-label="${l.label}" aria-pressed="${l.code === lang.code}">${l.short}</button>`).join('')}</div>
        </div>
        <p class="sample-nav" data-extra="pages" data-sample="nav" hidden></p>
        <div class="sample-art">${Object.values(art).join('')}</div>
        <div class="sample-body">
          <p class="sample-headline" data-sample="headline">${esc(s[first].headline)}</p>
          <p class="sample-services" data-sample="services">${esc(s.services)}</p>
          <ul data-sample="list">${s[first].list.map((i) => `<li>${esc(i)}</li>`).join('')}</ul>
        </div>
        <p class="sample-news" data-extra="google" data-sample="news" hidden></p>
        <p class="sample-book" data-extra="booking" data-sample="book" hidden></p>
        <p class="sample-wa">${whatsappIcon}<span data-sample="button">${esc(s.button)}</span></p>
      </div>
    </div>`;
}

// A note in technical language that opens with a tap, a click or the keyboard.
const techNote = (t, subject, inner) =>
  `<details class="tech"><summary>${esc(t.tech.label)}<span class="unseen">: ${esc(subject)}</span></summary><div>${inner}</div></details>`;

const dollars = (n) => `$${n}`;

function extraRow(t, item, group) {
  const [name, about] = t.builder.items[item.key];
  const unit = group === 'monthly' ? t.builder.perMonth : t.builder.once;
  // The note sits outside the label, so opening it doesn't tick the box.
  return `<div class="extra-row"><label class="extra">
          <input type="checkbox" name="extra" value="${item.key}" id="x-${item.key}">
          <span class="extra-text"><strong>${esc(name)}</strong><span>${esc(about)}</span></span>
          <span class="price">${group === 'monthly' ? '+' : ''}${dollars(item.price)}<small>${esc(unit)}</small></span>
        </label>
        ${techNote(t, name, `<p>${esc(t.tech[item.key])}</p>`)}</div>`;
}

export function homePage({ lang, t, all }) {
  const c = t.contact;
  const o = t.builder;
  const base = dollars(menu.base.price);
  const body = `
<section class="hero">
  <div class="wrap">
    <h1>${esc(t.hero.title)}</h1>
    <p class="lead">${esc(t.hero.lead)}</p>
    <p class="from"><strong>${esc(fill(t.hero.from, { price: base }))}</strong> ${esc(t.hero.fromNote)}</p>
  </div>
</section>

<section class="builder" id="order">
  <form class="wrap builder-grid" data-builder>
    <div class="you">
      <h2>${esc(o.title)}</h2>
      <p class="intro">${esc(o.intro)}</p>
      <label for="try-name">${esc(t.hero.nameLabel)}</label>
      <input id="try-name" type="text" maxlength="40" autocomplete="organization" enterkeyhint="done">
      <fieldset>
        <legend>${esc(t.hero.tradeLabel)}</legend>
        <div class="trades">${trades.map((k, i) => `<label><input type="radio" name="trade" value="${k}"${i === 0 ? ' checked' : ''}><span>${esc(t.trades[k])}</span></label>`).join('')}</div>
      </fieldset>
    </div>

    <div class="sample"><div class="sample-stay">
      ${phone(lang, t)}
      <p class="caption">${esc(t.hero.caption)}</p>
    </div></div>

    <div class="menu">
      <h3>${esc(o.baseTitle)}</h3>
      <div class="base">
        <p class="base-head"><strong>${esc(o.items.base[0])}</strong> <span class="price">${base}<small>${esc(o.perMonth)}</small></span></p>
        <p>${esc(o.items.base[1])}</p>
        <ul>${o.included.map((i) => `<li>${esc(i)}</li>`).join('')}</ul>
        ${techNote(t, o.items.base[0], `<dl>${t.tech.base.map(([a, b]) => `<dt>${esc(a)}</dt><dd>${esc(b)}</dd>`).join('')}</dl>`)}
      </div>
      <fieldset>
        <legend>${esc(o.monthlyTitle)}</legend>
        ${menu.monthly.map((i) => extraRow(t, i, 'monthly')).join('\n        ')}
      </fieldset>
      <fieldset>
        <legend>${esc(o.onceTitle)}</legend>
        ${menu.once.map((i) => extraRow(t, i, 'once')).join('\n        ')}
      </fieldset>

      <div class="order">
        <h3>${esc(o.orderTitle)}</h3>
        <ul data-order="lines"><li><span>${esc(o.items.base[0])}</span><span>${base}${esc(o.perMonth)}</span></li></ul>
        <dl aria-live="polite">
          <div class="total"><dt>${esc(o.monthlyTotal)}</dt><dd data-order="monthly">${base}</dd></div>
          <div data-order="once-row" hidden><dt>${esc(o.onceTotal)}</dt><dd data-order="once"></dd></div>
          <div><dt>${esc(o.today)}</dt><dd>$0</dd></div>
        </dl>
        <p>${esc(o.note)}</p>
        ${whatsappLink(t, t.hero.cta, 'button')}
      </div>
    </div>
  </form>
</section>

<section class="steps">
  <div class="wrap">
    <h2>${esc(t.steps.title)}</h2>
    <ol>${t.steps.items.map(([a, b], i) => `
      <li><h3>${esc(a)}</h3><p>${esc(b)}</p>${techNote(t, a, `<p>${esc(t.tech.steps[i])}</p>`)}</li>`).join('')}
    </ol>
  </div>
</section>

<section class="wrap work">
  <h2>${esc(t.work.title)}</h2>
  <div class="work-grid">${work.map((w) => `
    <article>
      <a href="${w.url}" aria-label="${esc(fill(t.work.visit, { name: w.name }))}"><img src="${w.image}" alt="" width="1200" height="750" loading="lazy"></a>
      <h3>${esc(w.name)}</h3>
      <p>${esc(t.work[w.key])}</p>
    </article>`).join('')}
  </div>
</section>

<section class="about">
  <div class="wrap about-grid">
    <img src="/img/mad-signature.svg" alt="" width="320" height="320" loading="lazy">
    <div>
      <h2>${esc(t.about.title)}</h2>
      ${t.about.text.map((p) => `<p>${esc(p)}</p>`).join('\n      ')}
      ${techNote(t, site.name, `<p>${esc(t.tech.about)}</p>`)}
    </div>
  </div>
</section>

<section class="wrap faq">
  <h2>${esc(t.faq.title)}</h2>
  <div>${t.faq.items.map(([q, a]) => `
    <details><summary>${esc(q)}</summary><p>${esc(fill(a, { price: base }))}</p></details>`).join('')}
  </div>
</section>

<section class="contact" id="contact">
  <div class="wrap contact-grid">
    <div>
      <h2>${esc(c.title)}</h2>
      <p>${esc(c.lead)}</p>
      <p class="direct"><a href="tel:${site.phone}">${site.phoneDisplay}</a><a href="mailto:${site.email}">${site.email}</a></p>
    </div>
    <form name="contact" method="POST" action="${pathFor(lang, t, 'thanks')}" data-netlify="true" netlify-honeypot="bot-field">
      <input type="hidden" name="form-name" value="contact">
      <input type="hidden" name="language" value="${lang.code}">
      <input type="hidden" name="order" data-order="field">
      <p hidden><label>${esc(c.bot)} <input name="bot-field"></label></p>
      <label for="c-name">${esc(c.name)}</label><input id="c-name" name="name" autocomplete="name" required>
      <label for="c-bus">${esc(c.business)}</label><input id="c-bus" name="busName" autocomplete="organization" required>
      <label for="c-reach">${esc(c.reach)}</label><input id="c-reach" name="contact" required>
      <label for="c-msg">${esc(c.message)}</label><textarea id="c-msg" name="message" rows="3"></textarea>
      <button class="button" type="submit">${esc(c.send)}</button>
    </form>
  </div>
</section>
${whatsappLink(t, t.whatsappShort, 'float')}
<div class="bar"><p><strong data-order="bar">${base}</strong>${esc(o.perMonth)}</p><a href="#sample">${esc(o.seeSample)}</a>${whatsappLink(t, t.whatsappShort, 'bar-wa')}</div>`;

  const data = {
    lang: lang.code,
    whatsapp: site.whatsapp,
    text: t.order,
    menu,
    items: Object.fromEntries(Object.entries(o.items).map(([k, [name]]) => [k, name])),
    perMonth: o.perMonth,
    once: o.once,
    trades: t.trades,
    samples: Object.fromEntries(languages.map((l) => [l.code, all[l.code].sample])),
  };
  const business = {
    '@context': 'https://schema.org',
    '@type': 'ProfessionalService',
    name: site.name,
    description: t.description,
    url: site.url + lang.path,
    image: `${site.url}/img/share-${lang.code}.png`,
    telephone: site.phone,
    email: site.email,
    address: { '@type': 'PostalAddress', addressLocality: 'Salisbury', addressRegion: 'MD', addressCountry: 'US' },
    areaServed: "Maryland's Lower Shore",
    knowsLanguage: languages.map((l) => l.code),
    priceRange: `From ${base} a month`,
  };
  return layout({
    lang, t, all, page: 'home', title: t.title, description: t.description, body,
    scripts: `<script type="application/ld+json">${JSON.stringify(business).replace(/</g, '\\u003c')}</script>\n<script type="application/json" id="sample-data">${JSON.stringify(data).replace(/</g, '\\u003c')}</script>\n`,
  });
}

export function thanksPage({ lang, t, all }) {
  const body = `<section class="wrap plain">
  <h1>${esc(t.thanks.title)}</h1>
  <p class="lead">${esc(t.thanks.text)}</p>
  <p>${whatsappLink(t, t.thanks.cta, 'button')}</p>
  <p><a href="${lang.path}">${esc(t.thanks.home)}</a></p>
</section>`;
  return layout({ lang, t, all, page: 'thanks', title: `${t.thanks.title} | ${site.name}`, description: t.description, body });
}

export function privacyPage({ lang, t, all }) {
  const mail = `<a href="mailto:${site.email}">${site.email}</a>`;
  const body = `<section class="wrap plain">
  <h1>${esc(t.privacy.title)}</h1>
  ${t.privacy.sections.map(([h, p]) => `<h2>${esc(h)}</h2>\n  <p>${fill(esc(p), { email: mail })}</p>`).join('\n  ')}
</section>`;
  return layout({ lang, t, all, page: 'privacy', title: `${t.privacy.title} | ${site.name}`, description: t.description, body });
}
