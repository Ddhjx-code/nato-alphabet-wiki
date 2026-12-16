/**
 * Single source of truth for the site's public identity.
 *
 * BASE_URL is a placeholder until the domain is registered. When a domain is
 * bought, change it here (or set NEXT_PUBLIC_BASE_URL at build time) — every
 * canonical, Open Graph URL, sitemap entry and robots.txt reads from this.
 */
export const BASE_URL =
  process.env.NEXT_PUBLIC_BASE_URL || 'https://nato-phonetic-alphabet.example';

export const SITE_NAME = 'NATO Alphabet';

export const SITE_DESCRIPTION =
  'Free NATO phonetic alphabet reference and tools: the full Alfa to Zulu chart with ICAO pronunciations, radio digits, a two-way translator, audio and a practice quiz.';
