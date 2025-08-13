import { SQLiteDatabase, openDatabaseSync } from 'expo-sqlite';

export const DATABASE_NAME = 'openworkout.db';

export type Migration = {
  id: number;
  name: string;
  sql: string;
};

export const migrations: Migration[] = [
  {
    id: 1,
    name: 'initial_schema',
    sql: `
      PRAGMA foreign_keys = ON;
      CREATE TABLE IF NOT EXISTS migrations (
        id INTEGER PRIMARY KEY,
        name TEXT NOT NULL,
        appliedAt TEXT NOT NULL
      );

      CREATE TABLE IF NOT EXISTS exercises (
        id TEXT PRIMARY KEY,
        name TEXT NOT NULL,
        type TEXT NOT NULL,
        muscles TEXT NOT NULL,
        equipment TEXT NOT NULL,
        metrics TEXT NOT NULL,
        tags TEXT NOT NULL,
        createdAt TEXT NOT NULL,
        updatedAt TEXT NOT NULL,
        archived INTEGER NOT NULL DEFAULT 0
      );

      CREATE TABLE IF NOT EXISTS workout_templates (
        id TEXT PRIMARY KEY,
        name TEXT NOT NULL,
        blocks TEXT NOT NULL,
        createdAt TEXT NOT NULL,
        updatedAt TEXT NOT NULL,
        tags TEXT NOT NULL
      );

      CREATE TABLE IF NOT EXISTS workout_sessions (
        id TEXT PRIMARY KEY,
        templateId TEXT,
        startedAt TEXT NOT NULL,
        finishedAt TEXT,
        notes TEXT,
        FOREIGN KEY (templateId) REFERENCES workout_templates(id) ON DELETE SET NULL
      );

      CREATE TABLE IF NOT EXISTS set_entries (
        id TEXT PRIMARY KEY,
        sessionId TEXT NOT NULL,
        exerciseId TEXT NOT NULL,
        target TEXT NOT NULL,
        actual TEXT,
        warmup INTEGER NOT NULL DEFAULT 0,
        notes TEXT,
        "order" INTEGER NOT NULL,
        FOREIGN KEY (sessionId) REFERENCES workout_sessions(id) ON DELETE CASCADE,
        FOREIGN KEY (exerciseId) REFERENCES exercises(id) ON DELETE RESTRICT
      );

      CREATE TABLE IF NOT EXISTS body_metrics (
        id TEXT PRIMARY KEY,
        date TEXT NOT NULL,
        bodyweightKg REAL,
        bodyFatPct REAL,
        measurements TEXT
      );

      CREATE TABLE IF NOT EXISTS goals (
        id TEXT PRIMARY KEY,
        kind TEXT NOT NULL,
        exerciseId TEXT,
        target TEXT NOT NULL,
        unit TEXT,
        targetDate TEXT,
        achievedAt TEXT,
        FOREIGN KEY (exerciseId) REFERENCES exercises(id) ON DELETE SET NULL
      );
    `
  }
];

function createMockDatabase(): SQLiteDatabase {
  const mock: any = {
    runAsync: async () => ({ changes: 0, lastInsertRowId: 0 }),
    getAllAsync: async () => [],
    getFirstAsync: async () => null,
    execAsync: async () => {},
    withTransactionAsync: async (task?: (txn: SQLiteDatabase) => Promise<void>) => {
      if (task) await task(mock);
    },
    withExclusiveTransactionAsync: async (task: (txn: SQLiteDatabase) => Promise<void>) => {
      await task(mock);
    }
  };
  return mock as SQLiteDatabase;
}

export function openDatabase(): SQLiteDatabase {
  if (process.env.JEST_WORKER_ID || process.env.NODE_ENV === 'test') {
    return createMockDatabase();
  }
  return openDatabaseSync(DATABASE_NAME);
}

export async function runMigrations(db: SQLiteDatabase): Promise<void> {
  await db.withTransactionAsync(async () => {
    await db.execAsync('CREATE TABLE IF NOT EXISTS migrations (id INTEGER PRIMARY KEY, name TEXT NOT NULL, appliedAt TEXT NOT NULL)');
  });

  type Row = { id: number };
  const rows = await db.getAllAsync<Row>('SELECT id FROM migrations ORDER BY id ASC', []);
  const applied = rows.map(r => r.id);

  for (const m of migrations) {
    if (applied.includes(m.id)) continue;
    await db.withExclusiveTransactionAsync(async (txn: SQLiteDatabase) => {
      const statements = m.sql.split(';').map(s => s.trim()).filter(Boolean);
      for (const stmt of statements) {
        await txn.execAsync(stmt);
      }
      const iso = new Date().toISOString();
      await txn.runAsync('INSERT INTO migrations (id, name, appliedAt) VALUES (?, ?, ?)', [m.id, m.name, iso]);
    });
  }
}