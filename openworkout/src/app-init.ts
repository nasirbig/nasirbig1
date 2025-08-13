import { initializeDatabase } from './db';
import { initializeI18n } from './i18n';

let initialized = false;

export async function initializeApp(): Promise<void> {
  if (initialized) return;
  initializeI18n();
  await initializeDatabase();
  initialized = true;
}