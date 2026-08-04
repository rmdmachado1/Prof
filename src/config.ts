/**
 * Single source of truth for the handful of values that are account- or
 * business-specific. Changing the contact address or the form endpoint should
 * be a one-line edit, not a search across templates.
 */

// TODO(rmd): confirm — used in the footer, the booking page fallback and the
// success message. Placeholder until confirmed.
export const CONTACT_EMAIL = 'hallo@realmediadesign.com';

// Formspree form ID. Set PUBLIC_FORMSPREE_ID in the deploy environment; the
// form falls back to a mailto: action if it is missing, so a misconfigured
// deploy still lets someone reach us rather than silently swallowing leads.
export const FORMSPREE_ID = import.meta.env.PUBLIC_FORMSPREE_ID ?? '';
export const FORM_ACTION = FORMSPREE_ID
  ? `https://formspree.io/f/${FORMSPREE_ID}`
  : `mailto:${CONTACT_EMAIL}`;

export const SITE = 'https://realmediadesign.com';

export const LOCALES = ['de', 'en'] as const;
export type Locale = (typeof LOCALES)[number];
export const DEFAULT_LOCALE: Locale = 'de';

/** Route slugs per locale. German is canonical, so its slugs are German. */
export const ROUTES = {
  de: { home: '/de', book: '/de/buchen' },
  en: { home: '/en', book: '/en/book' },
} as const satisfies Record<Locale, Record<string, string>>;
