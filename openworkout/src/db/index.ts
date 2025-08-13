import { openDatabase, runMigrations } from './migrations';

export async function initializeDatabase(): Promise<void> {
  const db = openDatabase();
  await runMigrations(db);
}

export { openDatabase } from './migrations';