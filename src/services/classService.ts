import type { FitnessClass } from '../types';
const DATA_URL = `${import.meta.env.BASE_URL}data/classes.json`;
const delay = (ms = 250) => new Promise((resolve) => setTimeout(resolve, ms));
export async function getClasses(): Promise<FitnessClass[]> {
  await delay();
  const response = await fetch(DATA_URL);
  if (!response.ok) throw new Error('We could not load classes. Please try again.');
  return response.json() as Promise<FitnessClass[]>;
}
export async function saveClassRecord(record: FitnessClass): Promise<FitnessClass> { await delay(150); return record; }
export async function removeClassRecord(id: string): Promise<string> { await delay(150); return id; }
