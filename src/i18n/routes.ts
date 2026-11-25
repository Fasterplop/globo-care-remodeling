// src/i18n/routes.ts
// Single source of truth for page URLs in both languages.
// Header, footer, language switcher and hreflang tags all read from here.

export type Lang = 'en' | 'es';
type Localized = Record<Lang, string>;

export interface ServiceRoute {
  key: string;
  slug: Localized;
  /** Short label for the navigation bar. */
  nav: Localized;
  /** Full name used in headings and the footer. */
  name: Localized;
}

/** The 7 services shown in the orange navigation bar, in display order. */
export const services: ServiceRoute[] = [
  { key: 'tile-flooring', slug: { en: 'tile-flooring', es: 'pisos-y-ceramica' }, nav: { en: 'Tile & Flooring', es: 'Pisos y Cerámica' }, name: { en: 'Tile & Flooring', es: 'Pisos y Cerámica' } },
  { key: 'bathrooms', slug: { en: 'bathrooms', es: 'banos' }, nav: { en: 'Bathrooms', es: 'Baños' }, name: { en: 'Bathrooms', es: 'Baños' } },
  { key: 'painting', slug: { en: 'painting', es: 'pintura' }, nav: { en: 'Painting', es: 'Pintura' }, name: { en: 'Painting', es: 'Pintura' } },
  { key: 'pressure-washing', slug: { en: 'pressure-washing', es: 'lavado-a-presion' }, nav: { en: 'Pressure Washing', es: 'Lavado a Presión' }, name: { en: 'Pressure Washing', es: 'Lavado a Presión' } },
  { key: 'doors-trim', slug: { en: 'doors-trim', es: 'puertas-y-molduras' }, nav: { en: 'Doors & Trim', es: 'Puertas y Molduras' }, name: { en: 'Doors & Trim', es: 'Puertas y Molduras' } },
  { key: 'cleaning-services', slug: { en: 'cleaning-services', es: 'limpieza' }, nav: { en: 'Cleaning Services', es: 'Limpieza' }, name: { en: 'Cleaning Services', es: 'Servicios de Limpieza' } },
  { key: 'interior-renovations', slug: { en: 'interior-renovations', es: 'renovaciones-interiores' }, nav: { en: 'Interior Renovations', es: 'Renovaciones Interiores' }, name: { en: 'Interior Renovations', es: 'Renovaciones Interiores' } },
];

export const servicePath = (s: ServiceRoute, lang: Lang) =>
  lang === 'es' ? `/es/servicios/${s.slug.es}` : `/services/${s.slug.en}`;

/** Fixed pages: [english path, spanish path]. */
export const pagePairs: [string, string][] = [
  ['/', '/es'],
  ['/about', '/es/nosotros'],
  ['/contact', '/es/contacto'],
  ['/privacy-policy', '/es/politica-de-privacidad'],
  ['/demos', '/es/demos'],
  ['/demos/residential-renovations', '/es/demos/renovaciones-residenciales'],
  ['/demos/installation', '/es/demos/instalacion'],
  ['/demos/demolition', '/es/demos/demolicion'],
  ['/demos/baseboards', '/es/demos/zocalos'],
  ['/demos/doors', '/es/demos/puertas'],
  ['/demos/painting', '/es/demos/pintura'],
  ...services.map((s): [string, string] => [servicePath(s, 'en'), servicePath(s, 'es')]),
];

/** Named links used across the layout. */
export const links = {
  home: { en: '/', es: '/es' },
  about: { en: '/about', es: '/es/nosotros' },
  contact: { en: '/contact', es: '/es/contacto' },
  demos: { en: '/demos', es: '/es/demos' },
  privacy: { en: '/privacy-policy', es: '/es/politica-de-privacidad' },
} satisfies Record<string, Localized>;

const stripSlash = (p: string) => (p !== '/' && p.endsWith('/') ? p.slice(0, -1) : p);

/** Returns the equivalent of `path` in `target` language (falls back to the home page). */
export function translatePath(path: string, target: Lang): string {
  const clean = stripSlash(path);
  for (const [en, es] of pagePairs) {
    if (clean === en || clean === es) return target === 'es' ? es : en;
  }
  return target === 'es' ? '/es' : '/';
}

/** True when `path` is `href` or a page below it. */
export function isActive(path: string, href: string): boolean {
  const clean = stripSlash(path);
  return clean === href || clean.startsWith(href + '/');
}
