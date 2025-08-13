import { SQLiteDatabase } from 'expo-sqlite';
import { SetEntry, WorkoutSession } from '../types';
import { openDatabase } from '../db';

const db: SQLiteDatabase = openDatabase();

export const sessionsRepository = {
  createSession: async (session: WorkoutSession): Promise<void> => {
    await db.runAsync(
      `INSERT INTO workout_sessions (id, templateId, startedAt, finishedAt, notes) VALUES (?, ?, ?, ?, ?)`,
      [session.id, session.templateId ?? null, session.startedAt, session.finishedAt ?? null, session.notes ?? null]
    );
  },

  finishSession: async (id: string, finishedAt: string, notes?: string | null): Promise<void> => {
    await db.runAsync(
      `UPDATE workout_sessions SET finishedAt = ?, notes = ? WHERE id = ?`,
      [finishedAt, notes ?? null, id]
    );
  },

  listSessions: async (opts: { offset?: number; limit?: number } = {}): Promise<WorkoutSession[]> => {
    const { offset = 0, limit = 50 } = opts;
    const rows = await db.getAllAsync<any>(
      `SELECT * FROM workout_sessions ORDER BY startedAt DESC LIMIT ? OFFSET ?`,
      [limit, offset]
    );
    return rows.map((r: any) => ({ id: r.id, templateId: r.templateId, startedAt: r.startedAt, finishedAt: r.finishedAt, notes: r.notes }));
  },

  addSetEntry: async (entry: SetEntry): Promise<void> => {
    await db.runAsync(
      `INSERT INTO set_entries (id, sessionId, exerciseId, target, actual, warmup, notes, "order") VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
      [entry.id, entry.sessionId, entry.exerciseId, JSON.stringify(entry.target), entry.actual ? JSON.stringify(entry.actual) : null, entry.warmup ? 1 : 0, entry.notes ?? null, entry.order]
    );
  },

  listSetEntriesForSession: async (sessionId: string): Promise<SetEntry[]> => {
    const rows = await db.getAllAsync<any>(
      `SELECT * FROM set_entries WHERE sessionId = ? ORDER BY "order" ASC`,
      [sessionId]
    );
    return rows.map((r: any) => ({ id: r.id, sessionId: r.sessionId, exerciseId: r.exerciseId, target: JSON.parse(r.target), actual: r.actual ? JSON.parse(r.actual) : undefined, warmup: !!r.warmup, notes: r.notes, order: r.order }));
  },

  removeSession: async (id: string): Promise<void> => {
    await db.withExclusiveTransactionAsync(async (txn: SQLiteDatabase) => {
      await txn.runAsync(`DELETE FROM set_entries WHERE sessionId = ?`, [id]);
      await txn.runAsync(`DELETE FROM workout_sessions WHERE id = ?`, [id]);
    });
  }
};