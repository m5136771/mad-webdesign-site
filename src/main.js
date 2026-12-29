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
  const form = document.querySelector('[data-try]');
  const nameInput = document.getElementById('try-name');
  const phone = document.querySelector('.phone');
  const part = (name) => phone.querySelector(`[data-sample="${name}"]`);
  let sampleLang = data.lang;

  function render() {
    const name = nameInput.value.trim();
    const trade = form.elements.trade.value;
    const sample = data.samples[sampleLang];
    const shown = name || sample.defaultName;

    phone.dataset.trade = trade;
    phone.lang = sampleLang;
    part('name').textContent = shown;
    part('name').classList.toggle('long', shown.length > 16);
    part('headline').textContent = sample[trade].headline;
    part('services').textContent = sample.services;
    part('button').textContent = sample.button;
    part('list').replaceChildren(...sample[trade].list.map((text) => {
      const li = document.createElement('li');
      li.textContent = text;
      return li;
    }));
    phone.querySelectorAll('[data-sample-lang]').forEach((b) => b.setAttribute('aria-pressed', b.dataset.sampleLang === sampleLang));

    const message = name
      ? data.messageNamed.replace('{name}', () => name).replace('{trade}', () => data.trades[trade].toLowerCase())
      : data.message;
    links.forEach((a) => { a.href = `https://wa.me/${data.whatsapp}?text=${encodeURIComponent(message)}`; });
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

  // The floating button steps aside while the main button, the sample or the contact form is on screen.
  const float = document.querySelector('.float');
  const inView = new Map();
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((e) => inView.set(e.target, e.isIntersecting));
    float.classList.toggle('show', ![...inView.values()].includes(true));
  });
  document.querySelectorAll('.hero-cta, .hero-phone, .contact').forEach((el) => observer.observe(el));
})();
