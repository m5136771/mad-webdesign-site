(() => {
  const config = window.MAD;

  // Count visits on the real site only, not on previews.
  if (location.hostname === config.host) {
    const s = document.createElement('script');
    s.async = true;
    s.src = `https://www.googletagmanager.com/gtag/js?id=${config.analyticsId}`;
    document.head.append(s);
    window.dataLayer = window.dataLayer || [];
    window.gtag = function () { window.dataLayer.push(arguments); };
    gtag('js', new Date());
    gtag('config', config.analyticsId);
  }
  const links = document.querySelectorAll('[data-whatsapp]');
  links.forEach((a) => a.addEventListener('click', () => window.gtag?.('event', 'whatsapp_click')));

  const dataEl = document.getElementById('sample-data');
  if (!dataEl) return;
  const data = JSON.parse(dataEl.textContent);
  const form = document.querySelector('[data-builder]');
  const nameInput = document.getElementById('try-name');
  const phone = document.querySelector('.phone');
  const part = (name) => phone.querySelector(`[data-sample="${name}"]`);
  const order = (name) => document.querySelector(`[data-order="${name}"]`);
  const sum = (items) => items.reduce((total, i) => total + i.price, 0);
  let sampleLang = data.lang;

  const element = (tag, text) => {
    const el = document.createElement(tag);
    el.textContent = text;
    return el;
  };

  function renderPhone(name, trade, chosen) {
    const sample = data.samples[sampleLang];
    const shown = name || sample.defaultName;
    phone.dataset.trade = trade;
    phone.lang = sampleLang;
    phone.classList.toggle('branded', chosen.has('brand'));
    part('name').textContent = shown;
    part('name').parentElement.classList.toggle('long', shown.length > 14);
    part('mark').textContent = [...shown][0].toUpperCase();
    part('nav').replaceChildren(...sample.nav.map((text) => element('span', text)));
    part('headline').textContent = sample[trade].headline;
    part('list').replaceChildren(...sample[trade].list.map((text) => element('li', text)));
    ['services', 'news', 'book', 'button'].forEach((key) => { part(key).textContent = sample[key]; });
    phone.querySelectorAll('[data-extra]').forEach((el) => { el.hidden = !chosen.has(el.dataset.extra); });
    phone.querySelectorAll('[data-sample-lang]').forEach((b) => b.setAttribute('aria-pressed', b.dataset.sampleLang === sampleLang));
  }

  function renderOrder(name, trade, chosen) {
    const monthly = [{ key: 'base', price: data.menu.base.price }, ...data.menu.monthly.filter((i) => chosen.has(i.key))];
    const once = data.menu.once.filter((i) => chosen.has(i.key));
    const lines = [
      ...monthly.map((i) => [data.items[i.key], `$${i.price}${data.perMonth}`]),
      ...once.map((i) => [data.items[i.key], `$${i.price} ${data.once}`]),
    ];
    const monthlyTotal = `$${sum(monthly)}`;

    order('lines').replaceChildren(...lines.map(([item, price]) => {
      const li = document.createElement('li');
      li.append(element('span', item), element('span', price));
      return li;
    }));
    order('monthly').textContent = monthlyTotal;
    order('bar').textContent = monthlyTotal;
    order('once-row').hidden = !once.length;
    order('once').textContent = `$${sum(once)}`;

    const total = [`${monthlyTotal}${data.perMonth}`, once.length ? `$${sum(once)} ${data.once}` : ''].filter(Boolean).join(' + ');
    const choices = `${data.text.choices}\n${lines.map(([item, price]) => `- ${item}: ${price}`).join('\n')}\n= ${total}`;
    order('field').value = choices;
    const greeting = name
      ? data.text.messageNamed.replace('{name}', () => name).replace('{trade}', () => data.trades[trade].toLowerCase())
      : data.text.message;
    links.forEach((a) => { a.href = `https://wa.me/${data.whatsapp}?text=${encodeURIComponent(`${greeting}\n\n${choices}`)}`; });
  }

  function render() {
    const name = nameInput.value.trim();
    const trade = form.elements.trade.value;
    const chosen = new Set([...form.querySelectorAll('[name="extra"]:checked')].map((i) => i.value));
    renderPhone(name, trade, chosen);
    renderOrder(name, trade, chosen);
  }

  form.addEventListener('input', render);
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    nameInput.blur();
    phone.scrollIntoView({ block: 'nearest' }); // on a phone the keyboard was covering it
  });
  phone.addEventListener('click', (e) => {
    const b = e.target.closest('[data-sample-lang]');
    if (b) { sampleLang = b.dataset.sampleLang; render(); }
  });
  render();

  // On phones a bar follows the price list with the running total. Elsewhere
  // on the page a WhatsApp button floats, except next to other contact options.
  const bar = document.querySelector('.bar');
  const float = document.querySelector('.float');
  const inView = new Map();
  const seen = (selector) => inView.get(document.querySelector(selector));
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((e) => inView.set(e.target, e.isIntersecting));
    bar.classList.toggle('show', !!seen('.menu') && !seen('.order .button'));
    float.classList.toggle('show', !seen('.hero') && !seen('.builder') && !seen('.contact'));
  });
  ['.hero', '.builder', '.menu', '.order .button', '.contact'].forEach((s) => observer.observe(document.querySelector(s)));
})();
