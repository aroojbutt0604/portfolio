#!/usr/bin/env python3
"""Generates the site's HTML pages so the header, footer and dialogs stay identical.

Run from the repo root after changing the menu, a page's sections or ASSET_VERSION:
    python3 tools/pages.py
Case studies, results, services, experience and images live in assets/js/content.js
and need no rebuild.
"""
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
ASSET_VERSION = "64"
SITE_URL = "https://aroojbutt0604.github.io/portfolio/"  # link previews need full addresses

NAV = [("index.html", "Home"), ("work.html", "Work"), ("index.html#services", "Services"),
       ("about.html", "About"), ("about.html#experience", "Experience")]

CALENDLY = "https://calendly.com/aroojb0604/30min"
WHATSAPP = "https://wa.me/923464035389"
EMAIL = "aroojb0604@gmail.com"

ARROW = '<svg class="i" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14M13 5l7 7-7 7"/></svg>'
OUT = ' target="_blank" rel="noopener"'


def book(where, extra="primary"):
    return f'<a class="btn {extra}" href="{CALENDLY}"{OUT} data-track="{where}_book_audit">Book a free audit {ARROW}</a>'


def actions(where):
    """The three ways to get in touch: audit call first, then WhatsApp and email."""
    return (f'<div class="cta">{book(where)}<a class="btn" href="{WHATSAPP}"{OUT}>WhatsApp</a>'
            f'<a class="btn" href="mailto:{EMAIL}">Email</a></div>')


def img(slug, alt, w, h, cls="", eager=False, size="thumb"):
    load = 'fetchpriority="high"' if eager else 'loading="lazy"'
    c = f' class="{cls}"' if cls else ""
    return f'<img{c} src="assets/img/{size}/{slug}.jpg" alt="{alt}" width="{w}" height="{h}" {load}>'


def head(kicker, title, text="", tag="h2"):
    p = f"<p>{text}</p>" if text else ""
    return f'<div class="head"><span class="kicker">{kicker}</span><{tag}>{title}</{tag}>{p}</div>'


def section(sid, tone, inner, extra=""):
    return f'<section class="s {tone}{extra}" id="{sid}">\n  <div class="wrap">\n{inner}\n  </div>\n</section>'


HERO = f'''<section class="hero ivory" id="top">
  <div class="wrap hero-grid">
    <div class="hero-txt">
      <span class="kicker">Creative Performance Marketer</span>
      <h1>Creative strategy that generates <em>10M in sales</em> in 45 days. <span class="h1-sub">Create a social media that <em>converts.</em></span></h1>
      <p class="lede">Scroll-stopping creatives, social media strategies and performance campaigns that generate sales, enquiries and bookings.</p>
      {actions("hero")}
    </div>
    <div class="stage">
      <span class="chrome" aria-hidden="true"></span>
      <div class="plane mid">{img("portrait", "Arooj Butt checking her phone at a cafe table", 560, 560, eager=True, size="full")}</div>
      <a class="plane left" href="work.html#khussa-sale" aria-label="See the Firuz New Year sale project"><video autoplay muted loop playsinline poster="assets/video/firuz-live-now.jpg" width="480" height="608" aria-label="Firuz New Year sale video: live now, up to 50% off"><source src="assets/video/firuz-live-now.mp4" type="video/mp4"></video></a>
      <a class="plane right" href="work.html#roas-10" aria-label="See store and ad results">{img("store-1046m", "Store dashboard: total sales Rs 10.46M, 5,650 orders, 2.1% conversion rate", 640, 360, eager=True, size="full")}</a>
      <p class="chip c1"><b>Rs 10.46M</b> total sales<small>in 45 days</small></p>
      <p class="chip c2"><b>24.96x</b> ROAS<small>Meta Ads</small></p>
      <p class="chip c3"><b>Rs 6.1M</b> total sales<small>another store</small></p>
    </div>
  </div>
</section>'''

RESULTS = section("results", "burgundy", '''    <span class="kicker">Proof</span>
    <h2 class="giant" id="headline"></h2>
    <dl class="figs" id="figures"></dl>''', " proof") .replace("\n</section>", '''
  <div class="marquee shots" id="proofRow" data-speed="0.03" aria-label="Result screenshots, scrollable"></div>
  <div class="more-wrap"><a class="btn" href="work.html#more">More results on the Work page ''' + ARROW + '''</a></div>
</section>''')

QUOTES = '''<section class="s black quotes-s" id="testimonials">
  <div class="wrap">''' + head("Testimonials", "Said by people who <em>worked with me</em>") + '''</div>
  <div class="marquee quotes" id="quotes" data-speed="0.025" aria-label="Testimonials, scrollable" tabindex="0"></div>
  <div class="more-wrap">''' + book("testimonials") + '''</div>
</section>'''

SELECTED = section("work", "ivory", head("Work", "The work that <em>did the selling</em>") + '''
    <div class="grid cases" id="cases"></div>
    <div class="more-wrap"><a class="btn primary" href="work.html">See all work ''' + ARROW + '''</a></div>''').replace("\n</section>", '''
  <div class="marquee creatives" id="creativeReel" aria-label="Creative work, scrollable"></div>
</section>''')

SERVICES = section("services", "blush", head("The offer", "Want more buyers? <em>Start here.</em>", "Three services. Take one, or run all three as one system: creative brings attention, social builds trust, paid brings volume.") + f'''
    <div class="services" id="svcList"></div>
    <p class="svc-note" id="svcNote"></p>
    <div class="more-wrap">{book("services")}</div>''')

ABOUT = section("story", "ivory", '''    <div class="about">
      <div>
        <span class="kicker">About</span>
        <h1>A creative mind with a <em>performance</em> habit</h1>
        <div id="aboutText"></div>
        <blockquote id="philosophy"></blockquote>
        <div class="socials" id="socials"></div>
      </div>
      <div class="scene" data-tilt>
        <figure class="slab"><img src="assets/img/full/about-canva.jpg" alt="Arooj Butt at the Canva World Tour in Lahore, with three inset photos of the venue, its colourful drapes and Canva sticker sheets" width="1080" height="1350" fetchpriority="high"></figure>
      </div>
    </div>''')

APPROACH = section("approach", "black", head("Approach", "No guessing. <em>Five steps.</em>") + '''
    <ol class="approach" id="process"></ol>''')

EXPERIENCE = section("experience", "beige", head("Experience", "Where the ideas have <em>worked</em>") + '''
    <ol class="jobs" id="timeline"></ol>
    <div class="extra" id="extra"></div>''')

CONTACT = section("contact", "burgundy", f'''    <span class="kicker">Let's Talk</span>
    <h2>Let's build something that <em>sells</em></h2>
    <p>Tell me what you sell, what is stuck and what you want more of: sales, enquiries or bookings.</p>
    {actions("contact")}
    <p class="mail"><a href="mailto:{EMAIL}">{EMAIL}</a></p>''', " contact")

CHIPS = [("all", "All"), ("ads", "Ads"), ("social", "Social"), ("branding", "Branding"), ("web", "Websites")]

WORK_INTRO = '''<section class="s ivory work-intro" id="top">
  <div class="wrap work-hero">
    <div>
      <span class="kicker">Work</span>
      <h1>Every result here started with a <em>creative strategy.</em></h1>
    </div>
    <div class="orb-scene" data-tilt aria-hidden="true"><span class="orb"></span></div>
  </div>
</section>'''

FILTERBAR = '<div class="filterbar ivory"><div class="wrap filters" id="moreFilters" role="group" aria-label="Show one type of work">' + "".join(
    f'<button type="button" data-f="{k}" aria-pressed="{"true" if k == "all" else "false"}">{v}</button>' for k, v in CHIPS) + '</div></div>'

BIG = '<div id="big"></div>'

MORE = section("more", "ivory", head("Everything else", "More work, <em>one place</em>") + '''
    <div class="gallery" id="moreGrid"></div>
    <div class="more-wrap"><button class="btn" id="moreBtn" type="button">Show more</button></div>''')


PAGES = {
    "index.html": {
        "title": "Arooj Butt | Creative Performance Marketer for Social Media and Ads",
        "desc": "Arooj Butt creates scroll-stopping creatives, social media strategies and Meta and Google Ads campaigns that generate sales, enquiries and bookings for e-commerce and service businesses.",
        "body": [HERO, RESULTS, QUOTES, SELECTED, SERVICES, CONTACT],
    },
    "about.html": {
        "title": "About Arooj Butt | Creative Performance Marketer",
        "desc": "Arooj Butt's story, five-step way of working and experience in performance marketing, social media and creative strategy.",
        "body": [ABOUT, APPROACH, EXPERIENCE, CONTACT],
    },
    "work.html": {
        "title": "Work and Case Studies | Arooj Butt, Creative Performance Marketer",
        "desc": "Case studies, performance creatives, branding and social media work, Meta and Google Ads results, and Shopify stores and websites by Arooj Butt.",
        "body": [WORK_INTRO, FILTERBAR, BIG, MORE, CONTACT],
    },
}


def page(name, cfg):
    body = "\n\n".join(cfg["body"])

    def link(href, label):
        cur = ' aria-current="page"' if href == name else ""
        return f'<a href="{href}"{cur}>{label}</a>'

    links = "".join(link(h, l) for h, l in NAV)
    talk = '<a class="btn primary sm talk" href="#contact" data-track="nav_lets_talk">Let\'s Talk</a>'
    og = SITE_URL + "assets/img/og-image.jpg"
    v = ASSET_VERSION
    url = SITE_URL + ("" if name == "index.html" else name)
    return f'''<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>{cfg["title"]}</title>
<meta name="description" content="{cfg["desc"]}">
<meta name="author" content="Arooj Butt">
<meta property="og:type" content="website">
<meta property="og:title" content="{cfg["title"]}">
<meta property="og:description" content="{cfg["desc"]}">
<meta property="og:url" content="{url}">
<meta property="og:image" content="{og}?v={v}">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta name="twitter:card" content="summary_large_image">
<meta name="theme-color" content="#F7F1E8">
<meta name="color-scheme" content="light">
<link rel="icon" href="favicon.svg?v={v}" type="image/svg+xml">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=DM+Sans:ital,opsz,wght@0,9..40,400;0,9..40,500;0,9..40,700&family=Fraunces:ital,opsz,wght@0,9..144,400;0,9..144,600;1,9..144,400&display=swap" rel="stylesheet">
<link rel="stylesheet" href="assets/css/style.css?v={v}">
</head>
<body data-page="{name.removesuffix(".html")}">
<a class="skip" href="#main">Skip to content</a>
<header class="top">
  <div class="wrap nav">
    <a class="logo" href="index.html">Arooj <em>Butt</em></a>
    <nav class="menu" id="menu" aria-label="Main">{links}</nav>
    {talk}
    <button class="burger" id="burger" type="button" aria-controls="menu" aria-expanded="false" aria-label="Menu"><span></span><span></span></button>
  </div>
</header>

<main id="main">
{body}
</main>
<footer class="f black"><div class="wrap"><a class="logo" href="index.html">Arooj <em>Butt</em></a><nav aria-label="Footer">{links}<a href="#contact">Let's Talk</a></nav><p>© <span id="year"></span> Arooj Butt · Creative Performance Marketer</p></div></footer>

<dialog id="caseModal" aria-labelledby="mTitle"><div id="caseBody"></div></dialog>

<dialog class="lb" id="lightbox" aria-label="Image viewer">
  <span class="count" id="lbCount"></span>
  <button class="x" type="button" aria-label="Close viewer" data-lb="close"><svg class="i" viewBox="0 0 24 24"><path d="M18 6 6 18M6 6l12 12"/></svg></button>
  <button class="prev" type="button" aria-label="Previous image" data-lb="prev"><svg class="i" viewBox="0 0 24 24"><path d="m15 18-6-6 6-6"/></svg></button>
  <figure><img id="lbImg" alt=""><figcaption id="lbCap"></figcaption><div class="dots" id="lbDots"></div></figure>
  <button class="next" type="button" aria-label="Next image" data-lb="next"><svg class="i" viewBox="0 0 24 24"><path d="m9 18 6-6-6-6"/></svg></button>
</dialog>

<noscript><p style="text-align:center;padding:2rem">This portfolio needs JavaScript to show its work. Email <a href="mailto:aroojb0604@gmail.com">aroojb0604@gmail.com</a>.</p></noscript>
<script src="assets/js/content.js?v={v}"></script>
<script src="assets/js/main.js?v={v}"></script>
</body>
</html>
'''


if __name__ == "__main__":
    for name, cfg in PAGES.items():
        (ROOT / name).write_text(page(name, cfg), encoding="utf-8")
        print("wrote", name)
