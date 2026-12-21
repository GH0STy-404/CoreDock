import { PRINTERS_DATA } from '../data/printers';
import { MATERIALS_DATA } from '../data/materials';
import { APPLICATIONS_DATA } from '../data/applications';
import { getDownloads } from './downloads';

export interface SearchResultItem {
  id: string;
  type: 'printer' | 'material' | 'application' | 'download';
  title: string;
  subtitle: string;
  url: string;
}

export type SearchResult = SearchResultItem;

export const searchSite = async (query: string): Promise<SearchResultItem[]> => {
  if (!query || query.trim().length < 2) return [];

  const q = query.toLowerCase().trim();
  const results: SearchResultItem[] = [];

  PRINTERS_DATA.forEach((p) => {
    if (
      p.name.toLowerCase().includes(q) ||
      p.tagline.toLowerCase().includes(q) ||
      p.description.toLowerCase().includes(q)
    ) {
      results.push({
        id: p.id,
        type: 'printer',
        title: p.name,
        subtitle: p.tagline,
        url: `/products/${p.slug}`
      });
    }
  });

  MATERIALS_DATA.forEach((m) => {
    if (
      m.name.toLowerCase().includes(q) ||
      m.category.toLowerCase().includes(q) ||
      m.description.toLowerCase().includes(q)
    ) {
      results.push({
        id: m.id,
        type: 'material',
        title: m.name,
        subtitle: `${m.category} • ${m.validationStatus}`,
        url: `/materials`
      });
    }
  });

  APPLICATIONS_DATA.forEach((a) => {
    if (
      a.title.toLowerCase().includes(q) ||
      a.category.toLowerCase().includes(q) ||
      a.sampleSpecs.material.toLowerCase().includes(q) ||
      a.description.toLowerCase().includes(q)
    ) {
      results.push({
        id: a.id,
        type: 'application',
        title: a.title,
        subtitle: `${a.category} • ${a.sampleSpecs.material}`,
        url: `/applications`
      });
    }
  });

  const allDownloads = await getDownloads();
  allDownloads.forEach((d) => {
    if (d.name.toLowerCase().includes(q) || d.category.toLowerCase().includes(q)) {
      results.push({
        id: d.id,
        type: 'download',
        title: d.name,
        subtitle: `${d.category} • ${d.fileSize}`,
        url: `/support`
      });
    }
  });

  return results;
};
