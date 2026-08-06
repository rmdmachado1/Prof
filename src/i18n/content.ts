import type { Locale } from '../config';

/**
 * German is the canonical version — the market is German-speaking Switzerland —
 * so it is written first and the English follows its register rather than the
 * other way round. Swiss convention throughout: "ss" never "ß", CHF with an
 * apostrophe thousands separator, "Sie" not "du".
 *
 * Claims are deliberately limited to what the case-study footage actually
 * shows. Anything the client still needs to confirm is marked TODO(rmd).
 */

export const content = {
  de: {
    htmlLang: 'de-CH',
    meta: {
      title: 'REAL MEDIA DESIGN — Web Development',
      description:
        'Wir bauen die digitale Infrastruktur für Schweizer Kleinunternehmen. Präzisionsgefertigte Websites, die Besucher zu Kunden machen.',
      ogAlt: 'Real Media Design — Webentwicklung aus der Schweiz',
    },
    nav: {
      work: 'Arbeiten',
      services: 'Leistungen',
      process: 'Ablauf',
      why: 'Warum RMD',
      skipToContent: 'Zum Inhalt springen',
      menu: 'Menü',
      close: 'Schliessen',
      langLabel: 'Sprache',
      switchTo: 'Auf Englisch wechseln',
    },
    cta: {
      primary: 'Jetzt buchen',
      secondary: 'Arbeiten ansehen',
    },
    hero: {
      h1: 'Bauen wir etwas Echtes.',
      sub: 'Präzisionsgefertigte Websites für Schweizer Betriebe, die gute Arbeit leisten und online nicht danach aussehen.',
    },
    work: {
      index: '01',
      label: 'Die Arbeit',
      client: 'LeoBlendz',
      kicker: 'Coiffeursalon · Davos Platz',
      videoCaption:
        'Aufnahme der Live-Seite: Startseite, Über uns, Galerie, Shop.',
      videoAlt:
        'Bildschirmaufnahme der LeoBlendz-Website: dunkle Startseite mit grossem Schriftzug, Galerie mit Haarschnitten und Shop mit Pflegeprodukten und Preisen in Franken.',
      playLabel: 'Aufnahme abspielen',
      pauseLabel: 'Aufnahme pausieren',
      paragraphs: [
        'Ein Coiffeursalon in Davos Platz, seit 2021 im Geschäft. Gefragt war kein Schaufenster, sondern eine Seite, die drei Dinge gleichzeitig kann: die Arbeit zeigen, Termine annehmen und Produkte verkaufen.',
        'Drei Seiten, dunkel und kontraststark, mit einem Sechseck-Motiv, das sich durch Navigation, Bildrahmen und Übergänge zieht. Vollformatige Porträtfotografie statt Stockbildern. Eine Galerie, die die Schnitte zeigt. Und ein funktionierender Shop mit Pflegeprodukten, Preisen in CHF und Lagerstatus — ausverkaufte Artikel bleiben sichtbar, statt zu verschwinden.',
        // TODO(rmd): confirm or replace. Deliberately an argument about owning
        // your own address rather than a results claim we cannot back up.
        'Der Salon hat jetzt eine Adresse, die ihm gehört — kein Profil auf einer Plattform, die ihm die Regeln vorgibt.',
      ],
      chips: ['Drei Seiten', 'Galerie', 'Shop mit CHF-Preisen', 'Für Handy gebaut'],
      trustLine: 'Ein Projekt live. Kein Subunternehmer, keine Vorlage, kein Praktikant.',
    },
    services: {
      index: '02',
      label: 'Was wir machen',
      heading: 'Vier Dinge, und die richtig.',
      items: [
        {
          name: 'Website',
          body: 'Eine Seite, die erklärt, was Sie tun, und den Anruf auslöst. Kein Katalog von Funktionen, sondern der kürzeste Weg von der Google-Suche zu Ihrem Telefon.',
        },
        {
          name: 'Onlineshop',
          body: 'Produkte verkaufen, während der Laden zu ist. Preise in CHF, sichtbarer Lagerstand und eine Kasse, die Ihre Kundschaft schon kennt.',
        },
        {
          name: 'Redesign',
          body: 'Ihre Seite ist nicht kaputt, sie ist nur alt. Wir behalten, was funktioniert, und ersetzen, was Kunden vertreibt — ohne dass Sie Ihre Adresse bei Google verlieren.',
        },
        {
          name: 'Betreuung',
          body: 'Änderungen, Updates, neue Produkte. Sie schreiben eine E-Mail, wir erledigen es — meist am nächsten Werktag.', // TODO(rmd): confirm this turnaround promise
        },
      ],
    },
    process: {
      index: '03',
      label: 'So läuft es',
      heading: 'Vier Schritte. Keine Überraschungen.',
      // TODO(rmd): confirm these durations are honest before this goes live.
      steps: [
        {
          n: '01',
          name: 'Gespräch',
          duration: '30 Minuten',
          body: 'Wir hören zu, was der Betrieb braucht, und sagen ehrlich, ob wir die Richtigen sind. Keine Folien, kein Verkaufsgespräch.',
        },
        {
          n: '02',
          name: 'Entwurf',
          duration: '3 bis 5 Tage',
          body: 'Sie sehen die Startseite als fertiges Design, nicht als Skizze. Änderungen sind in diesem Schritt am günstigsten — deshalb kommt er vor dem Bauen.',
        },
        {
          n: '03',
          name: 'Bau',
          duration: '1 bis 2 Wochen',
          body: 'Wir bauen die Seite fertig, mit Ihren Texten und Bildern. Sie sehen den Fortschritt unterwegs, nicht erst am Schluss.',
        },
        {
          n: '04',
          name: 'Live und Betreuung',
          duration: 'laufend',
          body: 'Wir schalten auf, prüfen alles auf dem Handy und bleiben erreichbar. Eine Seite ist kein Möbelstück, sie braucht ab und zu Pflege.',
        },
      ],
    },
    why: {
      index: '04',
      label: 'Warum RMD',
      heading: 'Warum Sie hier besser aufgehoben sind.',
      items: [
        {
          name: 'Sie sprechen mit der Person, die baut.',
          body: 'Kein Projektleiter, kein Ticketsystem, keine Weiterleitung an ein Team, das Sie nie zu sehen bekommen. Die Person, die Ihre E-Mail beantwortet, schreibt auch den Code. Das heisst: Was Sie im Gespräch sagen, kommt ohne Übersetzungsverlust in der Seite an.',
        },
        {
          name: 'Schnell, weil klein.',
          body: 'Kein Agenturüberbau bedeutet keine Wartezeit auf interne Freigaben und keine Stunden, die für Meetings verrechnet werden, an denen Sie nicht teilnehmen. Ein Entwurf in drei bis fünf Tagen ist hier der Normalfall, nicht der Eilzuschlag.',
        },
        {
          name: 'In der Schweiz.',
          body: 'Gleiche Zeitzone, gleiche Sprache, gleiche Vorstellung davon, was ein Preis in Franken bedeutet und was Ihre Kundschaft von einem Schweizer Betrieb erwartet. Sie können anrufen, und es geht jemand ran.',
        },
        {
          name: 'Keine Vorlage.',
          body: 'Wir kaufen kein fertiges Theme und tauschen Ihr Logo hinein. Jede Seite wird für den Betrieb gebaut, der sie benutzt. Deshalb sieht auch keine aus wie die andere — und deshalb steht auf dieser Seite genau ein Projekt statt zwanzig, die alle gleich aussehen.',
        },
      ],
    },
    close: {
      heading: 'Ein Gespräch. Dreissig Minuten. Kein Verkaufsgespräch.',
      body: 'Erzählen Sie uns, was der Betrieb braucht. Wir sagen Ihnen, was es kostet und wie lange es dauert.',
    },
    footer: {
      tagline: 'Webentwicklung aus der Schweiz.',
      emailLabel: 'Schreiben Sie uns',
      rights: 'Alle Rechte vorbehalten.',
    },
    book: {
      title: 'Jetzt buchen — REAL MEDIA DESIGN',
      description:
        'Sieben Felder, eine Antwort innerhalb von 24 Stunden. Buchen Sie ein 30-minütiges Gespräch über Ihre Website oder Ihren Onlineshop.',
      h1: 'Jetzt buchen',
      promise:
        'Sie füllen sieben Felder aus. Wir melden uns innerhalb von 24 Stunden per E-Mail mit zwei bis drei Terminvorschlägen für ein Gespräch von dreissig Minuten. Kein Anruf ohne Vorwarnung, keine Mailingliste.',
      backHome: 'Zurück zur Startseite',
      fields: {
        name: { label: 'Name', error: 'Bitte geben Sie Ihren Namen an.' },
        business: {
          label: 'Betrieb',
          error: 'Bitte geben Sie den Namen Ihres Betriebs an.',
        },
        email: {
          label: 'E-Mail',
          error: 'Bitte geben Sie eine gültige E-Mail-Adresse an.',
        },
        website: {
          label: 'Aktuelle Website',
          optional: 'optional',
          hint: 'Noch keine? Auch gut — Feld einfach leer lassen.',
        },
        need: {
          label: 'Was brauchen Sie?',
          error: 'Bitte wählen Sie aus, was Sie brauchen.',
          options: [
            'Neue Website',
            'Onlineshop',
            'Redesign einer bestehenden Seite',
            'Etwas anderes',
          ],
        },
        budget: {
          label: 'Budget',
          error: 'Bitte wählen Sie eine Bandbreite.',
          options: [
            'Unter CHF 2’000',
            'CHF 2’000 – 5’000',
            'CHF 5’000 – 10’000',
            'Über CHF 10’000',
            'Noch unklar',
          ],
        },
        notes: {
          label: 'Sonst noch etwas',
          optional: 'optional',
          hint: 'Frist, Vorbild-Seiten, was Sie an der aktuellen Seite stört.',
        },
      },
      submit: 'Jetzt buchen',
      submitting: 'Wird gesendet …',
      fallback: 'Lieber direkt schreiben? ',
      success: {
        heading: 'Angefragt.',
        body: 'Wir haben Ihre Anfrage. Sie bekommen innerhalb von 24 Stunden eine E-Mail mit zwei bis drei Terminvorschlägen für ein Gespräch von dreissig Minuten.',
        spam: 'Falls nichts ankommt, schauen Sie bitte im Spam-Ordner nach oder schreiben Sie direkt an',
      },
      // Shown when no form endpoint is configured: the answers are handed to
      // the visitor's mail programme instead, already filled in.
      mailto: {
        heading: 'Fast geschickt.',
        body: 'Ihre Angaben stehen fertig in Ihrem E-Mail-Programm. Klicken Sie dort auf Senden — dann melden wir uns innerhalb von 24 Stunden.',
        spam: 'Nichts passiert? Schreiben Sie uns direkt an',
      },
      error: {
        heading: 'Das hat nicht geklappt.',
        body: 'Die Übermittlung ist fehlgeschlagen. Bitte versuchen Sie es nochmals oder schreiben Sie uns direkt an',
      },
    },
  },

  en: {
    htmlLang: 'en',
    meta: {
      title: 'REAL MEDIA DESIGN — Web Development',
      description:
        'We build the digital infrastructure for small businesses in Switzerland. Precision-engineered websites that convert visitors into customers.',
      ogAlt: 'Real Media Design — web development from Switzerland',
    },
    nav: {
      work: 'Work',
      services: 'Services',
      process: 'Process',
      why: 'Why RMD',
      skipToContent: 'Skip to content',
      menu: 'Menu',
      close: 'Close',
      langLabel: 'Language',
      switchTo: 'Switch to German',
    },
    cta: {
      primary: 'Book now',
      secondary: 'See the work',
    },
    hero: {
      h1: 'Let’s build something real.',
      sub: 'Precision-engineered websites for Swiss businesses that do good work and don’t look like it online.',
    },
    work: {
      index: '01',
      label: 'The work',
      client: 'LeoBlendz',
      kicker: 'Barbershop · Davos Platz',
      videoCaption: 'Recording of the live site: home, about, gallery, shop.',
      videoAlt:
        'Screen recording of the LeoBlendz website: dark home page with oversized lettering, a gallery of haircuts, and a shop of grooming products priced in Swiss francs.',
      playLabel: 'Play recording',
      pauseLabel: 'Pause recording',
      paragraphs: [
        'A barbershop in Davos Platz, cutting since 2021. What they needed wasn’t a shop window. It was a site that could do three things at once: show the work, take appointments, and sell product.',
        'Three pages, dark and high-contrast, with a hexagonal motif running through the navigation, the image frames and the transitions. Full-bleed portrait photography instead of stock. A gallery that shows the cuts. And a working shop with grooming products, CHF pricing and stock status — sold-out items stay visible instead of disappearing.',
        // TODO(rmd): confirm or replace. An argument about owning your address,
        // not a results claim we can't back up.
        'The shop now has an address that belongs to it — not a profile on a platform that sets the rules.',
      ],
      chips: ['Three pages', 'Gallery', 'Shop with CHF pricing', 'Built for phones'],
      trustLine: 'One project live. No subcontractor, no template, no intern.',
    },
    services: {
      index: '02',
      label: 'What we do',
      heading: 'Four things, done properly.',
      items: [
        {
          name: 'Website',
          body: 'A site that explains what you do and triggers the call. Not a catalogue of features — the shortest path from a Google search to your phone.',
        },
        {
          name: 'Online shop',
          body: 'Sell product while the shop is shut. CHF pricing, visible stock, and a checkout your customers already recognise.',
        },
        {
          name: 'Redesign',
          body: 'Your site isn’t broken, it’s just old. We keep what works and replace what’s costing you customers — without losing the address Google already knows.',
        },
        {
          name: 'Ongoing care',
          body: 'Changes, updates, new products. You send an email, we handle it — usually by the next working day.', // TODO(rmd): confirm this turnaround promise
        },
      ],
    },
    process: {
      index: '03',
      label: 'How it works',
      heading: 'Four steps. No surprises.',
      // TODO(rmd): confirm these durations are honest before this goes live.
      steps: [
        {
          n: '01',
          name: 'Conversation',
          duration: '30 minutes',
          body: 'We listen to what the business needs and tell you honestly whether we’re the right fit. No slides, no pitch.',
        },
        {
          n: '02',
          name: 'Draft',
          duration: '3 to 5 days',
          body: 'You see the home page as finished design, not a sketch. Changes are cheapest at this step, which is why it comes before the building.',
        },
        {
          n: '03',
          name: 'Build',
          duration: '1 to 2 weeks',
          body: 'We build the site out, with your words and your images. You see progress along the way, not just at the end.',
        },
        {
          n: '04',
          name: 'Live and looked after',
          duration: 'ongoing',
          body: 'We put it live, check every page on a phone, and stay reachable. A website isn’t furniture — it needs attention now and then.',
        },
      ],
    },
    why: {
      index: '04',
      label: 'Why RMD',
      heading: 'Why you’re better off here.',
      items: [
        {
          name: 'You talk to the person who builds it.',
          body: 'No project manager, no ticketing system, no handoff to a team you never meet. The person who answers your email is the person who writes the code. Which means what you say in a conversation arrives in the site without anything lost in translation.',
        },
        {
          name: 'Fast because small.',
          body: 'No agency overhead means no waiting on internal sign-off and no hours billed for meetings you weren’t in. A draft in three to five days is the normal case here, not a rush fee.',
        },
        {
          name: 'Based in Switzerland.',
          body: 'Same time zone, same language, same understanding of what a price in francs means and what your customers expect from a Swiss business. You can phone, and somebody picks up.',
        },
        {
          name: 'No template.',
          body: 'We don’t buy a theme and drop your logo into it. Every site is built for the business using it. That’s why no two look alike — and why this page shows exactly one project instead of twenty that all look the same.',
        },
      ],
    },
    close: {
      heading: 'One conversation. Thirty minutes. No pitch.',
      body: 'Tell us what the business needs. We’ll tell you what it costs and how long it takes.',
    },
    footer: {
      tagline: 'Web development from Switzerland.',
      emailLabel: 'Email us',
      rights: 'All rights reserved.',
    },
    book: {
      title: 'Book now — REAL MEDIA DESIGN',
      description:
        'Seven fields, a reply within 24 hours. Book a 30-minute conversation about your website or online shop.',
      h1: 'Book now',
      promise:
        'You fill in seven fields. We reply within 24 hours by email with two or three times for a thirty-minute conversation. No cold call, no mailing list.',
      backHome: 'Back to the home page',
      fields: {
        name: { label: 'Name', error: 'Please enter your name.' },
        business: {
          label: 'Business name',
          error: 'Please enter your business name.',
        },
        email: { label: 'Email', error: 'Please enter a valid email address.' },
        website: {
          label: 'Current website',
          optional: 'optional',
          hint: 'None yet? That’s fine — just leave it empty.',
        },
        need: {
          label: 'What do you need?',
          error: 'Please choose what you need.',
          options: [
            'A new website',
            'An online shop',
            'A redesign of an existing site',
            'Something else',
          ],
        },
        budget: {
          label: 'Budget',
          error: 'Please choose a range.',
          options: [
            'Under CHF 2’000',
            'CHF 2’000 – 5’000',
            'CHF 5’000 – 10’000',
            'Over CHF 10’000',
            'Not sure yet',
          ],
        },
        notes: {
          label: 'Anything else',
          optional: 'optional',
          hint: 'A deadline, sites you like, what bothers you about the current one.',
        },
      },
      submit: 'Book now',
      submitting: 'Sending …',
      fallback: 'Rather email directly? ',
      success: {
        heading: 'Booked.',
        body: 'We have your enquiry. You’ll get an email within 24 hours with two or three times for a thirty-minute conversation.',
        spam: 'If nothing arrives, check your spam folder or write directly to',
      },
      // Shown when no form endpoint is configured: the answers are handed to
      // the visitor's mail programme instead, already filled in.
      mailto: {
        heading: 'Almost sent.',
        body: 'Your answers are sitting ready in your email programme. Hit send there and we’ll reply within 24 hours.',
        spam: 'Nothing happened? Write to us directly at',
      },
      error: {
        heading: 'That didn’t go through.',
        body: 'The form failed to send. Please try again, or email us directly at',
      },
    },
  },
} as const;

export type Content = (typeof content)[Locale];
export const getContent = (locale: Locale): Content => content[locale];
