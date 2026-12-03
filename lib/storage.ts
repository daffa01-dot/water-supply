import type { DailySale, Depot } from "@/types";

const SALES_KEY = "tirta-gambir-sales-v1";
const DEPOTS_KEY = "tirta-gambir-depots-v1";

export function readSales(seed: DailySale[]): DailySale[] {
  return readCollection(SALES_KEY, seed);
}

export function readDepots(seed: Depot[]): Depot[] {
  return readCollection(DEPOTS_KEY, seed);
}

export function writeSales(items: DailySale[]): void {
  window.localStorage.setItem(SALES_KEY, JSON.stringify(items));
}

export function writeDepots(items: Depot[]): void {
  window.localStorage.setItem(DEPOTS_KEY, JSON.stringify(items));
}

function readCollection<T>(key: string, seed: T[]): T[] {
  const value = window.localStorage.getItem(key);
  if (!value) {
    window.localStorage.setItem(key, JSON.stringify(seed));
    return seed;
  }
  try {
    return JSON.parse(value) as T[];
  } catch {
    window.localStorage.setItem(key, JSON.stringify(seed));
    return seed;
  }
}
