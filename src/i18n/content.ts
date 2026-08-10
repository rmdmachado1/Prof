/**
 * Site copy, both languages, written together.
 *
 * German is the primary version — it is written as Swiss-market business German,
 * not translated from the English. `ss` throughout, never `ß`. Prices in CHF with
 * the Swiss apostrophe separator. The English mirrors its register rather than the
 * other way round.
 *
 * `en` is typed as `typeof de`, so a missing or renamed key is a build error. The
 * two versions cannot silently drift.
 */

export const LOCALES = ["de", "en"] as const;
export type Locale = (typeof LOCALES)[number];
export const DEFAULT_LOCALE: Locale = "de";

/** Route table. German is canonical, so its paths are German words. */
export const ROUTES = {
  de: { home: "/de/", book: "/de/buchen/" },
  en: { home: "/en/", book: "/en/book/" },
} as const;

export const EMAIL = "hallo@realmediadesign.com";
export const CASE_URL = "https://leoblendz.ch";

const de = {
  htmlLang: "de-CH",
  localeName: "Deutsch",
  otherLocaleName: "English",

  meta: {
    // Carried over from the existing site, unchanged.
    title: "REAL MEDIA DESIGN — Web Development",
    description:
      "Wir bauen die digitale Infrastruktur für Schweizer Unternehmen ohne eigene Marketingabteilung. Präzisionsgefertigte Websites, die Besucher zu Kunden machen.",
    bookTitle: "Jetzt buchen — REAL MEDIA DESIGN",
    bookDescription:
      "Sieben Felder. Antwort innerhalb von 24 Stunden mit einer Einschätzung zu Umfang, Preis und Zeitrahmen.",
    notFoundTitle: "Seite nicht gefunden — REAL MEDIA DESIGN",
  },

  nav: {
    work: "Arbeit",
    services: "Leistungen",
    process: "Ablauf",
    why: "Warum RMD",
    skipToContent: "Zum Inhalt springen",
    home: "Zur Startseite",
    menu: "Menü",
    close: "Schliessen",
  },

  cta: {
    primary: "Jetzt buchen",
    secondary: "Arbeiten ansehen",
  },

  langSwitch: {
    label: "Sprache",
    toOther: "Auf Englisch ansehen",
  },

  hero: {
    label: "Webentwicklung · Schweiz",
    // The tagline. Used once, here, and nowhere else on the site.
    headline: ["Bauen wir", "etwas", "Echtes."],
    lead: "Wir bauen die digitale Infrastruktur für Schweizer Unternehmen ohne eigene Marketing­abteilung. Präzisions­gefertigte Websites, die Besucher zu Kunden machen.",
    // The single quiet trust line that stands in for testimonials we do not have.
    trust: "Antwort innerhalb von 24 Stunden. Direkt von mir.",
  },

  work: {
    index: "01",
    label: "Arbeit",
    heading: "LeoBlendz",
    meta: "Barbershop · Schweiz",
    headingId: "arbeit",
    blocks: [
      {
        title: "Was sie brauchten",
        body: "Ein Coiffeursalon, der Termine über WhatsApp und Zuruf koordinierte. Kunden fanden online keine Preise, keine Öffnungszeiten und keinen Weg zu buchen, ohne anzurufen. Produkte gab es nur im Laden.",
      },
      {
        title: "Was ich gebaut habe",
        body: "Drei Seiten: Startseite, Buchung, Shop. Eine Buchungsstrecke mit Dienstleistung, Zeitfenster und Bestätigung. Ein Produktshop mit CHF-Preisen und Checkout. Vollflächige Fotografie, hoher Kontrast, hexagonales Motiv — die Site sieht aus wie der Laden.",
      },
      {
        title: "Was es bringt",
        body: "Termine laufen über die Site statt über das Telefon. Preise und Öffnungszeiten stehen dort, wo Kunden zuerst suchen. Produkte verkaufen sich auch dann, wenn der Laden geschlossen ist.",
      },
    ],
    liveLabel: "Live ansehen",
    liveHost: "leoblendz.ch",
    videoLabel:
      "Bildschirmaufnahme der LeoBlendz-Website: Startseite, Buchungsstrecke und Produktshop.",
    play: "Video abspielen",
    pause: "Video pausieren",
    chaptersLabel: "Kapitel im Video",
    chapters: [
      { at: 0, time: "00:00", name: "Startseite" },
      { at: 9, time: "00:09", name: "Buchung" },
      { at: 19, time: "00:19", name: "Shop · CHF" },
    ],
  },

  services: {
    index: "02",
    label: "Leistungen",
    headingId: "leistungen",
    heading: "Was ich mache",
    items: [
      {
        title: "Website",
        body: "Eine Seite, die Anrufe und Anfragen bringt, statt nur zu existieren.",
      },
      {
        title: "Onlineshop",
        body: "Verkaufen in CHF, rund um die Uhr, ohne monatliche Fessel an ein Baukastensystem.",
      },
      {
        title: "Redesign",
        body: "Ihre bestehende Seite wird schnell, klar und auf dem Handy benutzbar.",
      },
      {
        title: "Betreuung",
        body: "Updates, Backups und Änderungen, wenn Sie sie brauchen. Ohne Jahresvertrag.",
      },
    ],
  },

  process: {
    index: "03",
    label: "Ablauf",
    headingId: "ablauf",
    heading: "Wie es läuft",
    steps: [
      {
        n: "01",
        title: "Gespräch",
        time: "20 Minuten",
        body: "Sie erzählen mir, was Ihr Geschäft braucht. Ich sage Ihnen, was es kostet und wie lange es dauert. Kein Verkaufsgespräch.",
      },
      {
        n: "02",
        title: "Entwurf",
        time: "3–5 Tage",
        body: "Sie sehen die Startseite fertig gestaltet, nicht als Skizze. Änderungen sind hier am günstigsten und deshalb ausdrücklich erwünscht.",
      },
      {
        n: "03",
        title: "Aufbau",
        time: "1–2 Wochen",
        body: "Ich baue die Site, fülle sie mit Ihren Inhalten und teste sie auf echten Geräten. Sie sehen den Fortschritt, nicht nur das Ergebnis.",
      },
      {
        n: "04",
        title: "Live",
        time: "+ Betreuung",
        body: "Domain, Hosting, Suchmaschinen-Grundlagen. Danach bleibe ich erreichbar, auch wenn das Projekt abgeschlossen ist.",
      },
    ],
  },

  why: {
    index: "04",
    label: "Warum RMD",
    headingId: "warum",
    heading: "Warum mit mir arbeiten",
    items: [
      {
        title: "Sie sprechen mit der Person, die baut",
        body: "Kein Projektleiter, kein Account Manager, keine stille Post. Wenn Sie etwas ändern wollen, sagen Sie es mir, und ich ändere es. Das ist der Grund, warum kleine Änderungen hier Stunden dauern und nicht Wochen.",
      },
      {
        title: "Kein Agentur-Overhead",
        body: "Sie bezahlen für die Arbeit an Ihrer Site, nicht für Büroräume, Zwischenschichten oder ein Neugeschäftsteam. Der Preis steht vor dem Start fest und wächst nicht im Nachhinein.",
      },
      {
        title: "Keine Template-Farm",
        body: "Ihre Site wird von Hand gebaut und lädt entsprechend schnell. Kein Baukasten mit dreissig Plugins, die sich gegenseitig ausbremsen, und keine monatliche Miete für Software, die Ihnen nie gehört.",
      },
      {
        title: "In der Schweiz",
        body: "Gleiche Zeitzone, gleiche Sprache, gleiches Verständnis davon, wie Schweizer Kunden einkaufen. Preise in CHF, Texte auf Deutsch, erreichbar, wenn Ihr Geschäft offen ist.",
      },
    ],
  },

  close: {
    heading: "Sagen Sie mir, was Sie vorhaben.",
    body: "Zwanzig Minuten am Telefon reichen, um zu klären, ob das passt. Sie bekommen eine Einschätzung zu Umfang, Preis und Zeitrahmen — auch dann, wenn wir nicht zusammenarbeiten.",
    emailLabel: "Oder direkt schreiben",
  },

  footer: {
    tagline: "Webentwicklung · Schweiz",
    rights: "Alle Rechte vorbehalten.",
    imprint: "Impressum",
    navLabel: "Fusszeile",
  },

  book: {
    label: "Buchen",
    heading: "Jetzt buchen",
    promise:
      "Sieben Felder, etwa zwei Minuten. Ich melde mich innerhalb von 24 Stunden persönlich — mit einer ersten Einschätzung zu Umfang, Preis und Zeitrahmen, nicht mit einer automatischen Bestätigung.",
    back: "Zurück zur Startseite",
    submit: "Jetzt buchen",
    submitting: "Wird gesendet …",
    optional: "optional",
    required: "Pflichtfeld",
    fields: {
      name: { label: "Name", error: "Bitte geben Sie Ihren Namen ein." },
      business: {
        label: "Firmenname",
        error: "Bitte geben Sie den Namen Ihres Unternehmens ein.",
      },
      email: {
        label: "E-Mail",
        errorEmpty: "Bitte geben Sie Ihre E-Mail-Adresse ein.",
        errorInvalid:
          "Diese E-Mail-Adresse scheint nicht zu stimmen. Bitte prüfen Sie sie.",
      },
      website: {
        label: "Aktuelle Website",
        hint: "Noch keine? Feld einfach leer lassen — das ist völlig in Ordnung.",
      },
      need: {
        label: "Was brauchen Sie?",
        error: "Bitte wählen Sie aus, was Sie brauchen.",
        options: [
          "Neue Website",
          "Onlineshop",
          "Redesign einer bestehenden Seite",
          "Etwas anderes",
        ],
      },
      notes: {
        label: "Sonst noch etwas?",
        hint: "Alles, was mir hilft, Ihre Situation zu verstehen.",
      },
      budget: {
        label: "Budgetrahmen",
        error: "Bitte wählen Sie einen Rahmen.",
        options: [
          "CHF 1'000 – 2'500",
          "CHF 2'500 – 5'000",
          "CHF 5'000 – 10'000",
          "Über CHF 10'000",
          "Noch unklar",
        ],
      },
    },
    fallback: {
      lead: "Formular macht Probleme?",
      action: "Schreiben Sie mir direkt.",
    },
    errorSummary: "Bitte prüfen Sie die markierten Felder.",
    submitError:
      "Das Senden hat nicht funktioniert. Bitte schreiben Sie mir direkt an",
    success: {
      heading: "Ihre Anfrage ist angekommen.",
      body: "Ich habe Ihre Angaben erhalten und melde mich innerhalb von 24 Stunden bei Ihnen — werktags meist deutlich schneller. Sie bekommen eine Einschätzung zu Umfang, Preis und Zeitrahmen, keine automatische Bestätigungsmail.",
    },
  },

  notFound: {
    heading: "Diese Seite gibt es nicht.",
    body: "Der Link führt ins Leere. Von der Startseite aus finden Sie alles.",
    action: "Zur Startseite",
  },
} as const;

const en: DeepReadonlyShapeOf<typeof de> = {
  htmlLang: "en",
  localeName: "English",
  otherLocaleName: "Deutsch",

  meta: {
    title: "REAL MEDIA DESIGN — Web Development",
    description:
      "We build the digital infrastructure for Swiss businesses without a marketing department. Precision-engineered websites that turn visitors into customers.",
    bookTitle: "Book now — REAL MEDIA DESIGN",
    bookDescription:
      "Seven fields. A reply within 24 hours with an assessment of scope, price and timeline.",
    notFoundTitle: "Page not found — REAL MEDIA DESIGN",
  },

  nav: {
    work: "Work",
    services: "Services",
    process: "Process",
    why: "Why RMD",
    skipToContent: "Skip to content",
    home: "Go to homepage",
    menu: "Menu",
    close: "Close",
  },

  cta: {
    primary: "Book now",
    secondary: "See the work",
  },

  langSwitch: {
    label: "Language",
    toOther: "Auf Deutsch ansehen",
  },

  hero: {
    label: "Web development · Switzerland",
    headline: ["Let's build", "something", "real."],
    lead: "We build the digital infrastructure for Swiss businesses without a marketing department. Precision-engineered websites that turn visitors into customers.",
    trust: "A reply within 24 hours. From me, directly.",
  },

  work: {
    index: "01",
    label: "Work",
    heading: "LeoBlendz",
    meta: "Barbershop · Switzerland",
    headingId: "work",
    blocks: [
      {
        title: "What they needed",
        body: "A barbershop running appointments through WhatsApp and word of mouth. Customers could not find prices, opening hours, or any way to book without calling. Products sold in the shop and nowhere else.",
      },
      {
        title: "What I built",
        body: "Three pages: home, booking, shop. A booking flow with service, time slot and confirmation. A product shop with CHF pricing and checkout. Full-bleed photography, high contrast, a hexagonal motif — the site looks like the shop.",
      },
      {
        title: "What it does for them",
        body: "Appointments run through the site instead of the phone. Prices and hours sit where customers look first. Products sell while the shop is closed.",
      },
    ],
    liveLabel: "See it live",
    liveHost: "leoblendz.ch",
    videoLabel:
      "Screen recording of the LeoBlendz website: home page, booking flow and product shop.",
    play: "Play video",
    pause: "Pause video",
    chaptersLabel: "Chapters in the video",
    chapters: [
      { at: 0, time: "00:00", name: "Home" },
      { at: 9, time: "00:09", name: "Booking" },
      { at: 19, time: "00:19", name: "Shop · CHF" },
    ],
  },

  services: {
    index: "02",
    label: "Services",
    headingId: "services",
    heading: "What I do",
    items: [
      {
        title: "Website",
        body: "A site that brings in calls and enquiries instead of just existing.",
      },
      {
        title: "Online shop",
        body: "Sell in CHF, around the clock, without being tied to a monthly page builder.",
      },
      {
        title: "Redesign",
        body: "Your existing site made fast, clear and genuinely usable on a phone.",
      },
      {
        title: "Ongoing care",
        body: "Updates, backups and changes when you need them. No annual contract.",
      },
    ],
  },

  process: {
    index: "03",
    label: "Process",
    headingId: "process",
    heading: "How it works",
    steps: [
      {
        n: "01",
        title: "Call",
        time: "20 minutes",
        body: "You tell me what your business needs. I tell you what it costs and how long it takes. Not a sales call.",
      },
      {
        n: "02",
        title: "Draft",
        time: "3–5 days",
        body: "You see the homepage fully designed, not sketched. Changes are cheapest at this stage, which is exactly why they are welcome here.",
      },
      {
        n: "03",
        title: "Build",
        time: "1–2 weeks",
        body: "I build the site, fill it with your content and test it on real devices. You see the progress, not just the result.",
      },
      {
        n: "04",
        title: "Live",
        time: "+ ongoing care",
        body: "Domain, hosting, search basics. After that I stay reachable, even though the project is finished.",
      },
    ],
  },

  why: {
    index: "04",
    label: "Why RMD",
    headingId: "why",
    heading: "Why work with me",
    items: [
      {
        title: "You talk to the person who builds it",
        body: "No project manager, no account handler, no telephone game. If you want something changed, you tell me, and I change it. That is why small changes take hours here rather than weeks.",
      },
      {
        title: "No agency overhead",
        body: "You pay for work on your site, not for office space, middle layers or a new-business team. The price is fixed before we start and does not grow afterwards.",
      },
      {
        title: "No template farm",
        body: "Your site is built by hand and loads accordingly. No page builder carrying thirty plugins that slow each other down, and no monthly rent for software you never own.",
      },
      {
        title: "Based in Switzerland",
        body: "Same time zone, same language, same understanding of how Swiss customers buy. Prices in CHF, copy in German, reachable while your business is open.",
      },
    ],
  },

  close: {
    heading: "Tell me what you have in mind.",
    body: "Twenty minutes on the phone is enough to work out whether this is a fit. You get an assessment of scope, price and timeline — including if we do not end up working together.",
    emailLabel: "Or write to me directly",
  },

  footer: {
    tagline: "Web development · Switzerland",
    rights: "All rights reserved.",
    imprint: "Imprint",
    navLabel: "Footer",
  },

  book: {
    label: "Book",
    heading: "Book now",
    promise:
      "Seven fields, about two minutes. I reply personally within 24 hours — with a first assessment of scope, price and timeline, not an automated acknowledgement.",
    back: "Back to the homepage",
    submit: "Book now",
    submitting: "Sending …",
    optional: "optional",
    required: "required",
    fields: {
      name: { label: "Name", error: "Please enter your name." },
      business: {
        label: "Business name",
        error: "Please enter the name of your business.",
      },
      email: {
        label: "Email",
        errorEmpty: "Please enter your email address.",
        errorInvalid: "That email address does not look right. Please check it.",
      },
      website: {
        label: "Current website",
        hint: "None yet? Just leave it empty — that is completely fine.",
      },
      need: {
        label: "What do you need?",
        error: "Please choose what you need.",
        options: [
          "New website",
          "Online shop",
          "Redesign of an existing site",
          "Something else",
        ],
      },
      notes: {
        label: "Anything else?",
        hint: "Anything that helps me understand your situation.",
      },
      budget: {
        label: "Budget range",
        error: "Please choose a range.",
        options: [
          "CHF 1'000 – 2'500",
          "CHF 2'500 – 5'000",
          "CHF 5'000 – 10'000",
          "Over CHF 10'000",
          "Not sure yet",
        ],
      },
    },
    fallback: {
      lead: "Form giving you trouble?",
      action: "Write to me directly.",
    },
    errorSummary: "Please check the highlighted fields.",
    submitError: "Sending did not work. Please write to me directly at",
    success: {
      heading: "Your enquiry has arrived.",
      body: "I have your details and will get back to you within 24 hours — usually much sooner on a working day. You will get an assessment of scope, price and timeline, not an automated confirmation email.",
    },
  },

  notFound: {
    heading: "This page does not exist.",
    body: "That link leads nowhere. Everything is reachable from the homepage.",
    action: "Go to homepage",
  },
};

/** Structural mirror of the German tree, with literal types widened so the
 *  English strings are free but the shape is not. */
type DeepReadonlyShapeOf<T> = {
  readonly [K in keyof T]: T[K] extends readonly (infer U)[]
    ? readonly DeepReadonlyShapeOf<U>[]
    : T[K] extends string
      ? string
      : T[K] extends number
        ? number
        : DeepReadonlyShapeOf<T[K]>;
};

export const CONTENT = { de, en } as const;
export type Content = DeepReadonlyShapeOf<typeof de>;

export function t(locale: Locale): Content {
  return CONTENT[locale] as Content;
}

export function otherLocale(locale: Locale): Locale {
  return locale === "de" ? "en" : "de";
}
