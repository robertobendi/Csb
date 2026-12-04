// Generatore statico del sito Chirurgia Senza Barriere APS.
// Nessuna dipendenza: eseguire `node build.mjs` per rigenerare le pagine HTML.

import { createHash } from "node:crypto";
import { readFileSync, writeFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";

const root = dirname(fileURLToPath(import.meta.url));
const versionedAsset = (path) => {
  const version = createHash("sha256").update(readFileSync(join(root, path))).digest("hex").slice(0, 12);
  return `${path}?v=${version}`;
};

const SITE = {
  name: "Chirurgia Senza Barriere APS",
  email: "info@chirurgiasenzabarriere.it",
  address: "Via Sofia 34, 00144 Roma (RM)",
  cf: "C.F. 96647730587",
  runts: "RUNTS n. 169960",
  site: "www.chirurgiasenzabarriere.it",
  url: "https://www.chirurgiasenzabarriere.it",
  phone: "+39 393 119 4453",
  phoneHref: "+393931194453",
  iban: "IT45Z0303203203010001207192",
  donationUrl: "https://xpay.nexigroup.com/hpp/donaitalia/pbl/fbf58215-796e-4d02-bb6e-f87f455bbc30_bf0f11e8",
};

// Per aggiungere un video basta aggiungere una voce: compare in "News e video"
// (il più recente per primo). `drive` è l'ID del file Google Drive, condiviso
// come "chiunque abbia il link".
const VIDEOS = [
  {
    drive: "1hBoPoiLA3XQgWQeUwIWdX8RKVUqg85rc",
    date: "9 giugno 2026",
    tag: "Evento",
    title: "Presentata a Roma Chirurgia Senza Barriere APS",
    text: "Il servizio sulla conferenza di lancio dell’associazione, a La Vaccheria di Roma.",
  },
  {
    drive: "1Aa1T32wvO0c9OY81XqZ3pFoUBsgUMkbm",
    date: "Giugno 2026",
    tag: "Video istituzionale",
    title: "Invisibili",
    text: "Il video istituzionale dell’associazione: le persone che il sistema sanitario non riesce ancora a vedere.",
  },
];

const INSTITUTIONAL_VIDEO = VIDEOS.find((v) => v.title === "Invisibili");

const CHAPTERS = [
  {
    slug: "chi-siamo",
    num: "01",
    image: "foto-care.jpg",
    title: "Chi siamo",
    short: "L’associazione, il Consiglio Direttivo, il Comitato scientifico e le strutture partner che rendono possibile il progetto.",
    accent: "var(--teal)",
  },
  {
    slug: "il-bisogno",
    num: "02",
    image: "foto-caregiver.jpg",
    title: "Il bisogno",
    short: "Per una parte dei pazienti una cura ordinaria resta inaccessibile: non entrano nella prevenzione, entrano nell’urgenza.",
    accent: "var(--burgundy)",
  },
  {
    slug: "il-modello",
    num: "03",
    image: "foto-team.jpg",
    title: "Il modello",
    short: "Triage sensoriale, Camera Snoezelen, sedazione endovenosa profonda e monitoraggio: un protocollo in quattro passaggi.",
    accent: "var(--burgundy)",
  },
  {
    slug: "il-percorso",
    num: "04",
    image: "foto-mani.jpg",
    title: "Il percorso del paziente",
    short: "Otto passaggi documentati, dalla segnalazione al follow-up, senza alcun costo per il paziente.",
    accent: "var(--teal)",
  },
  {
    slug: "lo-studio",
    num: "05",
    image: "foto-team.jpg",
    title: "Lo studio scientifico",
    short: "Ogni percorso alimenta uno studio osservazionale: ciò che misuriamo, con quale metodo e con quali garanzie.",
    accent: "var(--teal-dark)",
  },
  {
    slug: "il-piano",
    num: "06",
    image: "foto-gioco.jpg",
    title: "Il piano 2026–2028",
    short: "Costruire, validare, dimostrare: tre esercizi in cui ogni anno rende possibile il successivo.",
    accent: "var(--burgundy)",
  },
  {
    slug: "sostenici",
    num: "07",
    image: "foto-sorriso.jpg",
    title: "Sostienici",
    short: "5×1000, bonifico, quota associativa e la proposta per imprese e fondazioni: tutti i modi per esserci.",
    accent: "var(--gold)",
  },
  {
    slug: "contatti",
    num: "08",
    image: "foto-care.jpg",
    title: "Contatti",
    short: "Il Consiglio Direttivo è a disposizione per approfondire la proposta o fissare un incontro.",
    accent: "var(--teal)",
  },
];

const NAV = [
  { label: "Chi siamo", href: "chi-siamo.html", key: "chi-siamo" },
  { label: "Il progetto", href: "index.html#capitoli", key: "progetto" },
  { label: "News e video", href: "news.html", key: "news" },
  { label: "Diventa socio", href: "diventa-socio.html", key: "diventa-socio" },
  { label: "Sostienici", href: "sostenici.html", key: "sostenici" },
  { label: "Contatti", href: "contatti.html", key: "contatti" },
];

const videoEmbed = (v, { lazy = true } = {}) => `<div class="video-wrap">
              <iframe
                src="https://drive.google.com/file/d/${v.drive}/preview"
                title="${v.title} — Chirurgia Senza Barriere APS"
                allow="autoplay; fullscreen"
                allowfullscreen${lazy ? '\n                loading="lazy"' : ""}></iframe>
            </div>`;

const chapterBySlug = Object.fromEntries(CHAPTERS.map((c) => [c.slug, c]));

const dotBand = (file, pos = "center") =>
  `<div class="dot-band" aria-hidden="true"><img src="assets/img/${file}" alt="" style="object-position:center ${pos}"></div>`;

function head({ title, description, hero = false, path = "", jsonLd = "" }) {
  const stylesheet = versionedAsset("assets/css/styles.css");
  return `<!DOCTYPE html>
<html lang="it">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>${title}</title>
  <meta name="description" content="${description}">
  <meta name="theme-color" content="#77143d">
  <meta property="og:type" content="website">
  <meta property="og:site_name" content="${SITE.name}">
  <meta property="og:title" content="${title}">
  <meta property="og:description" content="${description}">
  <meta property="og:locale" content="it_IT">
  <meta property="og:image" content="${SITE.url}/assets/img/snoezelen.jpg">
  <meta property="og:url" content="${SITE.url}/${path}">
  <link rel="canonical" href="${SITE.url}/${path}">${jsonLd ? `\n  <script type="application/ld+json">${jsonLd}</script>` : ""}
  <link rel="icon" href="assets/img/icon-192.png">
  <link rel="apple-touch-icon" href="assets/img/icon-192.png">
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,300..600&amp;family=Hanken+Grotesk:wght@300..700&amp;display=swap" rel="stylesheet">
  <link rel="stylesheet" href="${stylesheet}">
  <script>try{if(localStorage.getItem("csb-calm")==="1")document.documentElement.classList.add("calm")}catch(e){}</script>
  <noscript><style>.reveal{opacity:1;transform:none}</style></noscript>
</head>
<body${hero ? ' class="is-home"' : ""}>
  <div class="ambient" aria-hidden="true"><span></span><span></span><span></span><span></span></div>
  <a class="skip-link" href="#main">Vai al contenuto</a>`;
}

function header(active, home = false) {
  const links = NAV.map((item) => {
    const current = item.key === active ? ' aria-current="page"' : "";
    return `          <a href="${item.href}"${current}>${item.label}</a>`;
  }).join("\n");

  const brand = home
    ? `<img class="brand__light" src="assets/img/logo-white.png" alt="${SITE.name}">
          <img class="brand__dark" src="assets/img/logo.png" alt="${SITE.name}">`
    : `<img src="assets/img/logo.png" alt="${SITE.name}">`;

  return `
  <header class="site-header">
    <div class="container">
      <nav class="nav" aria-label="Navigazione principale">
        <a class="brand${home ? " brand--home" : ""}" href="index.html" aria-label="${SITE.name} — home">
          ${brand}
        </a>
        <div class="nav__links" id="nav-links">
${links}
        </div>
        <button class="sensory-toggle" type="button" data-sensory-toggle aria-pressed="false" aria-label="Attenua gli stimoli visivi e il movimento" title="Attenua gli stimoli visivi e il movimento">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
            <path d="M20 4C11 4 5 9 5 17c0 1.5.3 2.6.7 3.4C13 20 20 14 20 4z"/>
            <path d="M5 20c3-4 6-6.5 10-8"/>
          </svg>
          <span class="sensory-toggle__label">Attenua gli stimoli</span>
        </button>
        <a class="btn btn--solid nav__cta" href="sostenici.html">Dona ora</a>
        <button class="nav__toggle" type="button" aria-expanded="false" aria-controls="nav-links" aria-label="Apri il menu">
          <svg width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true">
            <path d="M3 6h14M3 10h14M3 14h14" stroke-linecap="round"/>
          </svg>
        </button>
      </nav>
    </div>
  </header>`;
}

function footer() {
  const chapterLinks = CHAPTERS.map(
    (c) => `            <li><a href="${c.slug}.html">${c.title}</a></li>`
  ).join("\n");

  return `
  <footer class="site-footer">
    <div class="container">
      <div class="footer-grid">
        <div class="footer-brand">
          <img src="assets/img/logo-white.png" alt="${SITE.name}">
          <p class="footer-motto">Oltre ogni barriera.</p>
          <p>Associazione di Promozione Sociale iscritta al Registro Unico Nazionale del Terzo Settore al n. 169960. Non eroga direttamente prestazioni sanitarie: seleziona i pazienti secondo criteri scritti, finanzia i percorsi e rendiconta ogni percorso ai sostenitori.</p>
        </div>
        <div>
          <h3>Il progetto</h3>
          <ul>
${chapterLinks}
          </ul>
        </div>
        <div>
          <h3>Associazione</h3>
          <ul>
            <li><a href="chi-siamo.html">Chi siamo</a></li>
            <li><a href="diventa-socio.html">Diventa socio</a></li>
            <li><a href="sostenici.html">Dona · 5×1000</a></li>
            <li><a href="news.html">News e video</a></li>
            <li><a href="il-bisogno.html#voci">Le voci delle famiglie</a></li>
          </ul>
        </div>
        <div>
          <h3>Contatti</h3>
          <ul>
            <li>${SITE.address}</li>
            <li><a href="mailto:${SITE.email}">${SITE.email}</a></li>
            <li><a href="tel:${SITE.phoneHref}">${SITE.phone}</a></li>
            <li>${SITE.cf}</li>
            <li>${SITE.runts}</li>
          </ul>
        </div>
      </div>
      <div class="footer-bottom">
        <span>© <span id="year">2026</span> ${SITE.name} · Tutti i diritti riservati</span>
        <span>Il diritto alla cura, per tutti.</span>
      </div>
    </div>
  </footer>

  <script src="assets/js/main.js"></script>
</body>
</html>`;
}

function chapterNav(slug) {
  const i = CHAPTERS.findIndex((c) => c.slug === slug);
  if (i === -1) return "";
  const prev = CHAPTERS[i - 1];
  const next = CHAPTERS[i + 1];
  const left = prev
    ? `<a href="${prev.slug}.html"><small>← Capitolo precedente</small><strong>${prev.title}</strong></a>`
    : `<a href="index.html"><small>← Torna all’indice</small><strong>Il progetto</strong></a>`;
  const right = next
    ? `<a class="next" href="${next.slug}.html"><small>Capitolo successivo →</small><strong>${next.title}</strong></a>`
    : `<a class="next" href="sostenici.html"><small>Sostieni il progetto →</small><strong>Fai la differenza</strong></a>`;

  return `
    <section class="section section--tight">
      <div class="container">
        <nav class="chapter-nav reveal" aria-label="Capitoli">
          ${left}
          ${right}
        </nav>
      </div>
    </section>`;
}

function chapterPage(slug, { title, description, active, num, heading, lede, body }) {
  const bandImage = chapterBySlug[slug] ? chapterBySlug[slug].image : "";
  const bodyHtml = body.replace(
    '<section class="section section--tight">',
    '<section class="section section--tight section--texture">'
  );
  return {
    slug,
    title,
    description,
    active,
    html: `${head({ title, description, path: `${slug}.html` })}
${header(active)}
  <main id="main">
    <section class="page-hero">
      <div class="container">
        <p class="page-hero__num reveal">${num} — ${chapterBySlug[slug].title}</p>
        <h1 class="reveal" style="--delay:60ms">${heading}</h1>
        <p class="page-hero__lede reveal" style="--delay:120ms">${lede}</p>
        <div class="page-hero__rule reveal" style="--delay:180ms"></div>
      </div>
    </section>
${bandImage ? dotBand(bandImage) : ""}
${bodyHtml}
${chapterNav(slug)}
  </main>
${footer()}`,
  };
}

function standalonePage(slug, { title, description, eyebrow, heading, lede, image, body }) {
  return {
    html: `${head({ title, description, path: `${slug}.html` })}
${header(slug)}
  <main id="main">
    <section class="page-hero">
      <div class="container">
        <p class="page-hero__num reveal">${eyebrow}</p>
        <h1 class="reveal" style="--delay:60ms">${heading}</h1>
        <p class="page-hero__lede reveal" style="--delay:120ms">${lede}</p>
        <div class="page-hero__rule reveal" style="--delay:180ms"></div>
      </div>
    </section>
${image ? dotBand(image) : ""}
${body}
  </main>
${footer()}`,
  };
}

/* ======================== CONTENUTI ======================== */

// Testimonianze composite dal documento "Le voci inascoltate": i nomi sono di
// fantasia. Va mantenuta la nota VOICES_NOTE ovunque vengano mostrate.
const VOICES = [
  {
    who: "Marta, mamma di Edoardo",
    detail: "14 anni, autismo severo · Roma",
    quote: "Edoardo aveva un ascesso da tre settimane. Tre settimane di dolore, di urla, di notti senza dormire. Ogni dentista che chiamavo mi diceva la stessa cosa: non siamo attrezzati per trattare pazienti come suo figlio. Mio figlio non sa dire dove fa male. Io lo so dai suoi occhi. Ma per il sistema sanitario, questo non basta.",
    note: "Il pronto soccorso diventa l’unico accesso alle cure odontoiatriche urgenti per i pazienti non collaboranti, con tempi impropri per una situazione di dolore attivo.",
  },
  {
    who: "Giuseppe, papà di Anna",
    detail: "9 anni, sindrome di Down · Napoli",
    quote: "Abbiamo aspettato undici mesi per un’otturazione. Undici mesi. Quando finalmente è arrivato il turno, Anna aveva già due nuovi denti con la carie. Il centro più vicino attrezzato era a Milano. Alla fine abbiamo pagato un privato. Non possiamo più. Ma non c’era altra scelta.",
    note: "Il 54% dei centri specializzati per i disturbi del neurosviluppo è concentrato al Nord, con appena 2 centri in Basilicata e 8 in Calabria (OssNA-ISS, marzo 2024).",
  },
  {
    who: "Luisa, figlia e caregiver di Renato",
    detail: "72 anni, Alzheimer moderato-grave · Milano",
    quote: "Mio padre è terrorizzato dal dentista. Prima della malattia ci andava regolarmente. Adesso urla, morde, non capisce cosa sta succedendo. Ho cambiato tre studi in un anno. Ho smesso di portarlo. So che non va bene. Ma non ce la faccio più.",
    note: "Tra il 40 e il 70% dei caregiver familiari sviluppa sintomi clinici di esaurimento. Per le demenze la quota maggiore dei costi ricade sulle famiglie (ISS, Osservatorio Demenze 2024).",
  },
  {
    who: "Elena, mamma di Filippo",
    detail: "22 anni, disabilità intellettiva grave · Palermo",
    quote: "Filippo è grande, è forte, e ha paura. Ogni dentista mi ha detto che non può trattarlo senza anestesia. All’ospedale mi dicono che non è urgente. Nel frattempo mio figlio ha un dente rotto che gli fa male ogni volta che mangia. Non posso permettermi il privato. Mi sento abbandonata.",
    note: "Il 32,1% delle persone con disabilità è a rischio povertà; solo l’11,9% è occupato (ISTAT).",
  },
  {
    who: "Valentina, sorella di Giacomo",
    detail: "31 anni, autismo con disabilità intellettiva · Firenze",
    quote: "Abbiamo firmato una petizione con altre duecento famiglie toscane. Qualcuno ha risposto. Poi non abbiamo saputo più niente. Giacomo ha ancora lo stesso problema. Non tutti hanno il tempo e la forza di cercare una soluzione da soli. E non è giusto che tocchi a noi.",
    note: "Nel giugno 2025 centinaia di famiglie toscane hanno inviato un appello formale alla Regione per la mancanza di sale operatorie dedicate all’odontoiatria in sedazione (Il Telegrafo Livorno, 29 giugno 2025).",
  },
  {
    who: "Marco, papà di Lorenzo",
    detail: "7 anni, autismo, prima visita dal dentista · Bologna",
    quote: "Le luci, il rumore del trapano, l’odore: mio figlio si è bloccato. Ha iniziato a urlare. Il dentista ci ha detto che non se la sentiva di continuare. Siamo usciti con il dente non curato e Lorenzo in crisi per due giorni. Adesso ho paura di portarlo di nuovo.",
    note: "La mancanza di una preparazione sensoriale prima della visita è alla base di gran parte degli insuccessi con i pazienti autistici. Il Triage Sensoriale nasce esattamente per questo: conoscere il paziente prima che entri in sala.",
  },
  {
    who: "Silvia, mamma di Chiara",
    detail: "16 anni, sindrome di Down con ADHD · Torino",
    quote: "La prima volta che qualcuno si è seduto con me prima dell’intervento per capire come reagisce ai rumori, alle luci, al contatto fisico, ho pianto. Era la prima volta in sedici anni che qualcuno mi chiedeva come si sentiva lei, non solo come si curava.",
    note: "È il cuore del progetto: la personalizzazione sensoriale del percorso non è un lusso, ma la precondizione di qualsiasi cura efficace.",
  },
];

const VOICES_NOTE =
  "Testimonianze composite e anonimizzate, costruite a partire da situazioni documentate da associazioni di famiglie, letteratura clinica e cronache giornalistiche verificate. I nomi sono di fantasia.";

const voiceCard = (v, i, withNote = true) => `          <figure class="voice reveal" style="--delay:${(i % 3) * 60}ms">
            <blockquote>“${v.quote}”</blockquote>
            <figcaption><strong>${v.who}</strong><span>${v.detail}</span></figcaption>${
              withNote ? `\n            <p class="voice__note">${v.note}</p>` : ""
            }
          </figure>`;

const HOME_LD = JSON.stringify({
  "@context": "https://schema.org",
  "@type": "NGO",
  name: SITE.name,
  url: SITE.url,
  logo: `${SITE.url}/assets/img/logo.png`,
  email: SITE.email,
  telephone: SITE.phone,
  taxID: "96647730587",
  slogan: "Oltre ogni barriera",
  address: {
    "@type": "PostalAddress",
    streetAddress: "Via Sofia 34",
    postalCode: "00144",
    addressLocality: "Roma",
    addressCountry: "IT",
  },
});

const HOME = {
  html: `${head({
    title: "Chirurgia Senza Barriere APS — Oltre ogni barriera",
    description:
      "Cure odontoiatriche e chirurgiche per le persone con disabilità grave e non collaboranti: triage sensoriale, Camera Snoezelen, sedazione endovenosa profonda, nessun ricovero. 150 percorsi gratuiti entro il 2028.",
    hero: true,
    jsonLd: HOME_LD,
  })}
${header("", true)}
  <main id="main">
    <section class="hero">
      <div class="hero__bg" aria-hidden="true">
        <img src="assets/img/foto-gioco.jpg" alt="" fetchpriority="high">
      </div>
      <div class="container">
        <div class="hero__grid">
          <div class="hero__inner">
            <p class="eyebrow reveal">Associazione di Promozione Sociale · RUNTS n. 169960</p>
            <h1 class="reveal" style="--delay:60ms">Oltre ogni <em>barriera</em>.</h1>
            <p class="hero__sub reveal" style="--delay:120ms">Perché nessuna disabilità sia una barriera alla cura. Rendiamo possibili le cure odontoiatriche e chirurgiche per chi non può comunicare o collaborare con il medico: in un ambiente sensoriale su misura, in sedazione endovenosa profonda, senza ricovero.</p>
            <div class="hero__actions reveal" style="--delay:180ms">
              <a class="btn btn--solid" href="sostenici.html#dona-con-carta">Dona ora <span class="btn__arrow" aria-hidden="true">→</span></a>
              <a class="btn btn--ghost" href="diventa-socio.html">Diventa socio</a>
            </div>
            <div class="hero__meta reveal" style="--delay:240ms">
              <span>Dall’urgenza alla prevenzione</span>
              <span>Una cura su misura della persona</span>
              <span>Il diritto alla cura per tutti</span>
            </div>
          </div>
        </div>

        <div class="stats stats--three reveal">
          <div class="stat">
            <div class="stat__value"><span data-counter data-value="150">150</span></div>
            <div class="stat__label">percorsi di cura gratuiti entro il 2028</div>
          </div>
          <div class="stat">
            <div class="stat__value"><span data-counter data-value="0">0</span>&nbsp;€</div>
            <div class="stat__label">a carico del paziente e della famiglia, in ogni fase</div>
          </div>
          <div class="stat">
            <div class="stat__value"><span data-counter data-value="1">1</span>&nbsp;giorno</div>
            <div class="stat__label">nessun ricovero: si torna a casa lo stesso giorno</div>
          </div>
        </div>
      </div>
    </section>

${dotBand("foto-sorriso.jpg", "45%")}

    <section class="section" id="voci">
      <div class="container">
        <div class="section-head section-head--split reveal">
          <div>
            <span class="eyebrow">Le voci inascoltate</span>
            <h2>Quando anche una carie diventa un problema insormontabile.</h2>
          </div>
          <p>Per quasi tre milioni di persone con disabilità e limitazioni gravi, una cura dentale ordinaria è quasi impossibile. Dietro ogni paziente c’è una famiglia che ha già chiamato studi non attrezzati, pronto soccorso e liste d’attesa.</p>
        </div>
        <div class="voices voices--home">
${[VOICES[0], VOICES[1], VOICES[6]].map((v, i) => voiceCard(v, i, false)).join("\n")}
        </div>
        <p class="voices-note reveal">${VOICES_NOTE} <a href="il-bisogno.html#voci">Leggi tutte le testimonianze →</a></p>
      </div>
    </section>

    <section class="section section--alt" id="video">
      <div class="container">
        <div class="split split--aside">
          <div class="section-head reveal" style="margin-bottom:0">
            <span class="eyebrow eyebrow--teal">Il video istituzionale</span>
            <h2>Invisibili.</h2>
            <p>Sono pazienti che non compaiono nelle statistiche sanitarie perché non riescono a entrare nei percorsi di cura. Il video racconta chi sono e perché la loro cura non può più aspettare.</p>
            <p><a class="text-link" href="news.html">Tutti i video e gli eventi →</a></p>
          </div>
          <div class="reveal" style="--delay:80ms">
            ${videoEmbed(INSTITUTIONAL_VIDEO)}
            <div class="video-caption">
              <span>“Invisibili” — Chirurgia Senza Barriere APS</span>
              <a href="https://drive.google.com/file/d/${INSTITUTIONAL_VIDEO.drive}/view" target="_blank" rel="noopener">Apri in una nuova scheda</a>
            </div>
          </div>
        </div>
      </div>
    </section>

    <section class="section">
      <div class="container">
        <div class="feature">
          <figure class="feature__media reveal">
            <img src="assets/img/snoezelen.jpg" alt="L’équipe in sala con un paziente, tra luci colorate, fibre ottiche e una colonna d’acqua luminosa" loading="lazy" decoding="async" width="900" height="900">
            <figcaption>La Camera Snoezelen integrata nell’ambiente operatorio.</figcaption>
          </figure>
          <div class="feature__body reveal" style="--delay:80ms">
            <span class="eyebrow eyebrow--teal">La risposta</span>
            <h2>Serve rendere l’empatia uno strumento codificato.</h2>
            <p>Non basta la buona volontà: servono percorsi validati per ridurre lo stress prima, durante e dopo l’intervento. Per questo abbiamo costruito un protocollo in quattro passaggi.</p>
            <ol class="feature__list">
              <li><strong>Triage sensoriale.</strong> Con il caregiver conosciamo paure, preferenze e reazioni della persona prima che entri in sala.</li>
              <li><strong>Camera Snoezelen.</strong> Luci, suoni e stimoli tattili calibrati sulla persona: il primo ambiente di questo tipo integrato in una sala operatoria in Italia.</li>
              <li><strong>Sedazione endovenosa profonda.</strong> Il paziente non è cosciente ma respira da solo, senza intubazione, e torna a casa in giornata.</li>
              <li><strong>Monitoraggio dello stress.</strong> Dispositivi indossabili misurano in modo oggettivo come la persona vive il percorso.</li>
            </ol>
            <a class="btn btn--ghost" href="il-modello.html">Scopri il modello <span class="btn__arrow" aria-hidden="true">→</span></a>
          </div>
        </div>
      </div>
    </section>

    <section class="section section--texture divider-top" id="progetto">
      <div class="container">
        <div class="section-head reveal">
          <span class="eyebrow">Il progetto</span>
          <h2>Il progetto, capitolo per capitolo.</h2>
          <p>Il bisogno, il modello clinico, il percorso del paziente, lo studio scientifico che deve validarlo e il piano per renderlo permanente.</p>
        </div>
        <div class="chapters" id="capitoli">
${CHAPTERS.slice(0, 6).map(
  (c, i) => `          <a class="chapter-card reveal" style="--accent: ${c.accent}; --delay: ${i * 40}ms" href="${c.slug}.html">
            <span class="chapter-card__num">${c.num}</span>
            <h3>${c.title}</h3>
            <p>${c.short}</p>
            <span class="chapter-card__more">Leggi il capitolo <span aria-hidden="true">→</span></span>
          </a>`
).join("\n")}
        </div>
      </div>
    </section>

    <section class="section divider-top" id="aiuta">
      <div class="container">
        <div class="section-head reveal">
          <span class="eyebrow eyebrow--gold">Ogni gesto conta</span>
          <h2>Tre modi per esserci.</h2>
          <p>Ogni contributo sostiene cure gratuite per chi vive una condizione di maggiore fragilità e aiuta a trasformare un progetto scientifico in un modello di cura adottabile anche altrove.</p>
        </div>
        <div class="ways">
          <a class="way reveal" href="sostenici.html#cinque-per-mille">
            <span class="way__tag">Non costa nulla</span>
            <h3>Firma il 5×1000</h3>
            <p>Nella dichiarazione dei redditi, nel riquadro “Sostegno degli enti del Terzo Settore”, con il codice fiscale <strong>96647730587</strong>.</p>
            <span class="way__more">Come fare <span aria-hidden="true">→</span></span>
          </a>
          <a class="way way--feature reveal" style="--delay:60ms" href="diventa-socio.html">
            <span class="way__tag">Un impegno condiviso</span>
            <h3>Diventa socio</h3>
            <p>Entra nell’associazione e condividi il progetto di una cura senza barriere. La quota associativa è di 100 € per anno solare.</p>
            <span class="way__more">Fai domanda <span aria-hidden="true">→</span></span>
          </a>
          <a class="way reveal" style="--delay:120ms" href="sostenici.html#dona-con-carta">
            <span class="way__tag">Detraibile al 30%</span>
            <h3>Fai una donazione</h3>
            <p>Con carta o bonifico. Ogni contributo aiuta a garantire un percorso di cura senza alcun costo per il paziente.</p>
            <span class="way__more">Come donare <span aria-hidden="true">→</span></span>
          </a>
        </div>
      </div>
    </section>

    <section class="section divider-top">
      <div class="container">
        <div class="news-teaser reveal">
          <div>
            <span class="eyebrow">News ed eventi · ${VIDEOS[0].date}</span>
            <h2>${VIDEOS[0].title}.</h2>
            <p>Il 9 giugno 2026, a La Vaccheria di Roma, l’associazione si è presentata insieme ai fondatori, al Comitato scientifico e al Dott. Filippo Ghelma, direttore del DAMA dell’ASST Santi Paolo e Carlo di Milano.</p>
            <a class="text-link" href="news.html">Leggi il comunicato e guarda il video →</a>
          </div>
          <blockquote class="news-teaser__quote">“Garantire l’accesso alle cure alle persone più fragili significa rafforzare il principio stesso di equità del sistema sanitario.”<cite>Prof. Pietro Grasso, Presidente</cite></blockquote>
        </div>
      </div>
    </section>

    <section class="section">
      <div class="container">
        <div class="cta-band reveal">
          <div>
            <h2>Aiuta una persona ad accedere alle cure.</h2>
            <p>La tua donazione sostiene percorsi gratuiti per le persone con disabilità, dalla prima valutazione ai controlli dopo l’intervento.</p>
          </div>
          <div class="actions">
            <a class="btn btn--light" href="sostenici.html#dona-con-carta">Dona ora <span class="btn__arrow" aria-hidden="true">→</span></a>
          </div>
        </div>
      </div>
    </section>
  </main>
${footer()}`,
};

const PAGES = {};

PAGES["chi-siamo"] = chapterPage("chi-siamo", {
  title: "Chi siamo — Chirurgia Senza Barriere APS",
  description:
    "Chirurgia Senza Barriere è un’associazione di promozione sociale con sede a Roma, iscritta al RUNTS al n. 169960. Consiglio Direttivo, Comitato scientifico, soci fondatori e strutture partner.",
  active: "chi-siamo",
  num: "01",
  heading: "Un’associazione di medici, non solo di volontari.",
  lede: "Chirurgia Senza Barriere nasce dall’esperienza concreta di medici e famiglie che ogni giorno si confrontano con percorsi sanitari spesso inaccessibili. Ha sede a Roma ed è iscritta al Registro Unico Nazionale del Terzo Settore al n. 169960.",
  body: `    <section class="section section--tight">
      <div class="container">
        <div class="split">
          <div class="prose reveal">
            <p>Per le persone nello spettro autistico, con deficit cognitivi, sindrome di Down, patologie neurologiche complesse, disturbi psichiatrici gravi — per tutti coloro che hanno gravi difficoltà comunicative e di collaborazione — anche una semplice visita odontoiatrica può diventare impossibile. Non per assenza di diritti, ma per la difficoltà di accedere a percorsi clinici adeguati ai loro bisogni, assistenziali e sensoriali.</p>
            <p>L’associazione persegue finalità di cura, formazione e ricerca scientifica. Al suo interno vive una forte componente medica: garantisce rigore clinico, solidità scientifica e la capacità di dialogare alla pari con istituzioni sanitarie, strutture ospedaliere e università.</p>
            <p>Non eroga direttamente prestazioni sanitarie. Seleziona i pazienti secondo criteri scritti, finanzia i percorsi presso strutture convenzionate, è titolare del protocollo e dei dati prodotti dallo studio e rendiconta ogni percorso ai propri sostenitori. Opera secondo il Codice del Terzo Settore (D.Lgs. 117/2017), nel quadro della Missione 6 del PNRR e della Strategia nazionale per la disabilità 2021–2027.</p>
          </div>
          <div class="reveal" style="--delay:80ms">
            <blockquote class="pullquote" style="margin-top:0">Oggi esistono strumenti e competenze per costruire un modello realmente inclusivo.</blockquote>
            <p class="pullquote__cite">Dott.ssa Elisabetta Perosino, Vicepresidente e fondatrice</p>
            <blockquote class="pullquote">Garantire l’accesso alle cure alle persone più fragili significa rafforzare il principio stesso di equità del sistema sanitario.</blockquote>
            <p class="pullquote__cite">Prof. Pietro Grasso, Presidente</p>
          </div>
        </div>
      </div>
    </section>

    <section class="section divider-top" id="persone">
      <div class="container">
        <div class="section-head reveal">
          <span class="eyebrow eyebrow--teal">Le persone</span>
          <h2>Il Consiglio Direttivo.</h2>
          <p>Professionisti con esperienza clinica, scientifica e organizzativa nel campo della disabilità.</p>
        </div>
        <div class="people">
          <article class="person reveal">
            <span class="person__initials" aria-hidden="true">PG</span>
            <h3>Prof. Pietro Grasso</h3>
            <p class="person__role">Presidente</p>
            <p>Esperto di organizzazione sanitaria, già Responsabile UOC Gestione Progetti Speciali della Fondazione Policlinico Universitario A. Gemelli IRCCS.</p>
          </article>
          <article class="person reveal" style="--delay:60ms">
            <span class="person__initials" aria-hidden="true">EP</span>
            <h3>Dott.ssa Elisabetta Perosino</h3>
            <p class="person__role">Vicepresidente e fondatrice</p>
            <p>Medico chirurgo, specialista in dermatologia.</p>
          </article>
          <article class="person reveal" style="--delay:120ms">
            <span class="person__initials" aria-hidden="true">LG</span>
            <h3>Prof. Livio Gallottini</h3>
            <p class="person__role">Consigliere e fondatore</p>
            <p>Medico odontoiatra, figura di riferimento per il trattamento in sedazione profonda o in anestesia di pazienti odontofobici, con disabilità o con bisogni speciali.</p>
          </article>
          <article class="person reveal">
            <span class="person__initials" aria-hidden="true">NP</span>
            <h3>Dott. Nicola Panocchia</h3>
            <p class="person__role">Consigliere</p>
          </article>
          <article class="person reveal" style="--delay:60ms">
            <span class="person__initials" aria-hidden="true">AL</span>
            <h3>Dott.ssa Alessandra Livraga</h3>
            <p class="person__role">Segretario e Tesoriere</p>
          </article>
        </div>

        <div class="split" style="margin-top:clamp(2rem,4vw,3rem)">
          <div class="reveal">
            <h3 class="subhead">Comitato scientifico</h3>
            <p class="subhead__lede">Definisce il protocollo clinico, i criteri di inclusione e gli indicatori dello studio, e ne valida i risultati.</p>
            <ul class="name-list">
              <li><strong>Prof. Marco Cappa</strong><span>Ospedale Pediatrico Bambino Gesù</span></li>
              <li><strong>Prof. Gianfranco Damiani</strong><span>Università Cattolica del Sacro Cuore</span></li>
              <li><strong>Dott. Michele Antonio Lopez</strong><span>Specialista in odontostomatologia</span></li>
              <li><strong>Dott. Fabrizio Celani</strong></li>
            </ul>
          </div>
          <div class="reveal" style="--delay:80ms">
            <h3 class="subhead">Soci fondatori</h3>
            <p class="subhead__lede">Chi ha dato vita all’associazione, mettendo competenze e storia personale al servizio di un obiettivo comune.</p>
            <ul class="name-list name-list--cols">
              <li><strong>Dott.ssa Elisabetta Perosino</strong></li>
              <li><strong>Prof. Livio Gallottini</strong></li>
              <li><strong>Dott.ssa Alessandra Livraga</strong></li>
              <li><strong>Dott.ssa Chiara Tartaglia</strong></li>
              <li><strong>Dott. Thomas Gornati</strong></li>
              <li><strong>Dott.ssa Sofia Germana Gallottini</strong></li>
              <li><strong>Dott. Franco Tripi</strong></li>
            </ul>
          </div>
        </div>
      </div>
    </section>

    <section class="section divider-top">
      <div class="container">
        <div class="section-head reveal">
          <span class="eyebrow eyebrow--gold">I nostri valori</span>
          <h2>Ogni paziente è unico.</h2>
          <p>Abbattere le barriere e costruire le cure intorno alla persona significa riconoscerne e rispettarne la dignità. Cinque principi orientano ogni scelta clinica, organizzativa e relazionale.</p>
        </div>
        <div class="principles">
          <article class="principle reveal"><h3>Equità</h3><p>Ogni persona, indipendentemente dalla sua condizione, ha diritto alla possibilità concreta di accedere a cure appropriate ai propri bisogni reali. Uguaglianza non significa lo stesso trattamento per tutti, ma un trattamento adeguato a ciascuno.</p></article>
          <article class="principle reveal"><h3>Accessibilità</h3><p>Percorsi che abbattono le barriere fisiche, sensoriali, comunicative e organizzative, riducendo al minimo il disagio. Non un percorso separato, ma l’accesso allo stesso percorso di cura, reso praticabile.</p></article>
          <article class="principle reveal"><h3>Solidarietà</h3><p>Il benessere del paziente e della sua famiglia è al centro di ogni decisione. Il vissuto di chi accompagna è considerato un esito, non un elemento di contorno.</p></article>
          <article class="principle reveal"><h3>Professionalità</h3><p>Rigore scientifico in ogni aspetto dell’attività: protocollo scritto, parere del comitato etico, risultati pubblicati anche quando meno favorevoli delle attese.</p></article>
          <article class="principle reveal"><h3>Sussidiarietà</h3><p>Interveniamo dove il servizio pubblico oggi non arriva, non per sostituirlo ma per costruire e consegnargli uno strumento, con la gratuità per chi è socialmente più esposto.</p></article>
        </div>
      </div>
    </section>

    <section class="section divider-top">
      <div class="container">
        <div class="section-head reveal">
          <span class="eyebrow eyebrow--teal">L’organizzazione</span>
          <h2>Un modello HUB &amp; SPOKE.</h2>
          <p>Il modello prevede una sede HUB collegata a centri selezionati sul territorio nazionale, per portare il percorso al maggior numero possibile di pazienti con bisogni speciali. Si parte da Roma.</p>
        </div>
        <div class="sdg-grid">
          <article class="sdg reveal">
            <span class="sdg__tag">HUB</span>
            <h3>Medicalia Roma</h3>
            <p>Ospita la Camera Snoezelen, le sale operatorie, le apparecchiature e l’organizzazione dell’équipe. È il centro in cui si svolge il percorso in sedazione endovenosa profonda.</p>
          </article>
          <article class="sdg reveal" style="--delay:70ms">
            <span class="sdg__tag">SPOKE</span>
            <h3>Casa di Cura N.S. della Mercede</h3>
            <p>Interviene per la casistica che richiede un contesto di ricovero o competenze ulteriori, garantendo continuità anche quando il setting ambulatoriale non basta.</p>
          </article>
          <article class="sdg reveal" style="--delay:140ms">
            <span class="sdg__tag">CSB</span>
            <h3>L’associazione</h3>
            <p>Seleziona i pazienti, delibera le gratuità, finanzia i percorsi, è titolare del protocollo e dei dati, e rendiconta ogni percorso ai sostenitori.</p>
          </article>
        </div>
      </div>
    </section>

    <section class="section">
      <div class="container">
        <div class="cta-band reveal">
          <div>
            <h2>Condividi il progetto: diventa socio.</h2>
            <p>Medici, famiglie, cittadini: chiunque condivida le finalità dell’associazione può chiedere di entrare a farne parte.</p>
          </div>
          <div class="actions">
            <a class="btn btn--light" href="diventa-socio.html">Diventa socio <span class="btn__arrow" aria-hidden="true">→</span></a>
          </div>
        </div>
      </div>
    </section>`,
});

PAGES["il-bisogno"] = chapterPage("il-bisogno", {
  title: "Il bisogno — Chirurgia Senza Barriere APS",
  description:
    "Esiste una categoria di persone per cui una carie diventa un problema sanitario insormontabile: i pazienti non collaboranti. Perché oggi la risposta è ferma all’anestesia generale.",
  active: "",
  num: "02",
  heading: "Una carie non dovrebbe essere un problema sanitario insormontabile.",
  lede: "Esiste una categoria di persone per cui una carie diventa un problema insormontabile: i pazienti non collaboranti.",
  body: `    <section class="section section--tight">
      <div class="container">
        <div class="split">
          <div class="prose reveal">
            <p>Sono persone con disabilità intellettiva, disturbi dello spettro autistico, patologie neurologiche degenerative, gravi fobie odontoiatriche, anziani con deterioramento cognitivo, bambini con bisogni complessi.</p>
            <p>Non riescono a restare fermi su una poltrona, non tollerano il rumore del trapano né la luce della lampada scialitica, e non possono dare un consenso consapevole a una procedura che vivono come un’aggressione. Molto più semplicemente: non aprono la bocca per farsi visitare, e su di loro non è possibile eseguire nemmeno una corretta igiene orale.</p>
          </div>
          <div class="prose reveal" style="--delay:80ms">
            <p>Secondo i dati ISTAT, in Italia sono quasi <strong>tre milioni</strong> le persone con limitazioni gravi. Non tutte rientrano in questa casistica, ma una quota consistente di loro, per ricevere una cura odontoiatrica ordinaria — un’otturazione, una devitalizzazione, una semplice igiene — ha bisogno di un setting che il sistema sanitario riserva agli interventi chirurgici.</p>
            <p>La conseguenza è che queste persone non entrano nel percorso della prevenzione: entrano in quello dell’urgenza. Arrivano quando il dolore è diventato insopportabile e il dente non è più recuperabile. A quel punto l’unica opzione è quasi sempre l’estrazione, in ospedale, in anestesia generale.</p>
          </div>
        </div>
        <blockquote class="pullquote reveal">Non è una scelta clinica: è ciò che resta quando tutto il resto è stato precluso.</blockquote>
      </div>
    </section>

    <section class="section divider-top">
      <div class="container">
        <div class="split split--aside">
          <div class="reveal">
            <span class="eyebrow eyebrow--teal">Ciò che il dato non racconta</span>
            <h2 style="font-size:clamp(1.8rem,1.2rem+2.4vw,2.8rem);margin-top:0.75rem">Dietro ogni paziente c’è una famiglia.</h2>
          </div>
          <div class="prose reveal" style="--delay:80ms">
            <p>Un caregiver che ha già chiamato dieci studi dentistici e si è sentito rispondere che non sono attrezzati. Che ha portato il figlio o il genitore in un pronto soccorso odontoiatrico e se l’è visto rimandare a casa con un antidolorifico e un appuntamento in lista d’attesa. Che ha imparato a riconoscere il dolore dentale dal comportamento, perché la persona di cui si prende cura non può dirlo a parole.</p>
            <p>Questa fatica non compare in nessun bilancio sanitario, ma è reale e quantificabile in giornate di lavoro perse, notti insonni e accessi impropri al pronto soccorso. Restituire a queste famiglie un percorso programmato, prevedibile e senza ricovero è parte del risultato del progetto tanto quanto la cura in sé.</p>
          </div>
        </div>
      </div>
    </section>

    <section class="section divider-top section--alt" id="voci">
      <div class="container">
        <div class="section-head section-head--split reveal">
          <div>
            <span class="eyebrow">Le voci inascoltate</span>
            <h2>Testimonianze di famiglie e caregiver.</h2>
          </div>
          <p>Sette storie da tutta Italia, da Palermo a Torino. Raccontano la stessa barriera: studi non attrezzati, liste d’attesa, pronto soccorso, viaggi verso il centro più vicino. E una famiglia che resta sola.</p>
        </div>
        <div class="voices">
${VOICES.map((v, i) => voiceCard(v, i)).join("\n")}
        </div>
        <p class="voices-note reveal">${VOICES_NOTE} L’associazione raccoglierà, con il consenso informato degli interessati, testimonianze dirette. Se vuoi raccontare la tua storia scrivi a <a href="mailto:${SITE.email}?subject=La%20mia%20testimonianza">${SITE.email}</a>.</p>
      </div>
    </section>

    <section class="section divider-top">
      <div class="container">
        <div class="split split--aside">
          <div class="reveal">
            <span class="eyebrow eyebrow--teal">Il profilo del caregiver</span>
            <h2 style="font-size:clamp(1.8rem,1.2rem+2.4vw,2.8rem);margin-top:0.75rem">I numeri dello stress invisibile.</h2>
          </div>
          <div class="reveal" style="--delay:80ms">
            <div class="table-scroll">
              <table class="data" style="min-width:0">
                <thead>
                  <tr><th scope="col">Dato</th><th scope="col">Valore</th><th scope="col">Fonte</th></tr>
                </thead>
                <tbody>
                  <tr><th scope="row">Caregiver con sintomi clinici di burnout</th><td data-label="Valore">40–70%</td><td data-label="Fonte">Studi internazionali</td></tr>
                  <tr><th scope="row">Famiglie con spese mediche</th><td data-label="Valore">79,2%</td><td data-label="Fonte">ISTAT, Conoscere il mondo della disabilità</td></tr>
                  <tr><th scope="row">Spese odontoiatriche onerose</th><td data-label="Valore">56,7% (contro il 38,6% della media nazionale)</td><td data-label="Fonte">ISTAT, Conoscere il mondo della disabilità</td></tr>
                  <tr><th scope="row">Persone con disabilità a rischio povertà</th><td data-label="Valore">32,1% (quasi 1 su 3)</td><td data-label="Fonte">Osservatorio Nazionale sulla Salute nelle Regioni Italiane</td></tr>
                </tbody>
              </table>
            </div>
            <details class="sources">
              <summary>Fonti di riferimento</summary>
              <ol>
                <li>ISTAT, infografiche disabilità 2023: 2,9 milioni di persone con limitazioni gravi nelle attività abituali. <a href="https://www.istat.it/tag/disabili/" target="_blank" rel="noopener">istat.it</a></li>
                <li>Osservatorio Nazionale sulla Salute nelle Regioni Italiane, Focus Disabilità 2022. <a href="https://www.quotidianosanita.it/studi-e-analisi/articolo.php?articolo_id=109488" target="_blank" rel="noopener">quotidianosanita.it</a></li>
                <li>ISS, Osservatorio Nazionale Autismo, marzo 2024: 600.000 persone con ASD, 1.214 centri censiti, 54% al Nord. <a href="https://osservatorionazionaleautismo.iss.it/aggiornamento-delle-attivita-2024" target="_blank" rel="noopener">iss.it</a></li>
                <li>ISS, Osservatorio Demenze 2024: costi delle demenze in larga parte a carico delle famiglie. <a href="https://www.unobravo.com/post/caregiver-e-demenza" target="_blank" rel="noopener">unobravo.com</a></li>
                <li>Caregiver familiare e burnout. <a href="https://www.legge104.it/caregiver" target="_blank" rel="noopener">legge104.it</a></li>
                <li>Sanità Informazione: cure odontoiatriche per i disabili, il DAMA dell’ASST Santi Paolo e Carlo. <a href="https://www.sanitainformazione.it/cure-odontoiatriche-per-i-disabili-ci-sono-i-centri-dama-ma-non-bastano/" target="_blank" rel="noopener">sanitainformazione.it</a></li>
                <li>Il Telegrafo Livorno, 29 giugno 2025: famiglie toscane e sale operatorie per l’odontoiatria in sedazione. <a href="https://www.iltelegrafolivorno.it/cronaca/odontoiatria-disabili-bbjcsz72" target="_blank" rel="noopener">iltelegrafolivorno.it</a></li>
                <li>L’Altro Parlante, marzo 2026: la crisi strutturale del caregiving familiare in Italia. <a href="https://www.laltroparlante.it/caregiving-familiare-welfare/" target="_blank" rel="noopener">laltroparlante.it</a></li>
              </ol>
            </details>
          </div>
        </div>
      </div>
    </section>

    <section class="section divider-top">
      <div class="container">
        <div class="section-head reveal">
          <span class="eyebrow">Perché oggi la risposta è ferma</span>
          <h2>Quattro conseguenze di un unico percorso.</h2>
          <p>Nel sistema pubblico, quando un paziente non collaborante ha bisogno di cure odontoiatriche, la risposta prevalente è una sola: sala operatoria, anestesia generale, ricovero. Funziona sul piano clinico, ma porta con sé quattro conseguenze pesanti.</p>
        </div>
        <div class="pillars">
          <article class="pillar reveal">
            
            <p class="pillar__num">01</p>
            <h3>È più invasivo</h3>
            <p>Comporta intubazione, digiuno prolungato, risveglio in reparto e, spesso, un pernottamento. Per una persona con fragilità neurologica o cardiologica non è un passaggio neutro.</p>
          </article>
          <article class="pillar reveal" style="--delay:60ms">
            
            <p class="pillar__num">02</p>
            <h3>È limitato</h3>
            <p>Le sedute operatorie dedicate sono poche e devono convivere con altre attività ospedaliere. Le liste d’attesa sono lunghe e i pazienti con patologia acuta possono essere rimandati a casa nelle stesse condizioni in cui sono arrivati.</p>
          </article>
          <article class="pillar reveal" style="--delay:120ms">
            
            <p class="pillar__num">03</p>
            <h3>È tardivo</h3>
            <p>Proprio perché è un percorso pesante e contingentato, viene attivato quando il problema è già grave. La prevenzione, per questi pazienti, rimane difficilissima da garantire.</p>
          </article>
          <article class="pillar reveal" style="--delay:180ms">
            
            <p class="pillar__num">04</p>
            <h3>È poco efficiente</h3>
            <p>Organizzativamente consolidato, ma economicamente oneroso: l’anestesia generale è ciò che l’ospedale sa già gestire, mentre la sedazione profonda ambulatoriale richiede competenze anestesiologiche e organizzative specifiche.</p>
          </article>
        </div>
      </div>
    </section>

    <section class="section divider-top">
      <div class="container">
        <div class="split split--aside">
          <div class="reveal">
            <span class="eyebrow">Una distinzione necessaria</span>
            <h2 style="font-size:clamp(1.8rem,1.2rem+2.4vw,2.8rem);margin-top:0.75rem">Sedazione cosciente non è sedazione profonda.</h2>
          </div>
          <div class="prose reveal" style="--delay:80ms">
            <p>La sedazione cosciente è quella praticata negli studi odontoiatrici con protossido d’azoto o con farmaci per via orale: il paziente resta sveglio, collabora e risponde agli stimoli. La <strong>sedazione endovenosa profonda</strong> è un’altra cosa: i farmaci sono somministrati per via venosa da un medico anestesista, il paziente non è cosciente e non percepisce la procedura, ma continua a respirare autonomamente e non viene intubato.</p>
            <p>È proprio questo a distinguerla dall’anestesia generale, che richiede il controllo strumentale delle vie aeree, l’intubazione e un risveglio assistito in reparto. Non può essere eseguita in uno studio dentistico: richiede la presenza continuativa di un medico anestesista, il monitoraggio strumentale dei parametri vitali, i presidi per la gestione delle vie aeree e un ambiente autorizzato all’attività chirurgica ambulatoriale con un’area dedicata al risveglio.</p>
          </div>
        </div>
      </div>
    </section>`,
});

PAGES["il-modello"] = chapterPage("il-modello", {
  title: "Il modello — Chirurgia Senza Barriere APS",
  description:
    "Un protocollo in quattro passaggi: triage sensoriale, Camera Snoezelen, sedazione endovenosa profonda e monitoraggio dello stress. Il confronto con il percorso in anestesia generale.",
  active: "",
  num: "03",
  heading: "Un protocollo, non una singola tecnologia.",
  lede: "Chirurgia Senza Barriere ha costruito un percorso assistenziale che rende trattabile in chirurgia ambulatoriale un paziente che, con il percorso ordinario, non lo sarebbe.",
  body: `    <section class="section section--tight">
      <div class="container">
        <div class="section-head reveal">
          <span class="eyebrow">Gli obiettivi del progetto</span>
          <h2>Cinque obiettivi dichiarati.</h2>
          <p>Definiscono insieme il perimetro clinico del progetto e la sua ambizione di lungo periodo.</p>
        </div>
        <ol class="objectives reveal">
          <li>Validare un protocollo di sala operatoria, in ambito chirurgico e odontoiatrico, che riduca lo stress perioperatorio nei pazienti con disabilità non collaboranti che affrontano un intervento.</li>
          <li>Impiegare la sedazione endovenosa profonda quando clinicamente appropriato e per pazienti accuratamente selezionati, come alternativa all’anestesia generale in relazione alla tipologia di intervento.</li>
          <li>Sostituire nel tempo la gestione in urgenza con la prevenzione, riducendo costi, disagi e accessi impropri per i pazienti e per le loro famiglie.</li>
          <li>Valutare, con gli organismi istituzionalmente competenti, il percorso più appropriato per il riconoscimento e la diffusione del protocollo come buona pratica assistenziale.</li>
          <li>Creare una rete di centri che applichino il protocollo e ne condividano l’impostazione, in affiancamento al Servizio Sanitario Nazionale.</li>
        </ol>
      </div>
    </section>

    <section class="section divider-top">
      <div class="container">
        <div class="section-head reveal">
          <span class="eyebrow eyebrow--teal">La risposta</span>
          <h2>Quattro passaggi, ciascuno risolve un pezzo del problema.</h2>
        </div>
        <div class="pillars">
          <article class="pillar reveal">
            
            <div class="pillar__icon" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"><path d="M9 3h6v4H9zM7 7h10v3H7zM5 10h14v3H5zM3 13h18v5H3z"/><path d="M8 18v2M16 18v2"/></svg></div>
            <p class="pillar__num">01</p>
            <h3>Schede anamnestiche e triage sensoriale</h3>
            <p>Prima dell’intervento, con i caregiver, il team clinico raccoglie preferenze sensoriali, paure e modalità relazionali della persona: dalla musica agli ausili, dal cibo agli indumenti. Su queste informazioni si adatta l’intero percorso, anche per gli interventi successivi.</p>
          </article>
          <article class="pillar reveal" style="--delay:60ms">
            
            <div class="pillar__icon" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3M5 5l2 2M17 17l2 2M19 5l-2 2M7 17l-2 2"/></svg></div>
            <p class="pillar__num">02</p>
            <h3>Ambiente sensoriale adattivo</h3>
            <p>La <strong>Camera Snoezelen</strong>: luci, suoni, colori e stimoli tattili calibrati sulla singola persona per ridurre lo stress prima e durante la procedura. È il primo ambiente di questo tipo integrato in una sala operatoria in Italia.</p>
          </article>
          <article class="pillar reveal" style="--delay:120ms">
            
            <div class="pillar__icon" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"><path d="M12 21s-7-4.4-7-10a7 7 0 0 1 14 0c0 5.6-7 10-7 10z"/><path d="M9 11h6M12 8v6"/></svg></div>
            <p class="pillar__num">03</p>
            <h3>Sedazione endovenosa profonda</h3>
            <p>Somministrata da un medico anestesista in regime ambulatoriale: il paziente non è cosciente e non percepisce la procedura, ma respira autonomamente e non viene intubato. Nei pazienti selezionati consente di tornare a casa lo stesso giorno.</p>
          </article>
          <article class="pillar reveal" style="--delay:180ms">
            
            <div class="pillar__icon" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"><path d="M3 12h4l2-5 3 10 2-5h7"/><path d="M3 4v16h18"/></svg></div>
            <p class="pillar__num">04</p>
            <h3>Monitoraggio dello stress</h3>
            <p>Dispositivi biometrici indossabili misurano in tempo reale frequenza cardiaca, attività elettrodermica, temperatura e movimento, descrivendo in modo oggettivo l’esperienza del paziente e il beneficio dell’adattamento dell’ambiente.</p>
          </article>
        </div>
      </div>
    </section>

    <section class="section divider-top">
      <div class="container">
        <div class="section-head reveal">
          <span class="eyebrow eyebrow--teal">La Camera Snoezelen</span>
          <h2>L’ambiente si calibra sulla persona, non viceversa.</h2>
          <p>Nella Camera Snoezelen luci, suoni e stimoli tattili vengono regolati sulla singola persona. È il primo ambiente di questo tipo integrato in una sala operatoria in Italia.</p>
        </div>
        <figure class="wide-photo reveal">
          <img src="assets/img/snoezelen.jpg" alt="Un paziente in sala, circondato da fibre ottiche luminose e da una colonna d’acqua colorata, con l’équipe accanto" loading="lazy" decoding="async" width="900" height="900">
          <figcaption>La Camera Snoezelen integrata nell’ambiente operatorio, presso il centro HUB di Roma.</figcaption>
        </figure>
        <p class="sensory-demo__intro reveal">Prova tu: muovi i tre controlli. Il pannello restituisce in modo visivo ciò che, in sala, viene calibrato con il triage sensoriale e verificato dai parametri biometrici.</p>
        <div class="sensory-demo reveal" data-sensory-demo>
          <div class="sensory-demo__stage" data-sensory-stage aria-hidden="true" style="--l:0.4;--s:0.3;--t:0.5">
            <div class="sensory-demo__glow"></div>
            <div class="sensory-demo__ripple"></div>
            <div class="sensory-demo__grain"></div>
            <p class="sensory-demo__readout" data-sensory-readout>Luce 40 · Suono 30 · Tocco 50</p>
          </div>
          <div>
            <label class="sensory-field">
              <span>Luce</span>
              <input type="range" min="0" max="100" value="40" data-sensory="l">
              <output>40%</output>
            </label>
            <label class="sensory-field">
              <span>Suono</span>
              <input type="range" min="0" max="100" value="30" data-sensory="s">
              <output>30%</output>
            </label>
            <label class="sensory-field">
              <span>Tocco</span>
              <input type="range" min="0" max="100" value="50" data-sensory="t">
              <output>50%</output>
            </label>
            <div class="sensory-presets">
              <button class="sensory-preset" type="button" data-preset="20,10,25" aria-pressed="false">Calmo</button>
              <button class="sensory-preset" type="button" data-preset="45,35,55" aria-pressed="false">Neutro</button>
              <button class="sensory-preset" type="button" data-preset="85,75,90" aria-pressed="false">Intenso</button>
            </div>
          </div>
        </div>
      </div>
    </section>

    <section class="section divider-top">
      <div class="container">
        <div class="section-head section-head--split reveal">
          <div>
            <span class="eyebrow">I due percorsi a confronto</span>
            <h2>Due percorsi, non due prezzi né due qualità di cura.</h2>
          </div>
          <p>Da una parte quello che il sistema sanitario offre oggi a queste persone — anestesia generale con ricovero. Dall’altra quello che vogliamo validare: sedazione endovenosa profonda, ambiente sensoriale, senza degenza.</p>
        </div>
        <div class="table-scroll reveal">
          <table class="data">
            <thead>
              <tr>
                <th scope="col">Dimensione</th>
                <th scope="col">Percorso attuale in anestesia generale</th>
                <th scope="col" class="col-csb">Percorso CSB in sedazione profonda</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <th scope="row">Setting</th>
                <td data-label="Anestesia generale">Sala operatoria ospedaliera con supporto anestesiologico completo</td>
                <td data-label="Percorso CSB" class="col-csb">Sala operatoria ambulatoriale con ambiente sensoriale adattivo</td>
              </tr>
              <tr>
                <th scope="row">Tecnica</th>
                <td data-label="Anestesia generale">Anestesia generale con intubazione</td>
                <td data-label="Percorso CSB" class="col-csb">Sedazione endovenosa profonda, senza intubazione</td>
              </tr>
              <tr>
                <th scope="row">Degenza</th>
                <td data-label="Anestesia generale">Da day hospital a ricovero ordinario</td>
                <td data-label="Percorso CSB" class="col-csb">Nessuna: dimissione precoce lo stesso giorno</td>
              </tr>
              <tr>
                <th scope="row">Costo per il paziente</th>
                <td data-label="Anestesia generale">Liste d’attesa pubbliche o, in alternativa, cure private a carico della famiglia</td>
                <td data-label="Percorso CSB" class="col-csb">Nessuno: il percorso è interamente coperto dalle donazioni</td>
              </tr>
              <tr>
                <th scope="row">Accesso</th>
                <td data-label="Anestesia generale">Liste d’attesa lunghe; i casi acuti vengono spesso rimandati a casa</td>
                <td data-label="Percorso CSB" class="col-csb">Percorso programmabile, con presa in carico diretta e tempi certi</td>
              </tr>
              <tr>
                <th scope="row">Stress del paziente</th>
                <td data-label="Anestesia generale">Ambiente ostile, digiuno prolungato, risveglio in reparto</td>
                <td data-label="Percorso CSB" class="col-csb">Ambiente costruito per abbassare l’attivazione fisiologica, misurata in continuo</td>
              </tr>
              <tr>
                <th scope="row">Carico sul caregiver</th>
                <td data-label="Anestesia generale">Accompagnamento in ospedale, pernottamento, gestione del pre e post ricovero</td>
                <td data-label="Percorso CSB" class="col-csb">Accesso in giornata, rientro a casa insieme, nessuna gestione della degenza</td>
              </tr>
              <tr>
                <th scope="row">Logica di intervento</th>
                <td data-label="Anestesia generale">Prevalentemente in urgenza, quando il dente non è più recuperabile</td>
                <td data-label="Percorso CSB" class="col-csb">Prevenzione e conservazione, con richiami programmati nel tempo</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </section>

    <section class="section divider-top">
      <div class="container">
        <div class="split split--aside">
          <div class="reveal">
            <span class="eyebrow eyebrow--teal">La catena che rende il modello adottabile</span>
            <h2 style="font-size:clamp(1.8rem,1.2rem+2.4vw,2.8rem);margin-top:0.75rem">Un passaggio tira l’altro.</h2>
          </div>
          <div class="prose reveal" style="--delay:80ms">
            <p>L’ambiente sensoriale e la sedazione profonda riducono in modo misurabile lo stress del paziente e di chi lo accompagna. Un paziente meno stressato rende il percorso gestibile in ambulatorio: cade la necessità della degenza. Senza degenza il costo per episodio si abbatte e il percorso diventa sostenibile per chi dovrà erogarlo.</p>
            <p>Un protocollo meno invasivo per la persona e meno oneroso per il sistema ha una probabilità di adozione molto più alta di uno che chieda risorse aggiuntive. L’adozione da parte di altri centri rende il modello replicabile su scala nazionale, e la replicabilità dà a chi ha reso possibile la validazione una visibilità duratura, legata a un risultato riconosciuto e non a una singola campagna.</p>
            <p><strong>Sostenere questo progetto significa finanziare la validazione di quella catena.</strong> Non stiamo chiedendo di coprire il costo di un servizio: stiamo chiedendo di rendere possibile la dimostrazione che quel servizio conviene a tutti — al paziente, alla famiglia e al sistema che dovrà offrirlo.</p>
          </div>
        </div>
      </div>
    </section>

    <section class="section divider-top">
      <div class="container">
        <div class="split split--aside">
          <div class="reveal">
            <span class="eyebrow">Perché si comincia dall’odontoiatria</span>
            <h2 style="font-size:clamp(1.8rem,1.2rem+2.4vw,2.8rem);margin-top:0.75rem">La patologia dentale è progressiva e prevedibile.</h2>
          </div>
          <div class="prose reveal" style="--delay:80ms">
            <p>L’odontoiatria è l’area in cui l’accesso alle cure dei pazienti non collaboranti è più grave e più documentato, e in cui la prevenzione produce benefici immediati: intercettare per tempo la patologia dentale evita trattamenti più invasivi.</p>
            <p>Una volta validato, il protocollo potrà essere valutato anche in altre discipline che condividono lo stesso ostacolo: la difficoltà del paziente a collaborare alla procedura.</p>
          </div>
        </div>
      </div>
    </section>`,
});

PAGES["il-percorso"] = chapterPage("il-percorso", {
  title: "Il percorso del paziente — Chirurgia Senza Barriere APS",
  description:
    "Otto passaggi documentati, dalla segnalazione al follow-up, senza alcun costo per il paziente. Ogni percorso è tracciato individualmente.",
  active: "",
  num: "04",
  heading: "Otto passaggi, nessun costo.",
  lede: "Ogni percorso è documentato individualmente, dalla delibera di gratuità alla fattura della struttura fino all’esito clinico.",
  body: `    <section class="section section--tight">
      <div class="container">
        <div class="steps">
          <div class="step reveal">
            <h3>Segnalazione</h3><p>La domanda arriva dalla famiglia, da un’associazione di pazienti, dal medico curante o dai servizi territoriali.</p></div>
          <div class="step reveal" style="--delay:40ms">
            <h3>Valutazione</h3><p>Una commissione tecnica valuta ammissibilità clinica e situazione economica secondo criteri scritti e predeterminati. Ogni esito è verbalizzato, anche in caso di diniego.</p></div>
          <div class="step reveal" style="--delay:80ms">
            <h3>Delibera di gratuità</h3><p>L’associazione autorizza formalmente il percorso e ne assume il costo. Il paziente non versa nulla in nessuna fase.</p></div>
          <div class="step reveal" style="--delay:120ms">
            <h3>Triage sensoriale</h3><p>Compilazione delle schede anamnestiche sensoriali con il caregiver e, dove le condizioni lo consentono, visite di familiarizzazione con l’ambiente, senza alcuna procedura clinica.</p></div>
          <div class="step reveal" style="--delay:40ms">
            <h3>Valutazione preoperatoria</h3><p>Visita odontoiatrica, valutazione anestesiologica, esami ematochimici, ECG e diagnostica per immagini, con supporto anestesiologico quando il paziente non è valutabile da sveglio.</p></div>
          <div class="step reveal" style="--delay:80ms">
            <h3>Intervento</h3><p>Percorso Snoezelen in sedazione endovenosa profonda, con monitoraggio dello stress in continuo.</p></div>
          <div class="step reveal" style="--delay:120ms">
            <h3>Dimissione precoce</h3><p>Nessun ricovero: il paziente rientra al domicilio lo stesso giorno.</p></div>
          <div class="step reveal" style="--delay:160ms">
            <h3>Follow-up</h3><p>Esito clinico, questionari a paziente e caregiver, richiami programmati, chiusura amministrativa e rendicontazione.</p></div>
        </div>
        <p class="steps-note reveal"><strong>Una precisazione sui passaggi 4 e 5.</strong> Per una parte di questi pazienti la visita e gli accertamenti non sono eseguibili da svegli: è la stessa barriera che impedisce loro di curarsi. Per questo il pacchetto preoperatorio (ECG ed esami ematochimici) viene eseguito direttamente il giorno dell’intervento, nella medesima seduta, con il piano terapeutico definito in sala sulla base della valutazione clinica e radiologica eseguita al momento.</p>
      </div>
    </section>

    <section class="section divider-top">
      <div class="container">
        <div class="cta-band reveal">
          <div>
            <h2>Vuoi segnalare una persona?</h2>
            <p>Familiari, associazioni di pazienti, medici curanti e servizi territoriali possono scriverci: la commissione tecnica valuta ogni richiesta secondo criteri scritti e predeterminati.</p>
          </div>
          <div class="actions">
            <a class="btn btn--light" href="mailto:info@chirurgiasenzabarriere.it?subject=Segnalazione%20di%20un%20paziente">Scrivi all’associazione <span class="btn__arrow" aria-hidden="true">→</span></a>
          </div>
        </div>
      </div>
    </section>`,
});

PAGES["lo-studio"] = chapterPage("lo-studio", {
  title: "Lo studio scientifico — Chirurgia Senza Barriere APS",
  description:
    "Ogni percorso alimenta uno studio osservazionale. Cosa misuriamo, con quale metodo, la collaborazione accademica e due garanzie non negoziabili.",
  active: "lo-studio",
  num: "05",
  heading: "Da centocinquanta storie a un argomento.",
  lede: "Un’esperienza raccontata resta un’esperienza; un dato misurato, pubblicato e replicabile diventa qualcosa che nessuna istituzione può ignorare.",
  body: `    <section class="section section--tight">
      <div class="container">
        <div class="split split--aside">
          <div class="reveal">
            <span class="eyebrow">Perché uno studio</span>
            <h2 style="font-size:clamp(1.8rem,1.2rem+2.4vw,2.8rem);margin-top:0.75rem">Molte iniziative prevedono cure gratuite. Noi abbiamo scelto una strada diversa.</h2>
          </div>
          <div class="prose reveal" style="--delay:80ms">
            <p>Le iniziative benefiche sono importanti e fanno del bene, ma una volta esauriti i fondi l’aiuto si esaurisce con loro, e nulla di ciò che è stato imparato resta come risorsa per chi verrà dopo. Noi documentiamo ogni percorso secondo un protocollo scientifico: l’insieme dei percorsi costituisce uno <strong>studio osservazionale</strong> che misura in modo rigoroso se il modello funziona e quanto.</p>
            <p><strong>Obiettivo dello studio.</strong> Dimostrare che un percorso di odontoiatria chirurgica ambulatoriale in sedazione endovenosa profonda, svolto in ambiente sensoriale adattivo e preceduto da un triage sensoriale personalizzato, consente di trattare in sicurezza pazienti non collaboranti riducendo in misura misurabile lo stress perioperatorio del paziente e del caregiver, evitando il ricovero e a un costo per episodio inferiore rispetto al percorso in anestesia generale.</p>
            <p>È questo che trasforma centocinquanta storie individuali in un argomento: rende il progetto rendicontabile per chi lo sostiene, e non semplicemente meritorio.</p>
          </div>
        </div>
      </div>
    </section>

    <section class="section divider-top">
      <div class="container">
        <div class="section-head reveal">
          <span class="eyebrow eyebrow--teal">Che cosa misuriamo</span>
          <h2>Sei dimensioni, indicatori definiti prima dell’arruolamento.</h2>
        </div>
        <div class="table-scroll reveal">
          <table class="data">
            <thead>
              <tr><th scope="col">Dimensione</th><th scope="col">Indicatori</th></tr>
            </thead>
            <tbody>
              <tr><th scope="row">Riduzione dello stress</th><td data-label="Indicatori">Parametri biometrici oggettivi rilevati in continuo con un dispositivo indossabile (Empatica EmbracePlus) — frequenza cardiaca, attività elettrodermica, temperatura, movimento — e dosaggio del cortisolo salivare, confrontati fra le diverse fasi del percorso.</td></tr>
              <tr><th scope="row">Sicurezza clinica</th><td data-label="Indicatori">Complicanze, eventi avversi, necessità di conversione a un setting protetto diverso, tempi di risveglio e di dimissione.</td></tr>
              <tr><th scope="row">Evitamento del ricovero</th><td data-label="Indicatori">Percentuale di percorsi conclusi in regime ambulatoriale che, con il percorso ordinario, avrebbero richiesto ospedalizzazione.</td></tr>
              <tr><th scope="row">Esperienza di paziente e caregiver</th><td data-label="Indicatori">Strumenti strutturati somministrati alla famiglia: il vissuto di chi accompagna è considerato un esito clinico, non un elemento di contorno.</td></tr>
              <tr><th scope="row">Ripetibilità e prevenzione</th><td data-label="Indicatori">Aderenza ai richiami programmati nel tempo. È l’indicatore che dice se il modello ha davvero introdotto la prevenzione o soltanto spostato l’urgenza.</td></tr>
              <tr><th scope="row">Costo per percorso</th><td data-label="Indicatori">Costo effettivo rilevato dalla contabilità di progetto, base per ogni valutazione di sostenibilità e trasferibilità del modello.</td></tr>
            </tbody>
          </table>
        </div>
      </div>
    </section>

    <section class="section divider-top">
      <div class="container">
        <div class="split split--aside">
          <div class="reveal">
            <span class="eyebrow eyebrow--gold">Con quale metodo</span>
            <h2 style="font-size:clamp(1.8rem,1.2rem+2.4vw,2.8rem);margin-top:0.75rem">Le regole della ricerca clinica.</h2>
          </div>
          <div class="prose reveal" style="--delay:80ms">
            <p>Protocollo scritto con obiettivi primari e secondari, indicatori e piano statistico definiti prima dell’arruolamento del primo paziente; parere del comitato etico territorialmente competente acquisito preventivamente; valutazione d’impatto sulla protezione dei dati e trattamento conforme alla normativa europea, trattandosi di dati sanitari e biometrici di persone vulnerabili; copertura assicurativa dedicata.</p>
            <p>I risultati saranno destinati alla pubblicazione scientifica anche qualora risultassero meno favorevoli delle attese. È una condizione di metodo: lo studio deve produrre evidenze, non soltanto confermare un’ipotesi.</p>
            <blockquote class="pullquote">Uno studio che pubblica soltanto ciò che conferma le proprie ipotesi non è uno studio: è una campagna di comunicazione.</blockquote>
          </div>
        </div>
      </div>
    </section>

    <section class="section divider-top">
      <div class="container">
        <div class="split split--aside">
          <div class="reveal">
            <span class="eyebrow">La collaborazione accademica</span>
            <h2 style="font-size:clamp(1.8rem,1.2rem+2.4vw,2.8rem);margin-top:0.75rem">Il metodo non resta interno a chi lo realizza.</h2>
          </div>
          <div class="prose reveal" style="--delay:80ms">
            <p>Abbiamo avviato un’interlocuzione con l’Università degli Studi di Roma Tor Vergata, con l’obiettivo di definire una collaborazione scientifica sul protocollo, sull’impostazione metodologica dello studio e sulla supervisione dell’analisi dei dati.</p>
            <p><em>L’interlocuzione è in corso e la collaborazione non è ancora formalizzata. Ne diamo conto in questa forma per correttezza: preferiamo indicare ciò che stiamo costruendo, distinguendolo con chiarezza da ciò che è già acquisito.</em></p>
            <p>L’apporto di una struttura universitaria pubblica garantisce che il disegno dello studio, la raccolta dei dati e la loro interpretazione rispondano a standard accademici verificabili da terzi. È la differenza fra un modello che funziona e un modello di cui si può dimostrare che funziona.</p>
          </div>
        </div>
      </div>
    </section>

    <section class="section divider-top">
      <div class="container">
        <div class="split split--aside">
          <div class="reveal">
            <span class="eyebrow eyebrow--gold">Due garanzie</span>
            <h2 style="font-size:clamp(1.8rem,1.2rem+2.4vw,2.8rem);margin-top:0.75rem">Non negoziabili.</h2>
          </div>
          <div class="reveal" style="--delay:80ms">
            <dl class="docs docs--single">
              <div class="doc">
            
                <dt>La cura non è mai condizionata allo studio</dt>
                <dd>Il consenso informato alle cure e l’eventuale consenso all’uso dei dati per finalità di ricerca sono due atti distinti e indipendenti: chi accetta le cure e rifiuta la ricerca riceve esattamente lo stesso trattamento. Nessuno viene curato perché serve allo studio; lo studio esiste perché quelle persone vengono curate.</dd>
              </div>
              <div class="doc">
            
                <dt>La governance dei dati e del protocollo è dell’associazione</dt>
                <dd>Protocollo, ruolo di promotore, proprietà dei dati, authorship delle pubblicazioni e disponibilità del know-how restano in capo a Chirurgia Senza Barriere, nel rispetto della normativa applicabile. È il presupposto perché il modello possa essere messo a disposizione di chiunque voglia adottarlo, senza vincoli proprietari.</dd>
              </div>
            </dl>
          </div>
        </div>
      </div>
    </section>`,
});

PAGES["il-piano"] = chapterPage("il-piano", {
  title: "Il piano 2026–2028 — Chirurgia Senza Barriere APS",
  description:
    "Costruire, validare, dimostrare: tre esercizi, ognuno rende possibile il successivo. Percorsi e milestone verificabili dall’esterno.",
  active: "",
  num: "06",
  heading: "Tre esercizi, ognuno rende possibile il successivo.",
  lede: "Il progetto si sviluppa su tre esercizi, ciascuno con un obiettivo distinto e una milestone verificabile dall’esterno.",
  body: `    <section class="section section--tight">
      <div class="container">
        <div class="timeline">
          <article class="phase reveal">
            
            <div class="phase__year">2026</div>
            <div class="phase__title">Costruire</div>
            <p class="phase__body">Si allestisce l’ambiente sensoriale, si acquisisce la strumentazione di monitoraggio biometrico, si formano gli operatori, si scrive il protocollo clinico, si definiscono gli accordi con le strutture e si completano le autorizzazioni. Chi sostiene il progetto in questa fase non finanzia un percorso: finanzia la possibilità che i percorsi esistano.</p>
            <dl>
              <dt>Percorsi erogati</dt><dd>—</dd>
              <dt>Milestone</dt><dd>Parere del comitato etico e ambiente sensoriale operativo</dd>
            </dl>
          </article>
          <article class="phase reveal" style="--delay:80ms">
            
            <div class="phase__year">2027</div>
            <div class="phase__title">Validare</div>
            <p class="phase__body">Il progetto entra progressivamente a regime: primi cinquanta percorsi e raccolta sistematica dei dati secondo il protocollo approvato. È la fase in cui l’assetto organizzativo viene messo alla prova — tempi di presa in carico, gestione delle liste, sostenibilità del ritmo operatorio, tenuta della rendicontazione per singolo paziente.</p>
            <dl>
              <dt>Percorsi erogati</dt><dd>50</dd>
              <dt>Milestone</dt><dd>Cinquantesimo percorso e primo report intermedio</dd>
            </dl>
          </article>
          <article class="phase reveal" style="--delay:160ms">
            
            <div class="phase__year">2028</div>
            <div class="phase__title">Dimostrare</div>
            <p class="phase__body">Si completa la casistica, portando a centocinquanta il numero cumulato di percorsi. I dati vengono analizzati secondo il piano statistico definito ex ante e i risultati sottoposti a pubblicazione scientifica. Il protocollo viene formalizzato in un documento trasferibile ad altri centri.</p>
            <dl>
              <dt>Percorsi erogati</dt><dd>150 cumulati</dd>
              <dt>Milestone</dt><dd>Centocinquantesimo percorso e prima pubblicazione scientifica</dd>
            </dl>
          </article>
        </div>
        <p class="table-note reveal">Il dato di 150 percorsi è da intendersi come obiettivo cumulativo entro il 2028. Il 2026 è dedicato alla costruzione dell’infrastruttura clinica, organizzativa e scientifica; dal 2027 il progetto entra progressivamente in regime.</p>
      </div>
    </section>

    <section class="section divider-top">
      <div class="container">
        <div class="split split--aside">
          <div class="reveal">
            <span class="eyebrow eyebrow--teal">Perché serve un impegno pluriennale</span>
            <h2 style="font-size:clamp(1.8rem,1.2rem+2.4vw,2.8rem);margin-top:0.75rem">Calendarizzare i percorsi, non rincorrere le disponibilità.</h2>
          </div>
          <div class="prose reveal" style="--delay:80ms">
            <p>Uno studio scientifico ha tempi che vanno rispettati. Per questo il contributo di imprese, fondazioni e grandi donatori è decisivo: un impegno può essere assunto con mesi di anticipo e su base pluriennale, e permette di programmare gli interventi invece di inseguire le risorse.</p>
            <p>Ogni percorso finanziato è una persona che riceve una cura completa e, insieme, un caso che entra nella casistica dello studio.</p>
            <p><a class="text-link" href="sostenici.html#imprese">La proposta per imprese e fondazioni →</a></p>
          </div>
        </div>

        <div class="stats stats--three reveal" style="margin-top:clamp(2.25rem,4vw,3rem)">
          <div class="stat">
            <div class="stat__value"><span data-counter data-value="150">150</span></div>
            <div class="stat__label">percorsi gratuiti cumulati entro il 2028</div>
          </div>
          <div class="stat">
            <div class="stat__value"><span data-counter data-value="3">3</span>&nbsp;anni</div>
            <div class="stat__label">costruire, validare, dimostrare</div>
          </div>
          <div class="stat">
            <div class="stat__value"><span data-counter data-value="0">0</span>&nbsp;€</div>
            <div class="stat__label">a carico del paziente, in ogni fase</div>
          </div>
        </div>
      </div>
    </section>`,
});

const donationStages = [
  {
    from: 1,
    title: "Preparare la visita",
    text: "L’équipe ascolta la persona e chi la accompagna, raccoglie le sue esigenze sensoriali e, quando possibile, le fa conoscere l’ambiente prima della visita.",
    image: "foto-mani.jpg",
    alt: "Due persone si tengono per mano in un ambiente sanitario",
    caption: "Il tempo di ascoltare",
  },
  {
    from: 50,
    title: "Accedere alle cure",
    text: "L’équipe adatta l’ambiente e il percorso alle esigenze della persona, così può ricevere cure odontoiatriche o chirurgiche senza ricovero.",
    image: "foto-team.jpg",
    alt: "Operatori sanitari si abbracciano in sala operatoria",
    caption: "Una squadra per la cura",
  },
  {
    from: 100,
    title: "Essere seguiti dopo la cura",
    text: "Dopo l’intervento, l’équipe verifica l’esito delle cure, raccoglie il riscontro di chi ha accompagnato la persona e programma i controlli.",
    image: "foto-sorriso.jpg",
    alt: "Una bambina sorride alla persona accanto a lei",
    caption: "La persona al centro",
  },
];

PAGES["sostenici"] = chapterPage("sostenici", {
  title: "Sostienici — Chirurgia Senza Barriere APS",
  description:
    "Sostieni Chirurgia Senza Barriere APS con una donazione con carta, un bonifico o il 5×1000. Ogni contributo aiuta a rendere accessibili le cure.",
  active: "sostenici",
  num: "07",
  heading: "Ogni gesto conta.",
  lede: "Donare significa sostenere il diritto alle cure per tutti. Puoi aiutarci con una donazione con carta, con un bonifico, con il 5×1000 o diventando socio.",
  body: `    <section class="section section--tight">
      <div class="container">
        <section class="donation-feature" id="dona-con-carta" aria-labelledby="donation-heading">
          <div class="donation-feature__body">
            <span class="eyebrow eyebrow--teal">Dona con carta</span>
            <h2 id="donation-heading">Insieme rendiamo le cure accessibili.</h2>
            <p>La tua donazione sostiene percorsi odontoiatrici e chirurgici gratuiti per le persone con disabilità, in un ambiente pensato per ridurre lo stress.</p>
            <div class="donation-impact" data-donation-slider hidden>
              <div class="donation-impact__amount">
                <label for="donation-amount">Esplora un importo</label>
                <strong data-impact-value aria-hidden="true">25 €</strong>
              </div>
              <input id="donation-amount" type="range" min="1" max="201" step="1" value="25" aria-describedby="donation-impact-note">
              <div class="donation-impact__limits">
                <span aria-hidden="true">1 €</span>
                <button type="button" data-impact-custom-toggle aria-controls="donation-custom" aria-expanded="false">Altro importo</button>
              </div>
              <div class="donation-impact__custom" id="donation-custom" hidden>
                <label for="donation-custom-amount">Importo in euro</label>
                <input id="donation-custom-amount" type="text" inputmode="decimal" value="200" aria-describedby="donation-custom-error">
                <p id="donation-custom-error" aria-live="polite"></p>
              </div>
              <p class="donation-impact__note" id="donation-impact-note">Ogni importo contribuisce all’intero percorso. La cifra definitiva si sceglie su Nexi.</p>
              <div class="donation-impact__panels" aria-live="polite" aria-atomic="true">
${donationStages.map(({ from, title, text }, index) => `                <div class="donation-impact__panel${index === 0 ? " is-current" : ""}" data-impact-panel="${from}"${index === 0 ? "" : ' aria-hidden="true"'}>
                  <h3>${title}</h3>
                  <p>${text}</p>
                </div>`).join("\n")}
              </div>
            </div>
            <a class="btn btn--solid" href="${SITE.donationUrl}">Dona ora con Nexi</a>
            <p class="donation-feature__note">Su Nexi scegli tu l’importo, a partire da 1 €.</p>
            <details class="donation-qr">
              <summary>Mostra il QR Nexi</summary>
              <p>Inquadralo con la fotocamera del telefono.</p>
              <div class="donation-qr__code">
                <img src="assets/img/qr-donazioni-nexi.png" width="600" height="694" alt="Codice QR Nexi per donare a Chirurgia Senza Barriere" loading="lazy" decoding="async">
              </div>
            </details>
          </div>
          <div class="donation-feature__photos">
${donationStages.map(({ image, alt, caption }, index) => `            <figure class="donation-feature__photo${index === 0 ? " is-current" : ""}" data-impact-photo${index === 0 ? "" : ' aria-hidden="true"'}>
              <img src="assets/img/${image}" alt="${alt}" decoding="async">
              <figcaption>${caption}</figcaption>
            </figure>`).join("\n")}
          </div>
        </section>
        <script src="${versionedAsset("assets/js/donation-slider.js")}" defer></script>
        <div class="donate">
          <article class="donate-card donate-card--feature reveal" id="cinque-per-mille">
            <span class="donate-card__tag">Il più semplice · non costa nulla</span>
            <h3>5×1000</h3>
            <p>Con il 5×1000 dai al progetto una parte delle tasse che già paghi. <strong>Non spendi un euro in più.</strong></p>
            <ol class="donate-steps">
              <li>Nella dichiarazione dei redditi (730, Redditi PF o scheda allegata alla CU) cerca il riquadro <strong>“Sostegno degli enti del Terzo Settore”</strong>.</li>
              <li>Firma e scrivi il nostro codice fiscale. Firma in un solo riquadro: più firme annullano la scelta.</li>
              <li>Non devi fare altro. Se preferisci, il CAF o il commercialista lo fanno per te: basta comunicare il codice.</li>
            </ol>
            <div class="copy-field">
              <span class="copy-field__label">Codice fiscale</span>
              <span class="copy-field__row">
                <span class="copy-field__value" data-copy-value="cf">96647730587</span>
                <button class="copy-btn" type="button" data-copy="cf" aria-label="Copia il codice fiscale">Copia</button>
              </span>
            </div>
          </article>
          <article class="donate-card reveal" style="--delay:80ms" id="bonifico">
            <span class="donate-card__tag">Donazione diretta · detraibile</span>
            <h3>Bonifico</h3>
            <p>Puoi disporlo dall’app della tua banca o allo sportello. Questi sono i dati da indicare:</p>
            <dl class="donate-data">
              <div><dt>Intestatario</dt><dd>APS Chirurgia Senza Barriere</dd></div>
              <div><dt>Banca</dt><dd>CREDEM</dd></div>
              <div>
                <dt>IBAN</dt>
                <dd>
                  <span class="copy-field__row">
                    <span class="copy-field__value" data-copy-value="iban">${SITE.iban}</span>
                    <button class="copy-btn" type="button" data-copy="iban" aria-label="Copia l’IBAN">Copia</button>
                  </span>
                </dd>
              </div>
              <div><dt>Causale</dt><dd>Donazione – Nome e Cognome</dd></div>
            </dl>
            <p class="donate-card__fine">Le donazioni sono detraibili al 30% fino a 30.000 € annui. Conserva la ricevuta del bonifico.</p>
          </article>
        </div>
        <div class="donate-help reveal">
          <p><strong>Hai bisogno di una mano?</strong> Scrivici o chiamaci al <a href="tel:${SITE.phoneHref}">${SITE.phone}</a>: ti guidiamo passo per passo.</p>
          <a class="btn btn--solid" href="mailto:${SITE.email}?subject=Chirurgia%20Senza%20Barriere%20%E2%80%94%20voglio%20donare">Scrivi all’associazione <span class="btn__arrow" aria-hidden="true">→</span></a>
        </div>
      </div>
    </section>

    <section class="section divider-top">
      <div class="container">
        <div class="socio-band reveal">
          <div>
            <span class="eyebrow">Diventando socio</span>
            <h2>Sostienici ogni anno, dall’interno.</h2>
            <p>Puoi sostenerci concretamente diventando socio e condividendo il progetto di una cura senza barriere. La quota associativa annuale è di <strong>100 €</strong> per anno solare.</p>
          </div>
          <a class="btn btn--solid" href="diventa-socio.html">Fai domanda di ammissione <span class="btn__arrow" aria-hidden="true">→</span></a>
        </div>
      </div>
    </section>

    <section class="section divider-top">
      <div class="container">
        <div class="section-head reveal">
          <span class="eyebrow eyebrow--teal">A cosa serve la tua donazione</span>
          <h2>Nessun paziente paga. Pagano le donazioni.</h2>
          <p>Ogni contributo ci aiuta a sostenere cure gratuite per chi vive una condizione di maggiore fragilità socioeconomica, e a trasformare un progetto scientifico in un modello di cura che potrà essere adottato anche altrove.</p>
        </div>
        <div class="stats stats--three reveal">
          <div class="stat">
            <div class="stat__value"><span data-counter data-value="0">0</span>&nbsp;€</div>
            <div class="stat__label">a carico del paziente e della famiglia</div>
          </div>
          <div class="stat">
            <div class="stat__value"><span data-counter data-value="150">150</span></div>
            <div class="stat__label">percorsi gratuiti entro il 2028</div>
          </div>
          <div class="stat">
            <div class="stat__value"><span data-counter data-value="30">30</span>%</div>
            <div class="stat__label">di detrazione per le persone fisiche, fino a 30.000 € annui</div>
          </div>
        </div>
      </div>
    </section>

    <section class="section divider-top section--texture" id="imprese">
      <div class="container">
        <div class="section-head section-head--split reveal">
          <div>
            <span class="eyebrow eyebrow--teal">Per imprese, fondazioni e organizzazioni</span>
            <h2>Un progetto che nasce già misurato.</h2>
          </div>
          <p>Non proponiamo un’attività generica di solidarietà, ma un intervento con beneficiari identificati, indicatori di esito e tracciabilità per singolo percorso: dati di impatto misurati con metodo e verificabili da terzi, utilizzabili quando pertinenti nei sistemi di rendicontazione aziendale.</p>
        </div>
        <div class="split">
          <div class="prose reveal">
            <p>La forma principale di partecipazione è la <strong>donazione liberale</strong>, di qualsiasi importo, a sostegno delle attività dell’associazione e del progetto nel suo insieme. In alternativa la donazione può finanziare un <strong>pacchetto definito di percorsi</strong>: ogni livello corrisponde a persone concretamente curate e rendicontate.</p>
            <p>Le organizzazioni che aderiscono nel primo ciclo sono riconosciute come <strong>partner sostenitori</strong>, con una menzione istituzionale permanente che accompagna il progetto anche nelle fasi successive.</p>
            <p>Imprese ed enti possono dedurre le erogazioni nel limite del 10% del reddito complessivo dichiarato (art. 83 del Codice del Terzo Settore). Pagamento con mezzi tracciabili.</p>
            <p style="margin-top:1.5rem"><a class="btn btn--solid" href="mailto:${SITE.email}?subject=Richiesta%20proposta%20di%20partecipazione">Richiedi la proposta completa <span class="btn__arrow" aria-hidden="true">→</span></a></p>
          </div>
          <dl class="docs docs--single reveal" style="--delay:80ms">
            <div class="doc"><dt>Rendicontazione puntuale</dt><dd>Percorsi finanziati, esiti clinici aggregati e costo effettivo per percorso, nel pieno rispetto dell’anonimato.</dd></div>
            <div class="doc"><dt>Documentazione fiscale</dt><dd>Documentazione dell’erogazione conforme ai requisiti applicabili.</dd></div>
            <div class="doc"><dt>Accesso ai risultati scientifici</dt><dd>Aggiornamenti sullo studio e le pubblicazioni che ne derivano.</dd></div>
            <div class="doc"><dt>Riconoscimento come partner sostenitore</dt><dd>Nella relazione di missione, sul sito e nei materiali istituzionali.</dd></div>
            <div class="doc"><dt>Visita alla Camera Snoezelen</dt><dd>Su appuntamento, per vedere di persona l’ambiente e il protocollo.</dd></div>
          </dl>
        </div>
        <div class="sdg-grid" style="margin-top:clamp(1.75rem,3.5vw,2.75rem)">
          <article class="sdg reveal">
            <span class="sdg__tag">3</span>
            <h3>Salute e benessere</h3>
            <p>Prevenzione e accesso a cure prive di invasività non necessaria per una popolazione oggi esclusa dai percorsi ordinari.</p>
          </article>
          <article class="sdg reveal" style="--delay:70ms">
            <span class="sdg__tag">10</span>
            <h3>Ridurre le disuguaglianze</h3>
            <p>Pari dignità di accesso ai servizi sanitari essenziali, a prescindere dalla condizione di disabilità.</p>
          </article>
          <article class="sdg reveal" style="--delay:140ms">
            <span class="sdg__tag">17</span>
            <h3>Partnership per gli obiettivi</h3>
            <p>Terzo settore, strutture sanitarie, università e imprese insieme per un modello replicabile.</p>
          </article>
        </div>
        <p class="table-note reveal" style="margin-top:1.25rem">Il progetto si colloca nel perimetro dell’art. 25 della Convenzione ONU sui diritti delle persone con disabilità (legge 18/2009), che riconosce il diritto al più alto standard di salute raggiungibile senza discriminazioni.</p>
      </div>
    </section>

    <section class="section section--tight">
      <div class="container">
        <div class="cta-band reveal">
          <div>
            <h2>Il contributo non finanzia solo un intervento.</h2>
            <p>Contribuisce a costruire un modello in cui la fragilità non sia più una barriera, ma una condizione di cui il sistema è in grado di farsi carico.</p>
          </div>
          <div class="actions">
            <a class="btn btn--light" href="contatti.html">Contatta l’associazione <span class="btn__arrow" aria-hidden="true">→</span></a>
          </div>
        </div>
      </div>
    </section>`,
});

PAGES["contatti"] = chapterPage("contatti", {
  title: "Contatti — Chirurgia Senza Barriere APS",
  description:
    "Contatta Chirurgia Senza Barriere APS: sede, email, telefono e dati fiscali. Per segnalare un paziente, la commissione tecnica valuta ogni richiesta secondo criteri scritti.",
  active: "contatti",
  num: "08",
  heading: "Il Consiglio Direttivo è a disposizione.",
  lede: "Per segnalare un paziente, diventare socio, sostenere il progetto o fissare un incontro, scrivici o chiamaci.",
  body: `    <section class="section section--tight">
      <div class="container">
        <div class="contact-card reveal">
          
          <div>
            <p class="lead">Per segnalare un paziente, contatta la segreteria: la commissione tecnica valuta ogni richiesta secondo criteri scritti e predeterminati.</p>
            <p style="margin-top:1.5rem"><a class="btn btn--solid" href="mailto:info@chirurgiasenzabarriere.it?subject=Chirurgia%20Senza%20Barriere%20%E2%80%94%20richiesta%20di%20informazioni">Scrivi all’associazione <span class="btn__arrow" aria-hidden="true">→</span></a></p>
          </div>
          <address>
            <div class="contact-line">
              <span class="contact-label">Sede</span>
              Via Sofia 34, 00144 Roma (RM)
            </div>
            <div class="contact-line">
              <span class="contact-label">Email</span>
              <a href="mailto:info@chirurgiasenzabarriere.it">info@chirurgiasenzabarriere.it</a>
            </div>
            <div class="contact-line">
              <span class="contact-label">Telefono</span>
              <a href="tel:${SITE.phoneHref}">${SITE.phone}</a>
            </div>
            <div class="contact-line">
              <span class="contact-label">Dati fiscali</span>
              C.F. 96647730587 · RUNTS n. 169960
            </div>
            <div class="contact-line">
              <span class="contact-label">Strutture partner</span>
              Medicalia Roma (HUB) · Casa di Cura N.S. della Mercede (SPOKE)
            </div>
          </address>
        </div>
      </div>
    </section>

    <section class="section divider-top">
      <div class="container">
        <div class="section-head reveal">
          <span class="eyebrow eyebrow--teal">L’associazione</span>
          <h2>Un ente del terzo settore, non un servizio privato.</h2>
          <p>L’associazione non eroga direttamente prestazioni sanitarie: seleziona i pazienti, finanzia i percorsi presso strutture convenzionate, è titolare del protocollo e dei dati, e rendiconta ogni percorso ai sostenitori.</p>
        </div>
        <div class="sdg-grid">
          <article class="sdg reveal">
            <span class="sdg__tag">RUNTS</span>
            <h3>169960</h3>
            <p>Iscritta al Registro Unico Nazionale del Terzo Settore. Le erogazioni liberali beneficiano del regime dell’art. 83 del Codice del Terzo Settore.</p>
          </article>
          <article class="sdg reveal" style="--delay:70ms">
            <span class="sdg__tag">CF</span>
            <h3>96647730587</h3>
            <p>Codice fiscale dell’associazione. Per la documentazione fiscale delle erogazioni, la segreteria è a disposizione.</p>
          </article>
          <article class="sdg reveal" style="--delay:140ms">
            <span class="sdg__tag">WEB</span>
            <h3>chirurgiasenzabarriere.it</h3>
            <p>Per approfondire la proposta di partecipazione o fissare un incontro con il Consiglio Direttivo.</p>
          </article>
        </div>
      </div>
    </section>`,
});

PAGES["diventa-socio"] = standalonePage("diventa-socio", {
  title: "Diventa socio — Chirurgia Senza Barriere APS",
  description:
    "Diventa socio di Chirurgia Senza Barriere APS: quota associativa di 100 € per anno solare. Compila la domanda di ammissione online, la valuta il Consiglio Direttivo.",
  eyebrow: "Un impegno condiviso",
  heading: "Diventa socio.",
  lede: "Entra nell’associazione e condividi con noi il progetto di una cura senza barriere. Medici, famiglie, cittadini: chiunque ne condivida le finalità può chiedere di farne parte.",
  image: "foto-mani.jpg",
  body: `    <section class="section section--tight">
      <div class="container">
        <div class="steps steps--3">
          <div class="step reveal">
            <h3>Compila la domanda</h3><p>Inserisci i tuoi dati nel modulo qui sotto e conferma le dichiarazioni di adesione. Con “Invia” si apre il tuo programma di posta con la domanda già scritta, pronta da spedire a ${SITE.email}.</p></div>
          <div class="step reveal" style="--delay:60ms">
            <h3>Il Consiglio Direttivo valuta</h3><p>La domanda è rivolta al Consiglio Direttivo, che decide sull’ammissione ai sensi dell’art. 4 dello Statuto. L’invio non comporta l’ammissione automatica.</p></div>
          <div class="step reveal" style="--delay:120ms">
            <h3>Versa la quota</h3><p>Dopo l’ammissione versi la quota associativa annuale di <strong>100 €</strong> (anno solare) con bonifico su c/c CREDEM, IBAN ${SITE.iban}.</p></div>
        </div>
      </div>
    </section>

    <section class="section divider-top" id="domanda">
      <div class="container">
        <div class="split split--aside">
          <div class="reveal">
            <span class="eyebrow">Richiesta di ammissione a socio</span>
            <h2 style="font-size:clamp(1.8rem,1.2rem+2.4vw,2.8rem);margin-top:0.75rem">Il modulo.</h2>
            <p class="lead" style="margin-top:1rem">I campi con * sono obbligatori. Non salviamo nulla su questo sito: i dati viaggiano solo nell’email che invii tu.</p>
            <div class="socio-aside">
              <p><strong>Quota associativa</strong><br>100 € per anno solare</p>
              <p><strong>Preferisci il modulo cartaceo?</strong><br>Scrivi a <a href="mailto:${SITE.email}?subject=Richiesta%20modulo%20di%20adesione">${SITE.email}</a> e te lo inviamo. Puoi anche chiamarci al <a href="tel:${SITE.phoneHref}">${SITE.phone}</a>.</p>
            </div>
          </div>
          <form class="socio-form reveal" style="--delay:80ms" data-socio-form data-to="${SITE.email}" novalidate>
            <fieldset>
              <legend>01 · Dati anagrafici</legend>
              <div class="field-grid">
                <label class="field"><span>Cognome *</span><input name="Cognome" required autocomplete="family-name"></label>
                <label class="field"><span>Nome *</span><input name="Nome" required autocomplete="given-name"></label>
                <label class="field"><span>Luogo di nascita *</span><input name="Luogo di nascita" required></label>
                <label class="field"><span>Data di nascita *</span><input name="Data di nascita" type="date" required autocomplete="bday"></label>
                <label class="field"><span>Codice fiscale *</span><input name="Codice fiscale" required maxlength="16" pattern="[A-Za-z0-9]{16}" autocapitalize="characters" spellcheck="false"></label>
                <label class="field"><span>Cittadinanza *</span><input name="Cittadinanza" required></label>
                <label class="field field--wide"><span>Indirizzo di residenza *</span><input name="Indirizzo" required autocomplete="street-address"></label>
                <label class="field"><span>Comune *</span><input name="Comune" required autocomplete="address-level2"></label>
                <label class="field"><span>CAP *</span><input name="CAP" required inputmode="numeric" maxlength="5" autocomplete="postal-code"></label>
                <label class="field"><span>Provincia / Stato estero *</span><input name="Provincia" required></label>
                <label class="field"><span>Telefono *</span><input name="Telefono" type="tel" required autocomplete="tel"></label>
                <label class="field"><span>Email *</span><input name="Email" type="email" required autocomplete="email"></label>
                <label class="field field--wide"><span>Professione / qualifica *</span><input name="Professione" required></label>
              </div>
            </fieldset>
            <fieldset>
              <legend>02 · Dichiarazione di adesione</legend>
              <p class="form-note">Chiedo di essere ammesso/a come socio dell’Associazione “Chirurgia Senza Barriere APS” e dichiaro:</p>
              <ul class="form-declarations">
                <li>di condividere le finalità civiche, solidaristiche e di utilità sociale dell’Associazione e i principi dello Statuto;</li>
                <li>di aver preso visione dello Statuto e di accettarlo integralmente, impegnandomi a rispettare le decisioni degli organi sociali;</li>
                <li>di impegnarmi a versare la quota associativa annuale fissata dal Consiglio Direttivo;</li>
                <li>di sapere che la qualità di socio è personale e non trasmissibile e che le quote non sono restituibili, rivalutabili o trasferibili (artt. 4.5 e 4.8 dello Statuto);</li>
                <li>di sapere che il diritto di voto in Assemblea si acquisisce dopo tre mesi dall’iscrizione ed è condizionato alla regolarità delle quote (art. 8.2);</li>
                <li>di essere a conoscenza della copertura assicurativa garantita dal tesseramento ASI;</li>
                <li>di non trovarmi in condizioni di incompatibilità previste dallo Statuto e dalla normativa vigente.</li>
              </ul>
              <p class="form-note">Non hai lo Statuto? <a href="mailto:${SITE.email}?subject=Richiesta%20Statuto">Richiedilo all’associazione</a> prima di inviare la domanda.</p>
              <label class="check"><input type="checkbox" name="Dichiarazioni" required> <span>Confermo tutte le dichiarazioni e di aver preso visione dello Statuto. *</span></label>
            </fieldset>
            <fieldset>
              <legend>03 · Privacy</legend>
              <p class="form-note">Titolare del trattamento è l’Associazione “Chirurgia Senza Barriere APS”, Via Sofia 34, Roma. I dati sono trattati per la gestione del rapporto associativo (libro soci, convocazioni, tesseramento e copertura assicurativa tramite ASI, adempimenti contabili e fiscali), non sono diffusi per finalità commerciali e sono conservati per la durata del rapporto e per i tempi di legge. Puoi esercitare i diritti degli artt. 15–22 del GDPR scrivendo a ${SITE.email}.</p>
              <label class="check"><input type="checkbox" name="Privacy" required> <span>Ho letto l’informativa e acconsento al trattamento dei dati per le finalità associative. *</span></label>
              <label class="check"><input type="checkbox" name="Comunicazioni"> <span>Desidero ricevere aggiornamenti sulle attività dell’associazione.</span></label>
            </fieldset>
            <p class="form-error" data-form-error role="alert" hidden></p>
            <div class="form-actions">
              <button class="btn btn--solid" type="submit">Invia la domanda <span class="btn__arrow" aria-hidden="true">→</span></button>
              <p class="form-note" data-form-done hidden>Si è aperto il tuo programma di posta: controlla il messaggio e premi “Invia”. Se non si è aperto nulla, scrivi a <a href="mailto:${SITE.email}">${SITE.email}</a>.</p>
            </div>
          </form>
        </div>
      </div>
    </section>`,
});

PAGES["news"] = standalonePage("news", {
  title: "News e video — Chirurgia Senza Barriere APS",
  description:
    "News, eventi e video di Chirurgia Senza Barriere APS: il video istituzionale “Invisibili”, la conferenza di lancio del 9 giugno 2026 a Roma e il comunicato stampa.",
  eyebrow: "Sala stampa",
  heading: "News, eventi e video.",
  lede: "Gli appuntamenti dell’associazione, i video e i materiali per la stampa. Questa sezione cresce con noi: qui trovi ogni nuovo evento man mano che accade.",
  body: `    <section class="section section--tight">
      <div class="container">
        <div class="media-grid">
${VIDEOS.map(
  (v, i) => `          <article class="media-card reveal" style="--delay:${i * 60}ms">
            ${videoEmbed(v)}
            <div class="media-card__body">
              <p class="media-card__meta"><span>${v.tag}</span> · ${v.date}</p>
              <h2>${v.title}</h2>
              <p>${v.text}</p>
              <a class="text-link" href="https://drive.google.com/file/d/${v.drive}/view" target="_blank" rel="noopener">Apri il video in una nuova scheda →</a>
            </div>
          </article>`
).join("\n")}
        </div>
      </div>
    </section>

    <section class="section divider-top" id="comunicato">
      <div class="container">
        <div class="split split--aside">
          <div class="reveal">
            <span class="eyebrow">Comunicato stampa · Roma, 9 giugno 2026</span>
            <h2 style="font-size:clamp(1.8rem,1.2rem+2.4vw,2.8rem);margin-top:0.75rem">Nasce Chirurgia Senza Barriere.</h2>
            <p class="lead" style="margin-top:1rem">Un modello innovativo di chirurgia inclusiva per persone con disabilità grave.</p>
          </div>
          <div class="prose reveal" style="--delay:80ms">
            <p>Presentata a Roma, presso La Vaccheria, l’Associazione di Promozione Sociale Chirurgia Senza Barriere, fondata per sostenere cure chirurgiche ambulatoriali e odontoiatriche inclusive, costruite sui bisogni delle persone con disabilità grave e non collaboranti.</p>
            <p>Per le persone nello spettro autistico, per chi presenta deficit cognitivi, sindrome di Down, patologie neurologiche complesse, disturbi psichiatrici gravi, per tutti coloro che hanno gravi difficoltà comunicative e di collaborazione, anche una semplice visita odontoiatrica può diventare impossibile. Non per assenza di diritti, ma per la difficoltà di accedere a percorsi clinici realmente adeguati ai loro bisogni, assistenziali e sensoriali.</p>
            <p>Il progetto introduce il <strong>Triage Sensoriale</strong>, un protocollo di personalizzazione del percorso chirurgico basato sulle più recenti evidenze scientifiche internazionali: prima dell’intervento il team clinico raccoglie informazioni sulle preferenze sensoriali, le paure e le modalità relazionali del paziente, adattando l’intero percorso assistenziale. Il modello operativo prevede una sede HUB collegata a centri selezionati sul territorio nazionale (Spoke).</p>
            <p>Lo studio pilota prevede 150 interventi odontoiatrici gratuiti. La ricerca utilizzerà parametri oggettivi di misurazione dello stress — il dispositivo Empatica EmbracePlus e il dosaggio del cortisolo salivare — con l’obiettivo di validare scientificamente il protocollo e renderlo disponibile al Servizio Sanitario Nazionale. Il progetto si inserisce nel quadro della Missione 6 del PNRR e della Strategia nazionale per la disabilità 2021–2027.</p>
            <p>All’evento sono intervenuti il Presidente, Prof. Pietro Grasso; la Vicepresidente e fondatrice, Dott.ssa Elisabetta Perosino; il Prof. Livio Gallottini, tra i fondatori; i membri del Comitato scientifico Prof. Marco Cappa (Ospedale Pediatrico Bambino Gesù), Prof. Gianfranco Damiani (Università Cattolica del Sacro Cuore) e Dott. Michele Antonio Lopez; e, in collegamento da Milano, il Dott. Filippo Ghelma, Direttore della SC DAMA (Disabled Advanced Medical Assistance) dell’ASST Santi Paolo e Carlo.</p>
            <blockquote class="pullquote">Chirurgia Senza Barriere nasce dall’esperienza concreta di medici e famiglie che ogni giorno si confrontano con percorsi sanitari spesso inaccessibili.</blockquote>
            <p class="pullquote__cite">Dott.ssa Elisabetta Perosino, Vicepresidente e fondatrice</p>
          </div>
        </div>
      </div>
    </section>

    <section class="section divider-top">
      <div class="container">
        <div class="contact-card reveal">
          <div>
            <span class="eyebrow">Contatti stampa</span>
            <p class="lead" style="margin-top:0.75rem">Per interviste, materiali video e cartella stampa scrivici o chiamaci.</p>
            <p style="margin-top:1.5rem"><a class="btn btn--solid" href="mailto:${SITE.email}?subject=Richiesta%20stampa">Scrivi all’ufficio stampa <span class="btn__arrow" aria-hidden="true">→</span></a></p>
          </div>
          <address>
            <div class="contact-line"><span class="contact-label">Email</span><a href="mailto:${SITE.email}">${SITE.email}</a></div>
            <div class="contact-line"><span class="contact-label">Telefono</span><a href="tel:${SITE.phoneHref}">${SITE.phone}</a></div>
            <div class="contact-line"><span class="contact-label">Web</span>chirurgiasenzabarriere.it</div>
          </address>
        </div>
      </div>
    </section>`,
});

/* ======================== SCRITTURA ======================== */

writeFileSync(join(root, "index.html"), HOME.html);
for (const [slug, page] of Object.entries(PAGES)) {
  writeFileSync(join(root, `${slug}.html`), page.html);
}

console.log(
  `generate ${Object.keys(PAGES).length + 1} pagine: index.html + ${Object.keys(PAGES)
    .map((s) => s + ".html")
    .join(", ")}`
);
