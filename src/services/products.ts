import { ProductRecord } from '../types/printer';
import { PRODUCTS_DATA } from '../data/printers';

export const getPrinters = async (): Promise<ProductRecord[]> => {
  return [...PRODUCTS_DATA];
};

export const getPrinterById = async (id: string): Promise<ProductRecord | null> => {
  const product = PRODUCTS_DATA.find(
    (p) => p.id.toLowerCase() === id.toLowerCase() || p.slug.toLowerCase() === id.toLowerCase()
  );
  return product ? { ...product } : null;
};
