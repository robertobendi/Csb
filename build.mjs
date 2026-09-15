// Generatore statico del sito Chirurgia Senza Barriere APS.
// Nessuna dipendenza: eseguire `node build.mjs` per rigenerare le pagine HTML.

import { writeFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";

const root = dirname(fileURLToPath(import.meta.url));

const SITE = {
  name: "Chirurgia Senza Barriere APS",
  email: "info@chirurgiasenzabarriere.it",
  address: "Via Sofia 34, 00144 Roma (RM)",
  cf: "C.F. 96647730587",
  runts: "RUNTS n. 169960",
  site: "www.chirurgiasenzabarriere.it",
};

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
    short: "Come partecipare, quanto costa un percorso, il vantaggio fiscale e il valore per l’impresa.",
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
  { label: "Lo studio", href: "lo-studio.html", key: "lo-studio" },
  { label: "Sostienici", href: "sostenici.html", key: "sostenici" },
  { label: "Contatti", href: "contatti.html", key: "contatti" },
];

const chapterBySlug = Object.fromEntries(CHAPTERS.map((c) => [c.slug, c]));

const dotBand = (file, pos = "center") =>
  `<div class="dot-band" aria-hidden="true"><img src="assets/img/${file}" alt="" style="object-position:center ${pos}"></div>`;

function head({ title, description, hero = false }) {
  return `<!DOCTYPE html>
<html lang="it">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>${title}</title>
  <meta name="description" content="${description}">
  <meta name="theme-color" content="#6b1535">
  <meta property="og:type" content="website">
  <meta property="og:site_name" content="${SITE.name}">
  <meta property="og:title" content="${title}">
  <meta property="og:description" content="${description}">
  <meta property="og:locale" content="it_IT">
  <link rel="icon" href="assets/img/icon-192.png">
  <link rel="apple-touch-icon" href="assets/img/icon-192.png">
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Fraunces:ital,opsz,wght@0,9..144,300..600;1,9..144,300..600&amp;family=Hanken+Grotesk:wght@300..700&amp;display=swap" rel="stylesheet">
  <link rel="stylesheet" href="assets/css/styles.css">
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
        <a class="btn btn--solid nav__cta" href="sostenici.html">Sostieni il progetto</a>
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
            <li><a href="lo-studio.html">Studio scientifico</a></li>
            <li><a href="sostenici.html">Sostienici</a></li>
            <li><a href="contatti.html">Contatti</a></li>
          </ul>
        </div>
        <div>
          <h3>Contatti</h3>
          <ul>
            <li>${SITE.address}</li>
            <li><a href="mailto:${SITE.email}">${SITE.email}</a></li>
            <li>${SITE.cf}</li>
            <li>${SITE.runts}</li>
          </ul>
        </div>
      </div>
      <div class="footer-bottom">
        <span>© <span id="year">2026</span> ${SITE.name} · Tutti i diritti riservati</span>
        <span>Il paziente al centro.</span>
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
    html: `${head({ title, description })}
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

/* ======================== CONTENUTI ======================== */

const HOME = {
  title: "Chirurgia Senza Barriere APS — Il paziente al centro",
  description:
    "Un modello di accesso alle cure chirurgiche e odontoiatriche per le persone con disabilità e fragilità. 150 percorsi gratuiti entro il 2028, misurati in uno studio scientifico.",
  html: `${head({
    title: "Chirurgia Senza Barriere APS — Il paziente al centro",
    description:
      "Un modello di accesso alle cure chirurgiche e odontoiatriche per le persone con disabilità e fragilità. Sedazione endovenosa profonda, ambiente sensoriale, nessun ricovero. 150 percorsi gratuiti entro il 2028.",
    hero: true,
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
            <h1 class="reveal" style="--delay:60ms">Il paziente <em>al centro</em>.</h1>
            <p class="hero__sub reveal" style="--delay:120ms">Un modello di accesso alle cure chirurgiche e odontoiatriche per le persone con disabilità e fragilità: in sedazione endovenosa profonda, in ambiente sensoriale adattivo, senza ricovero.</p>
            <div class="hero__actions reveal" style="--delay:180ms">
              <a class="btn btn--solid" href="sostenici.html">Sostieni il progetto <span class="btn__arrow" aria-hidden="true">→</span></a>
              <a class="btn btn--ghost" href="#progetto">Esplora il progetto</a>
            </div>
            <div class="hero__meta reveal" style="--delay:240ms">
              <span>Roma</span>
              <span>Medicalia · HUB</span>
              <span>Casa di Cura N.S. della Mercede · SPOKE</span>
            </div>
          </div>
        </div>

        <div class="stats reveal">
          <div class="stat">
            <div class="stat__value"><span data-counter data-value="150">150</span></div>
            <div class="stat__label">percorsi gratuiti entro il 2028</div>
          </div>
          <div class="stat">
            <div class="stat__value"><span data-counter data-value="81">81</span>%</div>
            <div class="stat__label">delle risorse direttamente ai percorsi</div>
          </div>
          <div class="stat">
            <div class="stat__value"><span data-counter data-value="1.39" data-decimals="2">1,39</span>&nbsp;€</div>
            <div class="stat__label">di cure per ogni euro destinato all’intervento</div>
          </div>
          <div class="stat">
            <div class="stat__value"><span data-counter data-value="0">0</span>&nbsp;€</div>
            <div class="stat__label">a carico del paziente, in ogni fase</div>
          </div>
        </div>
      </div>
    </section>

${dotBand("foto-sorriso.jpg", "45%")}

    <section class="section section--texture" id="progetto">
      <div class="container">
        <div class="section-head reveal">
          <span class="eyebrow">Il progetto</span>
          <h2>Un percorso diviso in capitoli.</h2>
          <p>Il progetto delinea il bisogno, il modello clinico e organizzativo, lo studio scientifico che lo deve validare e il piano per renderlo permanente. Esplora ogni capitolo.</p>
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

    <section class="section section--tight section--alt" id="video">
      <div class="container">
        <div class="split split--aside">
          <div class="section-head reveal" style="margin-bottom:0">
            <span class="eyebrow eyebrow--teal">Il video</span>
            <h2>Perché questa cura non può più aspettare.</h2>
            <p>Il video emozionale presentato in occasione della conferenza stampa di lancio racconta il progetto attraverso le persone che lo rendono necessario.</p>
          </div>
          <div class="reveal" style="--delay:80ms">
            <div class="video-wrap">
              <iframe
                src="https://drive.google.com/file/d/1Aa1T32wvO0c9OY81XqZ3pFoUBsgUMkbm/preview"
                title="Chirurgia Senza Barriere — video di presentazione"
                allow="autoplay; fullscreen"
                allowfullscreen
                loading="lazy"></iframe>
            </div>
            <div class="video-caption">
              <span>Chirurgia Senza Barriere APS — conferenza stampa di lancio</span>
              <a href="https://drive.google.com/file/d/1Aa1T32wvO0c9OY81XqZ3pFoUBsgUMkbm/view" target="_blank" rel="noopener">Apri in una nuova scheda</a>
            </div>
          </div>
        </div>
      </div>
    </section>

    <section class="section section--tight">
      <div class="container">
        <div class="section-head reveal">
          <span class="eyebrow eyebrow--gold">Il progetto in immagini</span>
          <h2>Persone, famiglie, équipe.</h2>
        </div>
        <div class="figure-band">
          <figure class="reveal">
            <img src="assets/img/foto-care.jpg" alt="Due persone che si tengono per mano" decoding="async">
            <figcaption>Prendersi cura</figcaption>
          </figure>
          <figure class="reveal" style="--delay:80ms">
            <img src="assets/img/foto-caregiver.jpg" alt="Una madre accanto al figlio in carrozzina" decoding="async">
            <figcaption>Famiglie e caregiver</figcaption>
          </figure>
          <figure class="reveal" style="--delay:160ms">
            <img src="assets/img/foto-team.jpg" alt="Équipe chirurgica in sala operatoria" decoding="async">
            <figcaption>L’équipe</figcaption>
          </figure>
        </div>
      </div>
    </section>

    <section class="section">
      <div class="container">
        <div class="cta-band reveal">
          <div>
            <h2>Ogni euro attiva 1,39 euro di cure.</h2>
            <p>Sostenere questo progetto significa finanziare la validazione di un modello che, se dimostrato, può raggiungere molte più persone di quante il sistema riesca oggi a curarne.</p>
          </div>
          <div class="actions">
            <a class="btn btn--light" href="sostenici.html">Sostieni il progetto <span class="btn__arrow" aria-hidden="true">→</span></a>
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
    "Chirurgia Senza Barriere è un’associazione di promozione sociale con sede a Roma, iscritta al RUNTS al n. 169960. Consiglio Direttivo, Comitato scientifico e strutture partner.",
  active: "chi-siamo",
  num: "01",
  heading: "Nata attorno a una constatazione condivisa.",
  lede: "Chirurgia Senza Barriere è un’associazione di promozione sociale con sede a Roma, iscritta al Registro Unico Nazionale del Terzo Settore al n. 169960.",
  body: `    <section class="section section--tight">
      <div class="container">
        <div class="split">
          <div class="prose reveal">
            <p>Nasce dall’incontro fra professionisti sanitari, familiari di persone con disabilità e volontari attorno a una constatazione condivisa: per una parte dei pazienti, cure che per tutti gli altri sono ordinarie restano di fatto inaccessibili.</p>
            <p>L’associazione non eroga direttamente prestazioni sanitarie. Seleziona i pazienti secondo criteri scritti, finanzia i percorsi presso strutture convenzionate, è titolare del protocollo e dei dati prodotti dallo studio, e rendiconta ogni percorso ai propri sostenitori.</p>
            <blockquote class="pullquote">Non chiediamo un favore per queste persone. L’accesso alle cure è un diritto già riconosciuto.</blockquote>
          </div>
          <div class="reveal" style="--delay:80ms">
            <dl class="docs docs--single">
              <div class="doc">
            
                <dt>Consiglio Direttivo</dt>
                <dd><strong>Pietro Grasso</strong>, Presidente · <strong>Elisabetta Perosino</strong>, Vicepresidente · <strong>Alessandra Livraga</strong>, Tesoriere e Segretario · <strong>Livio Gallottini</strong> e <strong>Nicola Panocchia</strong>, Consiglieri.</dd>
              </div>
              <div class="doc">
            
                <dt>Comitato scientifico</dt>
                <dd><strong>Gianfranco Damiani</strong>, <strong>Nicola Pannocchia</strong>, <strong>Fabrizio Celani</strong> e <strong>Michele Lopez</strong>. Definisce il protocollo clinico, i criteri di inclusione, gli indicatori dello studio e valida i risultati.</dd>
              </div>
            </dl>
          </div>
        </div>
      </div>
    </section>

    <section class="section divider-top">
      <div class="container">
        <div class="section-head reveal">
          <span class="eyebrow eyebrow--teal">L’organizzazione</span>
          <h2>Un centro HUB e un centro SPOKE.</h2>
          <p>La presa in carico è distribuita su due strutture partner, con ruoli distinti e complementari.</p>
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
            <p>Interviene per la casistica che richiede un contesto di ricovero o competenze ulteriori, garantendo continuità al percorso anche quando il setting ambulatoriale non è sufficiente.</p>
          </article>
          <article class="sdg reveal" style="--delay:140ms">
            
            <span class="sdg__tag">CSB</span>
            <h3>L’associazione</h3>
            <p>Seleziona i pazienti, delibera le gratuità, finanzia i percorsi, è titolare del protocollo e dei dati, e rendiconta ogni percorso ai sostenitori.</p>
          </article>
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
            <p>Secondo i dati ISTAT, in Italia sono circa <strong>tre milioni</strong> le persone con limitazioni gravi. Non tutte rientrano in questa casistica, ma una quota consistente di loro, per ricevere una cura odontoiatrica ordinaria — un’otturazione, una devitalizzazione, una semplice igiene — ha bisogno di un setting che il sistema sanitario riserva agli interventi chirurgici.</p>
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
            <p>Con la collaborazione dei caregiver vengono compilate schede dettagliate che identificano criticità e preferenze sensoriali della persona: dalla musica agli ausili, dal cibo alla tipologia di indumenti. È la base della presa in carico personalizzata.</p>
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
          <p>Nella Camera Snoezelen luci, suoni e stimoli tattili vengono regolati sulla singola persona. Muovi i tre controlli: il pannello qui sotto restituisce in modo visivo ciò che, in sala, viene calibrato con il triage sensoriale e verificato dai parametri biometrici.</p>
        </div>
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
                <th scope="row">Costo della degenza per il sistema</th>
                <td data-label="Anestesia generale">Da circa 375 a oltre 1.300 € per giornata secondo i dati Agenas 2024</td>
                <td data-label="Percorso CSB" class="col-csb">Nessuna: è la voce che il protocollo elimina alla radice</td>
              </tr>
              <tr>
                <th scope="row">Remunerazione alla struttura</th>
                <td data-label="Anestesia generale">DRG 187 «estrazioni e riparazioni dentali»: fra circa 700 e 830 € secondo i tariffari regionali</td>
                <td data-label="Percorso CSB" class="col-csb">Nessun onere per il sistema pubblico nella fase di validazione: il costo è coperto dalle donazioni</td>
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
        <p class="table-note reveal">Fonti: tariffari regionali per le prestazioni di ricovero ospedaliero (DRG 187); Agenas, costo medio della giornata di degenza per acuzie pesata per complessità, dati 2024; ISTAT, indagine sugli aspetti della vita quotidiana.</p>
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
            <h2>La tracciabilità è la promessa fatta ai sostenitori.</h2>
            <p>È ciò che permette di dire con precisione, e non per approssimazione, che cosa ha finanziato un contributo.</p>
          </div>
          <div class="actions">
            <a class="btn btn--light" href="lo-studio.html">Scopri lo studio <span class="btn__arrow" aria-hidden="true">→</span></a>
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
              <tr><th scope="row">Riduzione dello stress</th><td data-label="Indicatori">Parametri biometrici oggettivi rilevati in continuo — frequenza cardiaca, attività elettrodermica, temperatura, movimento — confrontati fra le diverse fasi del percorso.</td></tr>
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
    "Costruire, validare, dimostrare: tre esercizi, ognuno rende possibile il successivo. Risorse, percorsi e milestone verificabili dall’esterno.",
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
              <dt>Risorse necessarie</dt><dd>82.500 €</dd>
              <dt>Di cui da imprese e partner</dt><dd>50.000 €</dd>
              <dt>Milestone</dt><dd>Parere del comitato etico e ambiente sensoriale operativo</dd>
            </dl>
          </article>
          <article class="phase reveal" style="--delay:80ms">
            
            <div class="phase__year">2027</div>
            <div class="phase__title">Validare</div>
            <p class="phase__body">Il progetto entra progressivamente a regime: primi cinquanta percorsi e raccolta sistematica dei dati secondo il protocollo approvato. È la fase in cui l’assetto organizzativo viene messo alla prova — tempi di presa in carico, gestione delle liste, sostenibilità del ritmo operatorio, tenuta della rendicontazione per singolo paziente.</p>
            <dl>
              <dt>Percorsi erogati</dt><dd>50</dd>
              <dt>Risorse necessarie</dt><dd>305.000 €</dd>
              <dt>Di cui da imprese e partner</dt><dd>100.000 €</dd>
              <dt>Milestone</dt><dd>Cinquantesimo percorso e primo report intermedio</dd>
            </dl>
          </article>
          <article class="phase reveal" style="--delay:160ms">
            
            <div class="phase__year">2028</div>
            <div class="phase__title">Dimostrare</div>
            <p class="phase__body">Si completa la casistica, portando a centocinquanta il numero cumulato di percorsi. I dati vengono analizzati secondo il piano statistico definito ex ante e i risultati sottoposti a pubblicazione scientifica. Il protocollo viene formalizzato in un documento trasferibile ad altri centri.</p>
            <dl>
              <dt>Percorsi erogati</dt><dd>150 cumulati</dd>
              <dt>Risorse necessarie</dt><dd>776.000 €</dd>
              <dt>Di cui da imprese e partner</dt><dd>260.000 €</dd>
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
            <span class="eyebrow eyebrow--teal">La variabile decisiva</span>
            <h2 style="font-size:clamp(1.8rem,1.2rem+2.4vw,2.8rem);margin-top:0.75rem">Perché il contributo delle imprese è programmabile.</h2>
          </div>
          <div class="prose reveal" style="--delay:80ms">
            <p>Il sostegno delle imprese rappresenta oltre un terzo delle risorse previste in tutti e tre gli esercizi, e la sua caratteristica è la programmabilità: a differenza delle donazioni individuali e dei proventi da eventi, un impegno aziendale può essere assunto con mesi di anticipo e su base pluriennale. È ciò che permette di calendarizzare i percorsi invece di rincorrere le disponibilità, e quindi di rispettare i tempi dello studio.</p>
            <p>Il contributo delle imprese rappresenta circa il <strong>61%</strong> delle entrate previste nel 2026, il <strong>33%</strong> nel 2027 e il <strong>34%</strong> nel 2028. In termini diretti: ogni 20.000 euro di impegno aziendale corrispondono a cinque persone che ricevono un percorso completo e a cinque casi che entrano nella casistica dello studio.</p>
          </div>
        </div>

        <div class="stats reveal" style="margin-top:clamp(2.25rem,4vw,3rem)">
          <div class="stat">
            <div class="stat__value"><span data-counter data-value="150">150</span></div>
            <div class="stat__label">percorsi gratuiti entro il 2028</div>
          </div>
          <div class="stat">
            <div class="stat__value"><span data-counter data-value="81">81</span>%</div>
            <div class="stat__label">delle uscite, a regime, destinato direttamente agli interventi</div>
          </div>
          <div class="stat">
            <div class="stat__value"><span data-counter data-value="1.39" data-decimals="2">1,39</span>&nbsp;€</div>
            <div class="stat__label">di prestazioni a valore pieno per ogni euro destinato all’intervento</div>
          </div>
          <div class="stat">
            <div class="stat__value"><span data-counter data-value="20">20</span>k&nbsp;€</div>
            <div class="stat__label">di impegno aziendale corrispondono a 5 percorsi completi</div>
          </div>
        </div>
      </div>
    </section>`,
});

PAGES["sostenici"] = chapterPage("sostenici", {
  title: "Sostienici — Chirurgia Senza Barriere APS",
  description:
    "Come sostenere Chirurgia Senza Barriere APS: 5×1000 senza spendere nulla oppure bonifico bancario. I modi di donare spiegati in modo semplice, più i livelli per imprese e partner.",
  active: "sostenici",
  num: "07",
  heading: "Sostenere è semplice.",
  lede: "Puoi aiutarci con il 5×1000, che non ti costa nulla, oppure con un bonifico. Qui trovi come fare, passo per passo: niente registrazioni, niente da scaricare.",
  body: `    <section class="section section--tight">
      <div class="container">
        <div class="section-head reveal">
          <span class="eyebrow">Come donare</span>
          <h2>Scegli il modo più comodo.</h2>
          <p>Non serve registrarsi e non devi scaricare niente. Il 5×1000 non ti costa nulla; il bonifico lo puoi fare dall’app della tua banca oppure allo sportello, con l’aiuto di chi vuoi.</p>
        </div>
        <div class="donate">
          <article class="donate-card donate-card--feature reveal">
            <span class="donate-card__tag">Il più semplice · non costa nulla</span>
            <h3>5×1000</h3>
            <p>Con il 5×1000 dai al progetto una parte delle tasse che già paghi. <strong>Non spendi un euro in più.</strong></p>
            <ol class="donate-steps">
              <li>Nella dichiarazione dei redditi (730 o Unico) cerca il riquadro <strong>“Sostegno degli enti del Terzo Settore”</strong>.</li>
              <li>Firma e scrivi il nostro codice fiscale.</li>
              <li>Non devi fare altro. Se preferisci, il CAF o il commercialista lo fanno per te.</li>
            </ol>
            <div class="copy-field">
              <span class="copy-field__label">Codice fiscale</span>
              <span class="copy-field__row">
                <span class="copy-field__value" data-copy-value="cf">96647730587</span>
                <button class="copy-btn" type="button" data-copy="cf" aria-label="Copia il codice fiscale">Copia</button>
              </span>
            </div>
          </article>
          <article class="donate-card reveal" style="--delay:80ms">
            <span class="donate-card__tag">Bonifico bancario</span>
            <h3>Bonifico</h3>
            <p>Puoi disporlo dall’app della tua banca o allo sportello. Questi sono i dati da indicare:</p>
            <dl class="donate-data">
              <div><dt>Intestatario</dt><dd>APS Chirurgia Senza Barriere</dd></div>
              <div><dt>Banca</dt><dd>CREDEM</dd></div>
              <div>
                <dt>IBAN</dt>
                <dd>
                  <span class="copy-field__row">
                    <span class="copy-field__value" data-copy-value="iban">IT45Z0303203203010001207192</span>
                    <button class="copy-btn" type="button" data-copy="iban" aria-label="Copia l’IBAN">Copia</button>
                  </span>
                </dd>
              </div>
              <div><dt>Causale</dt><dd>Donazione – Nome e Cognome</dd></div>
            </dl>
          </article>
        </div>
        <div class="donate-help reveal">
          <p>Le donazioni online con carta saranno attivate a breve. <strong>Hai bisogno di una mano?</strong> Scrivici: ti rispondiamo e ti guidiamo passo per passo.</p>
          <a class="btn btn--solid" href="mailto:info@chirurgiasenzabarriere.it?subject=Chirurgia%20Senza%20Barriere%20%E2%80%94%20voglio%20donare">Scrivi all’associazione <span class="btn__arrow" aria-hidden="true">→</span></a>
        </div>
      </div>
    </section>

    <section class="section divider-top">
      <div class="container">
        <div class="section-head reveal">
          <span class="eyebrow eyebrow--teal">A cosa serve la tua donazione</span>
          <h2>Nessun paziente paga. Pagano le donazioni.</h2>
          <p>Ogni percorso è finanziato da chi sostiene il progetto. Ecco che cosa rende possibile ogni contributo.</p>
        </div>
        <div class="stats reveal">
          <div class="stat">
            <div class="stat__value"><span data-counter data-value="0">0</span>&nbsp;€</div>
            <div class="stat__label">a carico del paziente, in ogni fase</div>
          </div>
          <div class="stat">
            <div class="stat__value"><span data-counter data-value="150">150</span></div>
            <div class="stat__label">percorsi gratuiti entro il 2028</div>
          </div>
          <div class="stat">
            <div class="stat__value"><span data-counter data-value="81">81</span>%</div>
            <div class="stat__label">delle risorse direttamente agli interventi</div>
          </div>
          <div class="stat">
            <div class="stat__value"><span data-counter data-value="1.39" data-decimals="2">1,39</span>&nbsp;€</div>
            <div class="stat__label">di cure per ogni euro donato</div>
          </div>
        </div>
      </div>
    </section>

    <details class="proposal">
      <summary>
        <div class="container">
          <span class="proposal__eyebrow">Per le imprese, gli enti e le fondazioni</span>
          <span class="proposal__title">Proposta completa per i partner</span>
          <span class="proposal__hint">Livelli di partecipazione, costo del percorso, deduzioni fiscali, che cosa riceve chi sostiene, Agenda 2030 e i principi del modello.</span>
          <span class="proposal__toggle">Apri la proposta</span>
        </div>
      </summary>

    <section class="section divider-top">
      <div class="container">
        <div class="levels">
          <article class="level reveal">
            
            <span class="level__name">Sostenitore</span>
            <div class="level__amount">4.000 €</div>
            <div class="level__row"><span>Percorsi finanziati</span><strong>1</strong></div>
            <div class="level__row"><span>Costo netto dopo deduzione*</span><strong>3.040 €</strong></div>
          </article>
          <article class="level reveal" style="--delay:60ms">
            
            <span class="level__name">Partner</span>
            <div class="level__amount">12.000 €</div>
            <div class="level__row"><span>Percorsi finanziati</span><strong>3</strong></div>
            <div class="level__row"><span>Costo netto dopo deduzione*</span><strong>9.120 €</strong></div>
          </article>
          <article class="level level--feature reveal" style="--delay:120ms">
            <span class="level__name">Partner istituzionale</span>
            <div class="level__amount">20.000 €</div>
            <div class="level__row"><span>Percorsi finanziati</span><strong>5</strong></div>
            <div class="level__row"><span>Costo netto dopo deduzione*</span><strong>15.200 €</strong></div>
          </article>
          <article class="level reveal" style="--delay:180ms">
            
            <span class="level__name">Main partner</span>
            <div class="level__amount">40.000 €</div>
            <div class="level__row"><span>Percorsi finanziati</span><strong>10</strong></div>
            <div class="level__row"><span>Costo netto dopo deduzione*</span><strong>30.400 €</strong></div>
          </article>
        </div>
        <div class="give-sim reveal" data-give-sim>
          <div>
            <span class="eyebrow">Prova a calcolare</span>
            <div class="give-sim__amount" data-give-amount>12.000 €</div>
            <input type="range" min="4000" max="60000" step="4000" value="12000" data-give-range aria-label="Importo dell’erogazione in euro">
            <p class="give-sim__hint">Trascina per cambiare l’importo. Valori indicativi, non vincolanti.</p>
          </div>
          <div class="give-sim__out">
            <div class="give-sim__row"><span>Percorsi finanziati</span><strong data-give-paths>3</strong></div>
            <div class="give-sim__row"><span>Costo netto stimato dopo deduzione*</span><strong data-give-net>9.120 €</strong></div>
          </div>
        </div>
        <p class="table-note reveal">* Esempio indicativo: deduzione ai sensi dell’art. 83 del Codice del Terzo Settore per un soggetto IRES con aliquota del 24%, ipotizzando la deduzione interamente utilizzabile. Le imprese deducono le erogazioni nel limite del 10% del reddito complessivo dichiarato; le persone fisiche possono detrarre il 30% fino a 30.000 euro annui. Pagamento con mezzi tracciabili.</p>
      </div>
    </section>

    <section class="section divider-top">
      <div class="container">
        <div class="split split--aside">
          <div class="reveal">
            <span class="eyebrow eyebrow--teal">Quanto costa un percorso</span>
            <h2 style="font-size:clamp(1.8rem,1.2rem+2.4vw,2.8rem);margin-top:0.75rem">Il costo del percorso completo.</h2>
            <p class="lead" style="margin-top:1rem">Il pacchetto preoperatorio (ECG ed esami ematochimici) viene eseguito il giorno dell’intervento. Le strutture e i professionisti rinunciano a una parte della propria tariffa per aderire alla finalità sociale del progetto. Il paziente non versa nulla in nessuna fase.</p>
          </div>
          <div class="reveal" style="--delay:80ms">
            <div class="table-scroll">
              <table class="data" style="min-width:0">
                <thead>
                  <tr><th scope="col">Percorso</th><th scope="col">Preoperatorio</th><th scope="col">Intervento</th><th scope="col" class="col-csb">Totale</th></tr>
                </thead>
                <tbody>
                  <tr><th scope="row">Base</th><td data-label="Preoperatorio">300 €</td><td data-label="Intervento">3.300 €</td><td data-label="Totale" class="col-csb">3.600 €</td></tr>
                  <tr><th scope="row">Advanced</th><td data-label="Preoperatorio">300 €</td><td data-label="Intervento">4.750 €</td><td data-label="Totale" class="col-csb">5.050 €</td></tr>
                  <tr><th scope="row">Pediatrico</th><td data-label="Preoperatorio">300 €</td><td data-label="Intervento">4.400 €</td><td data-label="Totale" class="col-csb">4.700 €</td></tr>
                </tbody>
              </table>
            </div>
            <p class="table-note">Il valore di riferimento adottato nella proposta è 4.000 euro per percorso completo: copre integralmente una tipologia base e assorbe in parte i casi advanced e pediatrici, che hanno un costo superiore.</p>
          </div>
        </div>
      </div>
    </section>

    <section class="section divider-top">
      <div class="container">
        <div class="split split--aside">
          <div class="reveal">
            <span class="eyebrow eyebrow--gold">L’effetto leva</span>
            <h2 style="font-size:clamp(1.8rem,1.2rem+2.4vw,2.8rem);margin-top:0.75rem">1,39 euro di prestazioni per ogni euro.</h2>
          </div>
          <div class="prose reveal" style="--delay:80ms">
            <p>La rinuncia di struttura, équipe e anestesista non abbassa la qualità del percorso: aumenta il numero di persone che possono riceverlo. È un contributo economico reale, quantificabile e valorizzato nel bilancio dell’associazione, che si somma a quello dei donatori invece di sostituirlo.</p>
            <p>A regime, l’<strong>81%</strong> delle uscite dell’associazione è destinato direttamente agli interventi sui pazienti. Il restante 19% copre la struttura minima necessaria a farli esistere — amministrazione e consulenze, comunicazione, personale, formazione degli operatori e fondo imprevisti — ed è verificato a consuntivo ogni anno.</p>
          </div>
        </div>
      </div>
    </section>

    <section class="section divider-top">
      <div class="container">
        <div class="section-head reveal">
          <span class="eyebrow">Che cosa riceve chi sostiene il progetto</span>
          <h2>Rendicontazione, trasparenza, riconoscimento.</h2>
        </div>
        <dl class="docs reveal">
          <div class="doc"><dt>Rendicontazione puntuale</dt><dd>Numero e tipologia dei percorsi finanziati, esiti clinici aggregati, costo effettivo per percorso e ripartizione fra interventi e gestione, nel pieno rispetto dell’anonimato.</dd></div>
          <div class="doc"><dt>Documentazione fiscale</dt><dd>Documentazione dell’erogazione conforme ai requisiti applicabili e utilizzabile nella contabilità dell’ente sostenitore.</dd></div>
          <div class="doc"><dt>Accesso ai risultati scientifici</dt><dd>Aggiornamenti sullo studio osservazionale e, quando disponibili, le pubblicazioni che ne derivano.</dd></div>
          <div class="doc"><dt>Riconoscimento come partner sostenitore</dt><dd>Menzione istituzionale nella relazione di missione, sul sito e nei materiali del progetto, che accompagna il progetto anche nelle fasi successive.</dd></div>
          <div class="doc"><dt>Visita alla Camera Snoezelen</dt><dd>Su appuntamento, per vedere di persona l’ambiente e il protocollo in funzione.</dd></div>
          <div class="doc"><dt>Il vantaggio fiscale</dt><dd>Chirurgia Senza Barriere APS è iscritta al RUNTS. Imprese ed enti: deduzione nel limite del 10% del reddito complessivo dichiarato. Persone fisiche: detrazione del 30% fino a 30.000 euro annui, in alternativa la deduzione del 10%. Pagamento con mezzi tracciabili.</dd></div>
        </dl>
      </div>
    </section>

    <section class="section divider-top section--texture">
      <div class="container">
        <div class="section-head reveal">
          <span class="eyebrow eyebrow--teal">Il valore per l’impresa</span>
          <h2>Un progetto che nasce già misurato.</h2>
          <p>Non chiediamo di finanziare un’attività generica di solidarietà: proponiamo un intervento con beneficiari identificati, indicatori di esito e tracciabilità, utilizzabile quando pertinente nei sistemi di rendicontazione aziendale.</p>
        </div>
        <div class="sdg-grid">
          <article class="sdg reveal">
            <span class="sdg__tag">3</span>
            <h3>Salute e benessere</h3>
            <p>Promozione della salute, introduzione della prevenzione e accesso a cure prive di invasività non necessaria per una popolazione oggi esclusa dai percorsi ordinari. Il target 3.8 riguarda la copertura sanitaria universale.</p>
          </article>
          <article class="sdg reveal" style="--delay:70ms">
            <span class="sdg__tag">10</span>
            <h3>Ridurre le disuguaglianze</h3>
            <p>Inclusione sociale e pari dignità di accesso ai servizi sanitari essenziali per le persone non autosufficienti. Il target 10.2 richiama espressamente l’inclusione a prescindere dalla condizione di disabilità.</p>
          </article>
          <article class="sdg reveal" style="--delay:140ms">
            <span class="sdg__tag">17</span>
            <h3>Partnership per gli obiettivi</h3>
            <p>Collaborazione fra terzo settore, strutture sanitarie, mondo accademico e imprese per la costruzione e la diffusione di un modello replicabile.</p>
          </article>
        </div>
        <p class="table-note reveal" style="margin-top:1.25rem">Il progetto si colloca inoltre nel perimetro della Convenzione ONU sui diritti delle persone con disabilità, ratificata dall’Italia con la legge 18/2009, il cui articolo 25 riconosce il diritto al più alto standard di salute raggiungibile senza discriminazioni. Il quadro europeo della rendicontazione di sostenibilità è in evoluzione: non presentiamo il progetto come un adempimento CSRD automatico, ma offriamo dati di impatto misurati con metodo e verificabili da terzi.</p>
      </div>
    </section>

    <section class="section divider-top">
      <div class="container">
        <div class="section-head reveal">
          <span class="eyebrow eyebrow--gold">I principi che tengono insieme il modello</span>
          <h2>Principi dichiarati, tradotti in pratiche verificabili.</h2>
        </div>
        <div class="principles">
          <article class="principle reveal"><h3>Diritti</h3><p>L’accesso alle cure è un diritto già riconosciuto dall’art. 32 della Costituzione e dall’art. 25 della Convenzione ONU: il progetto ne rende possibile l’esercizio effettivo, non ne crea uno nuovo.</p></article>
          <article class="principle reveal"><h3>Uguaglianza e adeguatezza</h3><p>Uguaglianza non significa offrire a tutti lo stesso trattamento, ma un trattamento adeguato a ciascuno. Per una persona non collaborante l’uguaglianza formale produce esclusione sostanziale.</p></article>
          <article class="principle reveal"><h3>Invisibili</h3><p>Sono pazienti che non compaiono nelle statistiche sanitarie perché non entrano nei percorsi. Il progetto li rende visibili anche statisticamente.</p></article>
          <article class="principle reveal"><h3>Empatia e sensibilità</h3><p>L’ambiente sensoriale è empatia tradotta in progettazione: si adatta il contesto alla persona. Il monitoraggio biometrico è la sua verifica oggettiva.</p></article>
          <article class="principle reveal"><h3>Prossimità</h3><p>Un interlocutore identificabile, tempi certi, rientro al domicilio lo stesso giorno. La prossimità è la riduzione della distanza fra il bisogno e la risposta.</p></article>
          <article class="principle reveal"><h3>Inclusione</h3><p>Non un percorso separato per persone con disabilità, ma l’accesso allo stesso percorso di cura, reso praticabile.</p></article>
          <article class="principle reveal"><h3>Etica</h3><p>Parere preventivo del comitato etico, consensi alle cure e alla ricerca distinti, pubblicazione dei risultati anche quando meno favorevoli delle attese.</p></article>
          <article class="principle reveal"><h3>Sussidiarietà</h3><p>Il progetto interviene dove il servizio pubblico oggi non arriva, non per sostituirlo ma per costruire e consegnargli uno strumento.</p></article>
          <article class="principle reveal"><h3>Advocacy</h3><p>I dati servono a portare la questione davanti a chi decide, con argomenti che non si possono liquidare come impressioni.</p></article>
          <article class="principle reveal"><h3>Scalabilità</h3><p>Protocollo documentato passo per passo, dati di proprietà dell’associazione, know-how disponibile senza vincoli proprietari.</p></article>
          <article class="principle reveal"><h3>Sostenibilità</h3><p>Un percorso che costa meno di quello che sostituisce ha una probabilità di adozione più alta. Il modello punta all’autofinanziamento.</p></article>
        </div>
      </div>
    </section>
    </details>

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
    "Contatta Chirurgia Senza Barriere APS: sede, email e dati fiscali. Per segnalare un paziente, la commissione tecnica valuta ogni richiesta secondo criteri scritti.",
  active: "contatti",
  num: "08",
  heading: "Il Consiglio Direttivo è a disposizione.",
  lede: "Per approfondire la proposta, ricevere il piano economico completo o fissare un incontro, scrivici.",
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
            <p>Per approfondire la proposta completa e il piano economico, o per fissare un incontro con il Consiglio Direttivo.</p>
          </article>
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
