import { Download } from '../types/download';

// Only publish real, verified datasheets, brochures, guides, and profiles when ready.
const DOWNLOADS_REGISTRY: Download[] = [];

export const getDownloads = async (): Promise<Download[]> => {
  return [...DOWNLOADS_REGISTRY];
};

export const getDownloadsForPrinter = async (printerId: string): Promise<Download[]> => {
  return DOWNLOADS_REGISTRY.filter((d) => d.printerIds.includes(printerId));
};

export const searchDownloads = async (query: string): Promise<Download[]> => {
  if (!query) return [...DOWNLOADS_REGISTRY];
  const q = query.toLowerCase();
  return DOWNLOADS_REGISTRY.filter(
    (d) =>
      d.name.toLowerCase().includes(q) ||
      d.category.toLowerCase().includes(q) ||
      (d.description && d.description.toLowerCase().includes(q))
  );
};
