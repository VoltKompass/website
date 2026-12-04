"""Erzeugt rechner.html: Kabelrechner und Sicherungsrechner auf einer eigenen Seite.

Aufruf (im Ordner website):  python werkzeuge/rechner_seite.py

Die Rechner (HTML, CSS, Skript) werden aus den beiden Beitragsseiten übernommen, damit es
nur eine Fassung jedes Rechners gibt. Nach jeder Änderung an einem Rechner einmal ausführen.
Der Sicherungsrechner bekommt das Präfix "sr-" vor alle IDs und Radio-Namen, weil beide
Rechner dieselben IDs benutzen (inI, inA, resBig ...).
"""
import re, pathlib

SITE = pathlib.Path(__file__).resolve().parent.parent
KABEL = SITE / 'kabelquerschnitt-wohnmobil-kabelrechner.html'
SICH = SITE / 'sicherung-kabel-wohnmobil-sicherungsrechner.html'
ZIEL = SITE / 'rechner.html'
VORLAGE_KOPF = SITE / 'produkte.html'   # Kopfzeile und Fußzeile kommen von hier
P = 'sr-'


def lesen(p):
    return p.read_text(encoding='utf-8')


def calc_div(src, root_id):
    """Das komplette <div class="calc" id="root_id"> ... </div> ausschneiden."""
    start = src.index(f'<div class="calc" id="{root_id}"')
    tag = re.compile(r'<(/?)div\b[^>]*>')
    tiefe = 0
    for m in tag.finditer(src, start):
        tiefe += -1 if m.group(1) else 1
        if tiefe == 0:
            return src[start:m.end()]
    raise ValueError('Ende des Rechners nicht gefunden: ' + root_id)


def rechner_skript(src, marke):
    i = src.index(marke)
    a = src.rindex('<script>', 0, i) + len('<script>')
    e = src.index('</script>', i)
    return src[a:e]


def style_block(src):
    a = src.index('<style>') + len('<style>')
    return src[a:src.index('</style>', a)]


def praefix_html(h):
    # nur echte Attribute, nicht data-for="..." (Sichtbarkeit der Felder)
    h = re.sub(r'(?<=\s)(id|for|aria-labelledby|aria-controls)="([^"]+)"', lambda m: f'{m.group(1)}="{P}{m.group(2)}"', h)
    h = re.sub(r'url\(#([^)]+)\)', lambda m: f'url(#{P}{m.group(1)})', h)
    h = re.sub(r'name="(mode|sys)"', lambda m: f'name="{P}{m.group(1)}"', h)
    return h


def praefix_js(js):
    alt = "var $ = function (id) { return document.getElementById(id); };"
    assert alt in js, 'Hilfsfunktion $ im Sicherungsrechner geändert, Skript anpassen'
    js = js.replace(alt, "var $ = function (id) { return document.getElementById('" + P + "' + id); };")
    alt = """root.querySelector('input[name="' + name + '"]:checked')"""
    assert alt in js, 'Funktion radio() im Sicherungsrechner geändert, Skript anpassen'
    neu = """root.querySelector('input[name="PFX' + name + '"]:checked')""".replace('PFX', P)
    js = js.replace(alt, neu)
    js = re.sub(r"\.id === '", ".id === '" + P, js)
    assert 'getElementById(' not in js.replace("getElementById('" + P + "' + id)", ''), 'weiterer getElementById-Aufruf'
    return js


def praefix_css(css):
    # nur ID-Selektoren, keine Farbwerte (#fff, #c8312f ...)
    return re.sub(r'#([A-Za-z][A-Za-z0-9]*)(?=[\s.,{:>])', lambda m: m.group(0) if re.fullmatch(r'[0-9a-fA-F]{3,8}', m.group(1)) else f'#{P}{m.group(1)}', css)


def ids(h):
    return set(re.findall(r'\bid="([^"]+)"', h))


def main():
    k_src, s_src = lesen(KABEL), lesen(SICH)

    k_html = calc_div(k_src, 'kabelrechner')
    s_html = praefix_html(calc_div(s_src, 'sicherungsrechner'))
    # Querverweis im Sicherungsrechner zeigt auf den Kabelrechner dieser Seite
    s_html = s_html.replace('href="kabelquerschnitt-wohnmobil-kabelrechner.html#rechner"', 'href="#kabel" data-tab-link="kabel"')

    k_js = rechner_skript(k_src, '/* ===== VoltKompass Kabelrechner')
    s_js = praefix_js(rechner_skript(s_src, '/* ===== VoltKompass Sicherungsrechner'))

    # CSS: Sicherungsrechner enthält alle Rechner-Regeln (calc, seg, sim, bars)
    css = praefix_css(style_block(s_src))

    doppelt = ids(k_html) & ids(s_html)
    assert not doppelt, f'doppelte IDs: {doppelt}'
    for name in set(re.findall(r"\$\('([^']+)'\)", s_js)):
        assert P + name in ids(s_html), f'Sicherungsrechner: ID {name} fehlt'
    for name in set(re.findall(r"\$\('([^']+)'\)", k_js)):
        assert name in ids(k_html), f'Kabelrechner: ID {name} fehlt'

    vorlage = lesen(VORLAGE_KOPF)
    a = vorlage.index('<header class="nav">'); e = vorlage.index('</header>') + len('</header>')
    header = vorlage[a:e]
    a = vorlage.index('<footer>'); e = vorlage.index('</footer>') + len('</footer>')
    footer = vorlage[a:e]

    seite = SEITE.format(css=css, header=header, footer=footer, k_html=k_html, s_html=s_html, k_js=k_js, s_js=s_js)
    ZIEL.write_text(seite, encoding='utf-8', newline='\n')
    print('rechner.html geschrieben:', len(seite), 'Zeichen')


SEITE = '''<!DOCTYPE html>
<html lang="de">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Kabelrechner und Sicherungsrechner fürs Wohnmobil | VoltKompass</title>
  <meta name="description" content="Kostenlose Rechner für die Wohnmobil-Elektrik: Kabelrechner für Querschnitt, Länge, Strom und Spannungsabfall bei 12, 24 und 48 Volt und Sicherungsrechner für die passende Sicherung zu Kabel oder Gerät.">
  <meta name="robots" content="index, follow, max-image-preview:large">
  <link rel="canonical" href="https://voltkompass.com/rechner.html">

  <meta property="og:type" content="website">
  <meta property="og:locale" content="de_DE">
  <meta property="og:site_name" content="VoltKompass">
  <meta property="og:title" content="Kabelrechner und Sicherungsrechner fürs Wohnmobil | VoltKompass">
  <meta property="og:description" content="Kabelquerschnitt und Sicherung für deine Wohnmobil-Elektrik berechnen.">
  <meta property="og:url" content="https://voltkompass.com/rechner.html">
  <meta property="og:image" content="https://voltkompass.com/assets/blog/kabelquerschnitt-kabelrechner/1120-ampere-70mm2-titelbild.jpg">
  <meta name="twitter:card" content="summary_large_image">

  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@400;500;600;700&family=Orbitron:wght@700;800&family=Inter:wght@400;500;600&display=swap" rel="stylesheet" />
  <link rel="stylesheet" href="styles.css?v=20261028-2">
  <link rel="stylesheet" href="blog.css?v=20260730-1">
<link rel="stylesheet" href="theme.css?v=20261127-2" />
  <link rel="icon" type="image/png" sizes="192x192" href="/favicon-192x192.png">
  <link rel="icon" type="image/png" sizes="48x48" href="/favicon-48x48.png">
  <link rel="alternate icon" href="/favicon.ico" sizes="any">

  <style>
    /* Erzeugt von werkzeuge/rechner_seite.py: nicht von Hand ändern */
{css}
    /* Rechner-Seite: Umschalter */
    .rechner-kopf{{padding:clamp(28px,4vw,48px) 0 8px}}
    .rechner-kopf h1{{margin:10px 0 12px}}
    .rechner-tabs{{display:grid;grid-template-columns:1fr 1fr;gap:12px;margin:22px 0 0}}
    .rechner-tab{{display:flex;flex-direction:column;align-items:flex-start;gap:4px;padding:16px 20px;border-radius:16px;border:1px solid var(--line-2);background:rgba(0,0,0,.22);color:var(--text-2);font:inherit;text-align:left;cursor:pointer;transition:border-color .2s,background .2s,color .2s}}
    .rechner-tab b{{font-family:"Orbitron",var(--font);font-size:clamp(1rem,2.4vw,1.25rem);color:#fff}}
    .rechner-tab span{{font-size:.88rem;color:var(--mute)}}
    .rechner-tab[aria-selected="true"]{{border-color:var(--gold);background:rgba(230,178,0,.12)}}
    .rechner-tab[aria-selected="true"] b{{color:var(--gold)}}
    .rechner-tab:focus-visible{{outline:2px solid var(--gold-hi);outline-offset:2px}}
    .rechner-panel{{padding:8px 0 clamp(40px,5vw,72px)}}
    .rechner-panel[hidden]{{display:none}}
    .rechner-panel .calc{{margin-top:18px}}
    .rechner-panel h2{{margin:18px 0 6px;font-size:clamp(1.3rem,2.6vw,1.7rem)}}
    .rechner-panel .blog-intro{{margin:0}}
    @media (max-width:560px){{.rechner-tab{{padding:12px 14px}}.rechner-tab span{{display:none}}}}
  </style>

  <script type="application/ld+json">
  {{
    "@context": "https://schema.org",
    "@type": "WebPage",
    "@id": "https://voltkompass.com/rechner.html#page",
    "name": "Kabelrechner und Sicherungsrechner fürs Wohnmobil",
    "url": "https://voltkompass.com/rechner.html",
    "inLanguage": "de-DE",
    "publisher": {{"@id": "https://voltkompass.com/#organization"}},
    "hasPart": [
      {{"@type": "WebApplication", "name": "Kabelrechner", "applicationCategory": "UtilityApplication", "operatingSystem": "Browser", "url": "https://voltkompass.com/rechner.html#kabel", "offers": {{"@type": "Offer", "price": "0", "priceCurrency": "EUR"}}}},
      {{"@type": "WebApplication", "name": "Sicherungsrechner", "applicationCategory": "UtilityApplication", "operatingSystem": "Browser", "url": "https://voltkompass.com/rechner.html#sicherung", "offers": {{"@type": "Offer", "price": "0", "priceCurrency": "EUR"}}}}
    ],
    "breadcrumb": {{
      "@type": "BreadcrumbList",
      "itemListElement": [
        {{"@type": "ListItem", "position": 1, "name": "Startseite", "item": "https://voltkompass.com/"}},
        {{"@type": "ListItem", "position": 2, "name": "Rechner", "item": "https://voltkompass.com/rechner.html"}}
      ]
    }}
  }}
  </script>
</head>
<body class="blog-page">
{header}

  <main>
    <section class="rechner-kopf">
      <div class="blog-wrap">
        <nav class="blog-breadcrumb" aria-label="Breadcrumb">
          <a href="index.html#top">Startseite</a>
          <span>/</span>
          <span>Rechner</span>
        </nav>
        <h1>Rechner für deine Wohnmobil-Elektrik</h1>
        <p class="blog-lead">Wähle den Rechner aus, den du gerade brauchst.</p>
        <div class="rechner-tabs" role="tablist" aria-label="Rechner auswählen">
          <button type="button" class="rechner-tab" role="tab" id="tab-kabel" aria-controls="kabel" aria-selected="true"><b>Kabelrechner</b><span>Querschnitt, Länge, Strom, Spannungsabfall</span></button>
          <button type="button" class="rechner-tab" role="tab" id="tab-sicherung" aria-controls="sicherung" aria-selected="false" tabindex="-1"><b>Sicherungsrechner</b><span>Passende Sicherung zu Kabel oder Gerät</span></button>
        </div>
      </div>
    </section>

    <section class="rechner-panel" id="kabel" role="tabpanel" aria-labelledby="tab-kabel">
      <div class="blog-wrap">
        <h2>Kabelrechner</h2>
        <p class="blog-intro">Wähle aus, was du wissen willst, und gib die anderen Werte ein. Der Rechner prüft immer beides: den Spannungsabfall in Plus und Minus und die Wärmegrenze des Kabels.</p>
        {k_html}
      </div>
    </section>

    <section class="rechner-panel" id="sicherung" role="tabpanel" aria-labelledby="tab-sicherung" hidden>
      <div class="blog-wrap">
        <h2>Sicherungsrechner</h2>
        <p class="blog-intro">Wähle aus, wovon du ausgehst: von einem Kabel, das schon liegt, von einem Gerät, für das du Kabel und Sicherung suchst, oder von einer Sicherung, die der Hersteller vorschreibt.</p>
        {s_html}
      </div>
    </section>
  </main>

{footer}

  <script src="cookie-consent.js"></script>
  <script>{k_js}</script>
  <script>{s_js}</script>
  <script>
  /* Umschalter: immer nur ein Rechner sichtbar, Auswahl steht in der Adresse (#kabel / #sicherung) */
  (function () {{
    var tabs = Array.prototype.slice.call(document.querySelectorAll('.rechner-tab'));
    function zeige(name, push) {{
      if (name !== 'kabel' && name !== 'sicherung') name = 'kabel';
      tabs.forEach(function (t) {{
        var an = t.getAttribute('aria-controls') === name;
        t.setAttribute('aria-selected', an ? 'true' : 'false');
        t.tabIndex = an ? 0 : -1;
        document.getElementById(t.getAttribute('aria-controls')).hidden = !an;
      }});
      if (push) history.replaceState(null, '', '#' + name);
    }}
    tabs.forEach(function (t, i) {{
      t.addEventListener('click', function () {{ zeige(t.getAttribute('aria-controls'), true); }});
      t.addEventListener('keydown', function (e) {{
        if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return;
        var n = tabs[(i + 1) % tabs.length]; n.focus(); zeige(n.getAttribute('aria-controls'), true);
      }});
    }});
    document.querySelectorAll('[data-tab-link]').forEach(function (a) {{
      a.addEventListener('click', function (e) {{
        e.preventDefault(); zeige(a.dataset.tabLink, true);
        document.querySelector('.rechner-tabs').scrollIntoView({{ behavior: 'smooth', block: 'start' }});
      }});
    }});
    window.addEventListener('hashchange', function () {{ zeige(location.hash.slice(1), false); }});
    zeige(location.hash.slice(1), false);
  }})();
  </script>
<script src="site.js"></script>
</body>
</html>
'''

if __name__ == '__main__':
    main()
