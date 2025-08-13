import { SQLiteDatabase } from 'expo-sqlite';
import { BodyMetrics, Goal } from '../types';
import { openDatabase } from '../db';

const db: SQLiteDatabase = openDatabase();

export const metricsRepository = {
  upsertBodyMetrics: async (m: BodyMetrics): Promise<void> => {
    await db.runAsync(
      `INSERT INTO body_metrics (id, date, bodyweightKg, bodyFatPct, measurements) VALUES (?, ?, ?, ?, ?)
       ON CONFLICT(id) DO UPDATE SET date = excluded.date, bodyweightKg = excluded.bodyweightKg, bodyFatPct = excluded.bodyFatPct, measurements = excluded.measurements`,
      [m.id, m.date, m.bodyweightKg ?? null, m.bodyFatPct ?? null, m.measurements ? JSON.stringify(m.measurements) : null]
    );
  },

  listBodyMetrics: async (): Promise<BodyMetrics[]> => {
    const rows = await db.getAllAsync<any>(`SELECT * FROM body_metrics ORDER BY date DESC`, []);
    return rows.map((r: any) => ({ id: r.id, date: r.date, bodyweightKg: r.bodyweightKg, bodyFatPct: r.bodyFatPct, measurements: r.measurements ? JSON.parse(r.measurements) : undefined }));
  },

  upsertGoal: async (g: Goal): Promise<void> => {
    await db.runAsync(
      `INSERT INTO goals (id, kind, exerciseId, target, unit, targetDate, achievedAt) VALUES (?, ?, ?, ?, ?, ?, ?)
       ON CONFLICT(id) DO UPDATE SET kind = excluded.kind, exerciseId = excluded.exerciseId, target = excluded.target, unit = excluded.unit, targetDate = excluded.targetDate, achievedAt = excluded.achievedAt`,
      [g.id, g.kind, g.exerciseId ?? null, g.target, g.unit ?? null, g.targetDate ?? null, g.achievedAt ?? null]
    );
  },

  listGoals: async (): Promise<Goal[]> => {
    const rows = await db.getAllAsync<any>(`SELECT * FROM goals ORDER BY targetDate IS NULL, targetDate ASC`, []);
    return rows.map((r: any) => ({ id: r.id, kind: r.kind, exerciseId: r.exerciseId, target: r.target, unit: r.unit, targetDate: r.targetDate, achievedAt: r.achievedAt }));
  }
};