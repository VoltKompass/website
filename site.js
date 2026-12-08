// VoltKompass – gemeinsame Seitenlogik (Navigation, Lesefortschritt, Sprungleiste)
(function () {
  const nav = document.querySelector('.nav');
  const progress = document.querySelector('.read-progress');
  const article = document.querySelector('main article');

  function onScroll() {
    if (nav) nav.classList.toggle('scrolled', window.scrollY > 12);
    if (progress && article) {
      const start = article.offsetTop;
      const total = article.offsetHeight - window.innerHeight;
      const ratio = total > 0 ? Math.min(Math.max((window.scrollY - start) / total, 0), 1) : 0;
      progress.style.transform = `scaleX(${ratio})`;
    }
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', onScroll);
  onScroll();

  // Sprungleiste: aktiven Abschnitt hervorheben
  const jumpLinks = [...document.querySelectorAll('.article-jump a[href^="#"]')];
  const targets = jumpLinks
    .map(link => document.getElementById(decodeURIComponent(link.hash.slice(1))))
    .filter(Boolean);
  if (targets.length && 'IntersectionObserver' in window) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        jumpLinks.forEach(link => {
          const active = link.hash.slice(1) === entry.target.id;
          link.classList.toggle('is-active', active);
          if (active) link.scrollIntoView({ block: 'nearest', inline: 'nearest' });
        });
      });
    }, { rootMargin: '-40% 0px -55% 0px' });
    targets.forEach(t => observer.observe(t));
  }

  // Herkunft des Besuchs (nur Kategorie wie "tiktok"; nichts Persönliches).
  // Wird je Seitenaufruf aus ?von=, In-App-Browser und Verweis-Domain ermittelt.
  function ermittleHerkunft() {
    const von = new URLSearchParams(location.search).get('von');
    if (von) return von.toLowerCase().replace(/[^a-z0-9-]/g, '').slice(0, 30) || 'direkt';
    const ua = navigator.userAgent || '';
    if (/TikTok|musical_ly|BytedanceWebview|ByteLocale/i.test(ua)) return 'tiktok';
    if (/Instagram/i.test(ua)) return 'instagram';
    if (/FBAN|FBAV|FB_IAB|FBIOS/i.test(ua)) return 'facebook';
    let host = '';
    try { host = document.referrer ? new URL(document.referrer).hostname.replace(/^www\./, '') : ''; } catch (_) {}
    if (!host) return 'direkt';
    if (host === location.hostname.replace(/^www\./, '')) return 'intern';
    const liste = [
      [/tiktok\.com$/, 'tiktok'], [/instagram\.com$/, 'instagram'],
      [/(^|\.)facebook\.com$|(^|\.)fb\.com$|^fb\.me$/, 'facebook'],
      [/youtube\.com$|youtu\.be$/, 'youtube'], [/(^|\.)google\./, 'google'],
      [/bing\.com$/, 'bing'], [/duckduckgo\.com$/, 'duckduckgo'], [/ecosia\.org$/, 'ecosia'],
      [/digistore24\.com$|checkout-ds24\.com$/, 'digistore'],
      [/chatgpt\.com$|openai\.com$|perplexity\.ai$|claude\.ai$/, 'ki-suche'],
      [/pinterest\./, 'pinterest'], [/reddit\.com$/, 'reddit'], [/whatsapp\.com$/, 'whatsapp'],
      [/(^|\.)t\.co$|twitter\.com$|(^|\.)x\.com$/, 'x']
    ];
    for (const [re, name] of liste) if (re.test(host)) return name;
    return host.slice(0, 40);
  }
  // Bewusst nichts im Browser speichern (kein Cookie, kein Storage).
  let herkunft = 'direkt';
  try { herkunft = ermittleHerkunft(); } catch (_) {}

  // Klickzähler: Klicks auf Digistore-Links anonym zählen (ohne Cookies, ohne IP)
  function meldeKlick(e) {
    if (e.type === 'auxclick' && e.button !== 1) return;
    const a = e.target.closest && e.target.closest('a[href*="checkout-ds24.com"], a[href*="digistore24.com"]');
    if (!a) return;
    const m = a.href.match(/product\/(\d+)/);
    const daten = JSON.stringify({ p: m ? m[1] : '0', s: location.pathname, h: herkunft });
    try {
      if (!(navigator.sendBeacon && navigator.sendBeacon('/api/klick', new Blob([daten], { type: 'text/plain' })))) {
        fetch('/api/klick', { method: 'POST', body: daten, keepalive: true });
      }
    } catch (_) { /* Zählen darf den Kauf nie stören */ }
  }
  document.addEventListener('click', meldeKlick, true);
  document.addEventListener('auxclick', meldeKlick, true);

  // Aufrufzähler: Aufrufe der Pläne-Seiten anonym zählen (ohne Cookies, ohne IP)
  if (/^\/(stromlaufplaene(\.html)?$|schaltplan\/)/.test(location.pathname)) {
    try {
      const daten = JSON.stringify({ a: 1, s: location.pathname, v: new URLSearchParams(location.search).get('plan') || '', h: herkunft });
      if (!(navigator.sendBeacon && navigator.sendBeacon('/api/klick', new Blob([daten], { type: 'text/plain' })))) {
        fetch('/api/klick', { method: 'POST', body: daten, keepalive: true });
      }
    } catch (_) { /* Zählen darf nie stören */ }
  }
})();
