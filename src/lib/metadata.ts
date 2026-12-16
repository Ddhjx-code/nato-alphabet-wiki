import type { Metadata } from 'next';
import { BASE_URL, SITE_NAME } from '@/lib/site';

export interface PageMetaOptions {
  /** Route path beginning with "/". Use "/" for the homepage. */
  path: string;
  title: string;
  description: string;
  keywords?: string;
}

/**
 * Single source of truth for page metadata.
 *
 * Always emits a self-referential `alternates.canonical` derived from `path`,
 * so no page can ever inherit a canonical pointing at another URL.
 */
export function buildMetadata({ path, title, description, keywords }: PageMetaOptions): Metadata {
  if (!path.startsWith('/')) {
    throw new Error(`buildMetadata: path must start with "/" (received "${path}")`);
  }

  const url = path === '/' ? BASE_URL : `${BASE_URL}${path}`;

  return {
    title,
    description,
    ...(keywords ? { keywords } : {}),
    alternates: { canonical: path },
    openGraph: {
      title,
      description,
      url,
      type: 'website',
      locale: 'en_US',
      siteName: SITE_NAME,
      images: [{ url: '/og-image.png', width: 1200, height: 630, alt: title }],
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: ['/og-image.png'],
    },
  };
}
