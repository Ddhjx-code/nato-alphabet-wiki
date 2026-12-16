import type { MetadataRoute } from 'next';
import { BASE_URL } from '@/lib/site';

const LAUNCH = new Date('2026-12-15');

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: `${BASE_URL}/`, lastModified: LAUNCH, changeFrequency: 'monthly', priority: 1.0 },
    { url: `${BASE_URL}/nato-phonetic-alphabet-chart`, lastModified: LAUNCH, changeFrequency: 'monthly', priority: 0.9 },
    { url: `${BASE_URL}/nato-phonetic-alphabet-translator`, lastModified: LAUNCH, changeFrequency: 'monthly', priority: 0.9 },
    { url: `${BASE_URL}/military-alphabet`, lastModified: LAUNCH, changeFrequency: 'monthly', priority: 0.9 },
    { url: `${BASE_URL}/aviation-alphabet`, lastModified: LAUNCH, changeFrequency: 'monthly', priority: 0.85 },
    { url: `${BASE_URL}/nato-phonetic-alphabet-quiz`, lastModified: LAUNCH, changeFrequency: 'monthly', priority: 0.8 },
    { url: `${BASE_URL}/nato-phonetic-alphabet-numbers`, lastModified: LAUNCH, changeFrequency: 'monthly', priority: 0.8 },
  ];
}
